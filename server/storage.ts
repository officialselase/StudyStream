import { 
  type User, 
  type InsertUser, 
  type ForumCategory, 
  type InsertForumCategory,
  type ForumPost,
  type InsertForumPost,
  type ForumReply,
  type InsertForumReply,
  type ForumFollow,
  type InsertForumFollow,
  type UserSession,
  type InsertUserSession
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByResetToken(token: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<void>;
  
  // Session methods
  createUserSession(session: InsertUserSession): Promise<UserSession>;
  getUserSession(sessionId: string): Promise<UserSession | undefined>;
  getUserSessionByToken(token: string): Promise<UserSession | undefined>;
  getUserActiveSessions(userId: string): Promise<UserSession[]>;
  updateUserSession(sessionId: string, updates: Partial<UserSession>): Promise<void>;
  deactivateAllUserSessions(userId: string): Promise<void>;
  
  // Forum category methods
  getForumCategories(): Promise<ForumCategory[]>;
  createForumCategory(category: InsertForumCategory): Promise<ForumCategory>;
  
  // Forum post methods
  createForumPost(post: InsertForumPost): Promise<ForumPost>;
  getRecentForumPosts(): Promise<(ForumPost & { author: User; categoryName: string })[]>;
  getForumPostsByCategory(categoryId: string): Promise<ForumPost[]>;
  
  // Forum follow methods
  followForum(userId: string, categoryId: string): Promise<ForumFollow>;
  unfollowForum(userId: string, categoryId: string): Promise<void>;
  isFollowingForum(userId: string, categoryId: string): Promise<boolean>;
  getUserFollowedForums(userId: string): Promise<ForumCategory[]>;
  getFollowedForumPosts(userId: string): Promise<(ForumPost & { author: User; categoryName: string })[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private userSessions: Map<string, UserSession>;
  private forumCategories: Map<string, ForumCategory>;
  private forumPosts: Map<string, ForumPost>;
  private forumFollows: Map<string, ForumFollow>;

  constructor() {
    this.users = new Map();
    this.userSessions = new Map();
    this.forumCategories = new Map();
    this.forumPosts = new Map();
    this.forumFollows = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      displayName: insertUser.displayName ?? null,
      isAnonymous: insertUser.isAnonymous ?? null,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  // Forum category methods
  async getForumCategories(): Promise<ForumCategory[]> {
    return Array.from(this.forumCategories.values());
  }

  async createForumCategory(insertCategory: InsertForumCategory): Promise<ForumCategory> {
    const id = randomUUID();
    const category: ForumCategory = {
      ...insertCategory,
      id,
      description: insertCategory.description ?? null,
      icon: insertCategory.icon ?? null,
      color: insertCategory.color ?? null,
      createdAt: new Date()
    };
    this.forumCategories.set(id, category);
    return category;
  }

  // Forum post methods
  async createForumPost(insertPost: InsertForumPost): Promise<ForumPost> {
    const id = randomUUID();
    const post: ForumPost = {
      ...insertPost,
      id,
      likesCount: 0,
      repliesCount: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.forumPosts.set(id, post);
    return post;
  }

  async getRecentForumPosts(): Promise<(ForumPost & { author: User; categoryName: string })[]> {
    const posts = Array.from(this.forumPosts.values());
    const postsWithDetails = await Promise.all(
      posts.map(async (post) => {
        const author = await this.getUser(post.authorId);
        const category = this.forumCategories.get(post.categoryId);
        return {
          ...post,
          author: author || { id: post.authorId, username: 'unknown', displayName: 'Unknown User', isAnonymous: 1, createdAt: new Date() },
          categoryName: category?.name || 'Unknown Category'
        };
      })
    );
    
    // Sort by creation date, most recent first
    return postsWithDetails.sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });
  }

  async getForumPostsByCategory(categoryId: string): Promise<ForumPost[]> {
    return Array.from(this.forumPosts.values()).filter(post => post.categoryId === categoryId);
  }

  // Forum follow methods
  async followForum(userId: string, categoryId: string): Promise<ForumFollow> {
    const id = randomUUID();
    const follow: ForumFollow = {
      id,
      userId,
      categoryId,
      createdAt: new Date()
    };
    const followKey = `${userId}-${categoryId}`;
    this.forumFollows.set(followKey, follow);
    return follow;
  }

  async unfollowForum(userId: string, categoryId: string): Promise<void> {
    const followKey = `${userId}-${categoryId}`;
    this.forumFollows.delete(followKey);
  }

  async isFollowingForum(userId: string, categoryId: string): Promise<boolean> {
    const followKey = `${userId}-${categoryId}`;
    return this.forumFollows.has(followKey);
  }

  async getUserFollowedForums(userId: string): Promise<ForumCategory[]> {
    const userFollows = Array.from(this.forumFollows.values()).filter(follow => follow.userId === userId);
    const followedCategories = userFollows
      .map(follow => this.forumCategories.get(follow.categoryId))
      .filter(Boolean) as ForumCategory[];
    return followedCategories;
  }

  async getFollowedForumPosts(userId: string): Promise<(ForumPost & { author: User; categoryName: string })[]> {
    const followedForums = await this.getUserFollowedForums(userId);
    const followedCategoryIds = followedForums.map(forum => forum.id);
    
    const followedPosts = Array.from(this.forumPosts.values()).filter(post => 
      followedCategoryIds.includes(post.categoryId)
    );
    
    const postsWithDetails = await Promise.all(
      followedPosts.map(async (post) => {
        const author = await this.getUser(post.authorId);
        const category = this.forumCategories.get(post.categoryId);
        return {
          ...post,
          author: author || { id: post.authorId, username: 'unknown', displayName: 'Unknown User', isAnonymous: 1, createdAt: new Date() },
          categoryName: category?.name || 'Unknown Category'
        };
      })
    );
    
    // Sort by creation date, most recent first
    return postsWithDetails.sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });
  }
}

export const storage = new MemStorage();

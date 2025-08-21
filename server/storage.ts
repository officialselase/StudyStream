import { 
  type User, 
  type InsertUser, 
  type ForumCategory, 
  type InsertForumCategory,
  type ForumPost,
  type InsertForumPost,
  type ForumReply,
  type InsertForumReply 
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Forum category methods
  getForumCategories(): Promise<ForumCategory[]>;
  createForumCategory(category: InsertForumCategory): Promise<ForumCategory>;
  
  // Forum post methods
  createForumPost(post: InsertForumPost): Promise<ForumPost>;
  getRecentForumPosts(): Promise<(ForumPost & { author: User; categoryName: string })[]>;
  getForumPostsByCategory(categoryId: string): Promise<ForumPost[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private forumCategories: Map<string, ForumCategory>;
  private forumPosts: Map<string, ForumPost>;

  constructor() {
    this.users = new Map();
    this.forumCategories = new Map();
    this.forumPosts = new Map();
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
}

export const storage = new MemStorage();

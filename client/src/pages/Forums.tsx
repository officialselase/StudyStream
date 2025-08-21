import { useState, useEffect } from "react";
import { Search, Users, Heart, HandHeart, Star, Brain, MapPin, MessageCircle, Plus, AlertTriangle, UserPlus, UserMinus } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCurrentUser } from "@/lib/firebase";
import { apiRequest } from "@/lib/queryClient";
import type { ForumCategory, ForumPost, User } from "@shared/schema";

const Forums = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [filter, setFilter] = useState<string>("all");
  const queryClient = useQueryClient();

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
  }, []);

  // Query for forum categories
  const { data: categories, isLoading: categoriesLoading } = useQuery<ForumCategory[]>({
    queryKey: ["/api/forum-categories"],
    enabled: !!currentUser,
  });

  // Query for recent posts
  const { data: recentPosts, isLoading: postsLoading } = useQuery<(ForumPost & { author: User; categoryName: string })[]>({
    queryKey: ["/api/forum-posts/recent"],
    enabled: !!currentUser,
  });

  // Query for user's followed forums
  const { data: followedForums, isLoading: followedLoading } = useQuery<ForumCategory[]>({
    queryKey: ["/api/forum-follows", currentUser?.uid],
    enabled: !!currentUser,
  });

  // Query for posts from followed forums
  const { data: followedPosts, isLoading: followedPostsLoading } = useQuery<(ForumPost & { author: User; categoryName: string })[]>({
    queryKey: ["/api/forum-follows", currentUser?.uid, "posts"],
    enabled: !!currentUser && filter === "following",
  });

  // Follow forum mutation
  const followForumMutation = useMutation({
    mutationFn: async ({ categoryId }: { categoryId: string }) => {
      return apiRequest("/api/forum-follows", "POST", {
        userId: currentUser?.uid,
        categoryId
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/forum-follows", currentUser?.uid] });
    }
  });

  // Unfollow forum mutation
  const unfollowForumMutation = useMutation({
    mutationFn: async ({ categoryId }: { categoryId: string }) => {
      return apiRequest(`/api/forum-follows/${currentUser?.uid}/${categoryId}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/forum-follows", currentUser?.uid] });
    }
  });

  // Check if user follows a specific forum
  const isFollowingForum = (categoryId: string) => {
    return followedForums?.some(forum => forum.id === categoryId) || false;
  };

  // Handle follow/unfollow
  const handleFollowToggle = (categoryId: string) => {
    if (!currentUser) return;
    
    if (isFollowingForum(categoryId)) {
      unfollowForumMutation.mutate({ categoryId });
    } else {
      followForumMutation.mutate({ categoryId });
    }
  };

  const forumCategories = [
    {
      id: "general",
      name: "General Cancer Support",
      description: "General discussions about cancer journey, experiences, and mutual support.",
      icon: Users,
      color: "primary",
      posts: 1234,
      members: 456,
      lastPost: "2 hours ago",
    },
    {
      id: "breast-cancer",
      name: "Breast Cancer Forum",
      description: "Support and information specifically for breast cancer patients and survivors.",
      icon: Heart,
      color: "pink",
      posts: 892,
      members: 234,
      lastPost: "4 hours ago",
    },
    {
      id: "caregivers",
      name: "Caregivers' Corner",
      description: "A dedicated space for caregivers to share experiences, advice, and support.",
      icon: HandHeart,
      color: "green",
      posts: 567,
      members: 189,
      lastPost: "1 hour ago",
    },
    {
      id: "survivors",
      name: "Survivor Stories",
      description: "Inspiring testimonials and stories of hope from cancer survivors.",
      icon: Star,
      color: "yellow",
      posts: 324,
      members: 156,
      lastPost: "6 hours ago",
    },
    {
      id: "mental-health",
      name: "Mental Health Support",
      description: "Discussions on coping mechanisms, anxiety, depression, and emotional wellness.",
      icon: Brain,
      color: "purple",
      posts: 445,
      members: 203,
      lastPost: "3 hours ago",
    },
    {
      id: "ghana",
      name: "Ghana-Specific Support",
      description: "Local resources, healthcare navigation, and Ghana-specific cancer experiences.",
      icon: MapPin,
      color: "orange",
      posts: 278,
      members: 98,
      lastPost: "5 hours ago",
    },
  ];

  const mockRecentPosts = [
    {
      id: "1",
      title: "Just finished my first chemo session - what to expect next?",
      content: "Hi everyone, I just completed my first chemotherapy session yesterday and I'm feeling anxious about what comes next. The nurses were wonderful but I'd love to hear from others who have been through this...",
      authorName: "user_def456",
      categoryName: "General Cancer Support",
      repliesCount: 12,
      likesCount: 8,
      createdAt: "2 hours ago",
    },
    {
      id: "2",
      title: "Celebrating 2 years cancer-free today! 🎉",
      content: "I wanted to share this milestone with our wonderful community. Two years ago, I received my breast cancer diagnosis and felt so lost. This forum has been such a source of strength...",
      authorName: "survivor_hope",
      categoryName: "Survivor Stories",
      repliesCount: 28,
      likesCount: 45,
      createdAt: "4 hours ago",
    },
    {
      id: "3",
      title: "Looking for recommendations for oncologists in Kumasi",
      content: "My father was recently diagnosed and we're looking for experienced oncologists in the Kumasi area. Has anyone had good experiences with doctors there? Any recommendations would be greatly appreciated...",
      authorName: "caring_son",
      categoryName: "Ghana-Specific Support",
      repliesCount: 6,
      likesCount: 3,
      createdAt: "1 day ago",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      primary: "bg-primary-100 text-primary-600",
      pink: "bg-pink-100 text-pink-600",
      green: "bg-green-100 text-green-600",
      yellow: "bg-yellow-100 text-yellow-600",
      purple: "bg-purple-100 text-purple-600",
      orange: "bg-orange-100 text-orange-600",
    };
    return colors[color as keyof typeof colors] || colors.primary;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-4">Community Forums</h1>
            <p className="text-xl text-slate-600">
              Connect with others who understand your journey. Share experiences, ask questions, and offer support.
            </p>
          </div>
          {currentUser && (
            <div className="bg-white rounded-xl p-4 shadow-lg border border-slate-200">
              <div className="text-sm text-slate-500 mb-1">Logged in as:</div>
              <div className="font-semibold text-slate-800">{currentUser.uid}</div>
            </div>
          )}
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search forums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="all">All Categories</option>
            <option value="following">My Followed Forums</option>
            <option value="active">Most Active</option>
            <option value="recent">Recent Posts</option>
          </select>
        </div>
      </div>

      {/* Forum Categories */}
      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {forumCategories.map((category) => {
          const IconComponent = category.icon;
          const isFollowing = isFollowingForum(category.id);
          
          return (
            <div key={category.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${getColorClasses(category.color)}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-800">{category.name}</h3>
                  <p className="text-sm text-slate-500">{category.posts} posts • {category.members} members</p>
                </div>
                {currentUser && (
                  <button
                    onClick={() => handleFollowToggle(category.id)}
                    disabled={followForumMutation.isPending || unfollowForumMutation.isPending}
                    className={`p-2 rounded-xl transition-colors duration-200 ${
                      isFollowing
                        ? 'bg-green-100 text-green-600 hover:bg-green-200'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                    title={isFollowing ? 'Unfollow forum' : 'Follow forum'}
                  >
                    {isFollowing ? <UserMinus className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  </button>
                )}
              </div>
              <p className="text-slate-600 mb-4">{category.description}</p>
              <div className="flex items-center justify-between">
                <button className={`font-semibold hover:opacity-80 transition-opacity duration-200 flex items-center ${
                  category.color === 'primary' ? 'text-primary-600' :
                  category.color === 'pink' ? 'text-pink-600' :
                  category.color === 'green' ? 'text-green-600' :
                  category.color === 'yellow' ? 'text-yellow-600' :
                  category.color === 'purple' ? 'text-purple-600' :
                  'text-orange-600'
                }`}>
                  View Forum
                </button>
                <div className="flex items-center gap-3">
                  {isFollowing && (
                    <span className="text-xs text-green-600 font-semibold bg-green-100 px-2 py-1 rounded-lg">
                      Following
                    </span>
                  )}
                  <span className="text-xs text-slate-400">Last post: {category.lastPost}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Posts */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800">
            {filter === "following" ? "Posts from Your Followed Forums" : "Recent Forum Posts"}
          </h2>
          {filter === "following" && followedForums && followedForums.length === 0 && currentUser && (
            <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              Follow forums to see updates here
            </span>
          )}
        </div>
        
        <div className="space-y-6">
          {/* Show loading states */}
          {((filter === "following" && followedPostsLoading) || postsLoading) && (
            <div className="text-center py-12">
              <div className="text-slate-500">Loading posts...</div>
            </div>
          )}
          
          {/* Show appropriate posts based on filter */}
          {(() => {
            let postsToShow: (ForumPost & { author: User; categoryName: string })[] | any[] = [];
            
            if (filter === "following") {
              if (followedPosts && followedPosts.length > 0) {
                postsToShow = followedPosts;
              } else if (!followedPostsLoading && followedForums && followedForums.length === 0) {
                return (
                  <div className="text-center py-12">
                    <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500 mb-2">You're not following any forums yet.</p>
                    <p className="text-sm text-slate-400">Follow some forums above to see their latest posts here!</p>
                  </div>
                );
              } else if (!followedPostsLoading) {
                return (
                  <div className="text-center py-12">
                    <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No posts yet from your followed forums.</p>
                  </div>
                );
              }
            } else {
              postsToShow = mockRecentPosts; // Use real posts when available: recentPosts || []
            }
            
            return postsToShow.map((post: any) => (
              <div key={post.id} className="border-b border-slate-200 pb-6 last:border-b-0 last:pb-0">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-slate-800 hover:text-primary-600 cursor-pointer">
                    {post.title}
                  </h3>
                  <span className="text-sm text-slate-500 whitespace-nowrap ml-4">{post.createdAt}</span>
                </div>
                <p className="text-slate-600 mb-3">{post.content}</p>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Posted by: <strong>{post.authorName || post.author?.displayName}</strong> in <strong>{post.categoryName}</strong></span>
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      {post.repliesCount} replies
                    </span>
                    <span className="flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      {post.likesCount} likes
                    </span>
                  </div>
                </div>
              </div>
            ));
          })()}
        </div>

        <div className="mt-8 text-center">
          <button className="px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200 flex items-center mx-auto">
            <Plus className="w-5 h-5 mr-2" />
            Create New Post
          </button>
        </div>
      </div>

      {/* Forum Disclaimer */}
      <div className="mt-12 bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-xl">
        <div className="flex">
          <div className="flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-semibold text-amber-800 mb-2">Forum Guidelines</h3>
            <p className="text-amber-700 text-sm">
              Please remember that advice shared in these forums comes from fellow community members and is not professional medical advice. Always consult with your healthcare provider for medical decisions. Be respectful, supportive, and maintain privacy by not sharing personal medical details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forums;

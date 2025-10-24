import { useState, useEffect } from "react";
import { Search, Users, Heart, HandHeart, Star, Brain, MapPin, MessageCircle, Plus, AlertTriangle, UserPlus, UserMinus } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth, getCurrentUser } from "@/lib/auth";
import type { ForumCategory, ForumPost, User } from "@shared/schema";

const Forums = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const queryClient = useQueryClient();
  const { user: currentUser, isAuthenticated } = useAuth();

  // Query for forum categories
  const { data: categories, isLoading: categoriesLoading } = useQuery<ForumCategory[]>({
    queryKey: ["/api/forum/categories/"],
    queryFn: async () => {
      const response = await fetch("/api/forum/categories/", {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch categories");
      const data = await response.json();
      return data.results || data;
    },
  });

  // Query for recent posts
  const { data: recentPosts, isLoading: postsLoading } = useQuery<ForumPost[]>({
    queryKey: ["/api/forum/posts/"],
    queryFn: async () => {
      const response = await fetch("/api/forum/posts/", {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch posts");
      const data = await response.json();
      return data.results || data;
    },
  });

  // Query for user's followed forums (only if authenticated)
  const { data: followedForums, isLoading: followedLoading } = useQuery<ForumCategory[]>({
    queryKey: ["/api/forum/follows/", currentUser?.id],
    queryFn: async () => {
      // This endpoint might not exist yet, so we'll implement it differently
      // For now, we'll track follows client-side or use a different approach
      return [];
    },
    enabled: isAuthenticated,
  });

  // Query for posts from followed forums
  const { data: followedPosts, isLoading: followedPostsLoading } = useQuery<ForumPost[]>({
    queryKey: ["/api/forum/posts/", "following", currentUser?.id],
    queryFn: async () => {
      // Get posts from followed categories
      if (!followedForums || followedForums.length === 0) return [];
      
      const categoryIds = followedForums.map(f => f.id).join(',');
      const response = await fetch(`/api/forum/posts/?category=${categoryIds}`, {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch followed posts");
      const data = await response.json();
      return data.results || data;
    },
    enabled: isAuthenticated && filter === "following" && !!followedForums,
  });

  // Follow forum mutation
  const followForumMutation = useMutation({
    mutationFn: async ({ categoryId }: { categoryId: number }) => {
      const response = await fetch(`/api/forum/categories/${categoryId}/follow/`, {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to follow forum");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/forum/follows/", currentUser?.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/forum/categories/"] });
    }
  });

  // Unfollow forum mutation (same endpoint, toggles follow status)
  const unfollowForumMutation = useMutation({
    mutationFn: async ({ categoryId }: { categoryId: number }) => {
      const response = await fetch(`/api/forum/categories/${categoryId}/follow/`, {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to unfollow forum");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/forum/follows/", currentUser?.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/forum/categories/"] });
    }
  });

  // Check if user follows a specific forum
  const isFollowingForum = (categoryId: number) => {
    return followedForums?.some(forum => forum.id === categoryId) || false;
  };

  // Handle follow/unfollow
  const handleFollowToggle = (categoryId: number) => {
    if (!isAuthenticated) return;
    
    // Django endpoint toggles follow status, so we use the same mutation
    followForumMutation.mutate({ categoryId });
  };

  // Map category names to icons and colors
  const getCategoryIcon = (name: string) => {
    const iconMap: { [key: string]: any } = {
      "General Cancer Support": Users,
      "Breast Cancer Forum": Heart,
      "Caregivers' Corner": HandHeart,
      "Survivor Stories": Star,
      "Mental Health Support": Brain,
      "Ghana-Specific Support": MapPin,
    };
    return iconMap[name] || Users;
  };

  const getCategoryColor = (name: string) => {
    const colorMap: { [key: string]: string } = {
      "General Cancer Support": "primary",
      "Breast Cancer Forum": "pink",
      "Caregivers' Corner": "green",
      "Survivor Stories": "yellow",
      "Mental Health Support": "purple",
      "Ghana-Specific Support": "orange",
    };
    return colorMap[name] || "primary";
  };

  // Use categories from API or fallback to empty array
  const forumCategories = categories || [];

  // Format date helper
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    if (diffInHours < 48) return "1 day ago";
    return `${Math.floor(diffInHours / 24)} days ago`;
  };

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
              <div className="font-semibold text-slate-800">{currentUser.display_name || currentUser.username}</div>
              {currentUser.is_anonymous && (
                <div className="text-xs text-slate-400">Anonymous User</div>
              )}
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
        {categoriesLoading ? (
          <div className="col-span-2 text-center py-12">
            <div className="text-slate-500">Loading forum categories...</div>
          </div>
        ) : forumCategories.length === 0 ? (
          <div className="col-span-2 text-center py-12">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No forum categories available.</p>
          </div>
        ) : (
          forumCategories.map((category) => {
            const IconComponent = getCategoryIcon(category.name);
            const categoryColor = getCategoryColor(category.name);
            const isFollowing = isFollowingForum(category.id);
            
            return (
              <div key={category.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${getColorClasses(categoryColor)}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-800">{category.name}</h3>
                    <p className="text-sm text-slate-500">0 posts</p>
                  </div>
                  {isAuthenticated && (
                    <button
                      onClick={() => handleFollowToggle(category.id)}
                      disabled={followForumMutation.isPending}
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
                    categoryColor === 'primary' ? 'text-primary-600' :
                    categoryColor === 'pink' ? 'text-pink-600' :
                    categoryColor === 'green' ? 'text-green-600' :
                    categoryColor === 'yellow' ? 'text-yellow-600' :
                    categoryColor === 'purple' ? 'text-purple-600' :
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
                    <span className="text-xs text-slate-400">
                      Created: {formatDate(category.created_at)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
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
            let postsToShow: ForumPost[] = [];
            let isLoadingPosts = false;
            
            if (filter === "following") {
              postsToShow = followedPosts || [];
              isLoadingPosts = followedPostsLoading;
              
              if (!isLoadingPosts && !isAuthenticated) {
                return (
                  <div className="text-center py-12">
                    <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500 mb-2">Please log in to see posts from followed forums.</p>
                  </div>
                );
              }
              
              if (!isLoadingPosts && followedForums && followedForums.length === 0) {
                return (
                  <div className="text-center py-12">
                    <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500 mb-2">You're not following any forums yet.</p>
                    <p className="text-sm text-slate-400">Follow some forums above to see their latest posts here!</p>
                  </div>
                );
              }
              
              if (!isLoadingPosts && postsToShow.length === 0) {
                return (
                  <div className="text-center py-12">
                    <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No posts yet from your followed forums.</p>
                  </div>
                );
              }
            } else {
              postsToShow = recentPosts || [];
              isLoadingPosts = postsLoading;
            }
            
            if (isLoadingPosts) {
              return (
                <div className="text-center py-12">
                  <div className="text-slate-500">Loading posts...</div>
                </div>
              );
            }
            
            if (postsToShow.length === 0) {
              return (
                <div className="text-center py-12">
                  <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No posts available.</p>
                </div>
              );
            }
            
            return postsToShow.map((post: ForumPost) => (
              <div key={post.id} className="border-b border-slate-200 pb-6 last:border-b-0 last:pb-0">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-slate-800 hover:text-primary-600 cursor-pointer">
                    {post.title}
                  </h3>
                  <span className="text-sm text-slate-500 whitespace-nowrap ml-4">
                    {formatDate(post.created_at)}
                  </span>
                </div>
                <p className="text-slate-600 mb-3 line-clamp-3">{post.content}</p>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>
                    Posted by: <strong>{post.author?.display_name || post.author?.username || 'Anonymous'}</strong>
                    {post.category && <span> in <strong>{post.category.name}</strong></span>}
                  </span>
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      {post.replies_count || 0} replies
                    </span>
                    <span className="flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      {post.likes_count || 0} likes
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

import { useState, useEffect } from "react";
import { User, MessageCircle, Heart, Bot } from "lucide-react";
import { getCurrentUser } from "@/lib/firebase";

const Profile = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
  }, []);

  const mockActivity = [
    {
      type: "post",
      title: "Posted in Breast Cancer Forum",
      description: "Thank you all for the support during my treatment",
      time: "2 hours ago",
      icon: MessageCircle,
      color: "green",
    },
    {
      type: "like",
      title: "Liked a post in General Support",
      description: "Managing anxiety during treatment",
      time: "1 day ago",
      icon: Heart,
      color: "blue",
    },
    {
      type: "ai",
      title: "Used AI Assistant",
      description: "Asked about nutrition during chemotherapy",
      time: "3 days ago",
      icon: Bot,
      color: "purple",
    },
  ];

  const mockPosts = [
    {
      id: "1",
      title: "Thank you all for the support during my treatment",
      content: "I wanted to express my gratitude to this amazing community. The support and encouragement I've received here has been invaluable during my chemotherapy sessions...",
      category: "Breast Cancer Forum",
      time: "2 hours ago",
      replies: 15,
      likes: 23,
      color: "primary",
    },
    {
      id: "2",
      title: "Looking for support group recommendations in Accra",
      content: "Hi everyone, I'm newly diagnosed and looking for in-person support groups in the Accra area. Has anyone had good experiences with local groups they could recommend?",
      category: "Ghana-Specific Support",
      time: "5 days ago",
      replies: 8,
      likes: 12,
      color: "green",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">User Profile</h1>
        <p className="text-xl text-slate-600">Manage your account and view your activity on Ghana Cancer Lifeline.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-primary-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">
                {currentUser ? currentUser.uid : "user_abc123xyz"}
              </h2>
              <p className="text-slate-600">Community Member</p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Member since:</span>
                <span className="text-slate-800 font-medium">March 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Forum posts:</span>
                <span className="text-slate-800 font-medium">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Helpful responses:</span>
                <span className="text-slate-800 font-medium">8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="text-green-600 font-medium">Active</span>
              </div>
            </div>

            <button className="w-full mt-6 px-4 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Activity and Settings */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recent Activity */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {mockActivity.map((activity, index) => {
                const IconComponent = activity.icon;
                const colorClasses = {
                  green: "bg-green-100 text-green-600",
                  blue: "bg-blue-100 text-blue-600",
                  purple: "bg-purple-100 text-purple-600",
                };
                
                return (
                  <div key={index} className="flex items-start">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 ${colorClasses[activity.color as keyof typeof colorClasses]}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-slate-800 font-medium">{activity.title}</p>
                      <p className="text-slate-600 text-sm">{activity.description}</p>
                      <p className="text-slate-400 text-xs">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* My Posts */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-800">My Forum Posts</h3>
              <button className="px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors duration-200">
                Create New Post
              </button>
            </div>
            <div className="space-y-6">
              {mockPosts.map((post) => (
                <div key={post.id} className={`border-l-4 pl-6 ${post.color === 'primary' ? 'border-primary-500' : 'border-green-500'}`}>
                  <h4 className="text-lg font-semibold text-slate-800 mb-2">{post.title}</h4>
                  <p className="text-slate-600 mb-3">{post.content}</p>
                  <div className="flex items-center text-sm text-slate-500 space-x-4">
                    <span>{post.category}</span>
                    <span>•</span>
                    <span>{post.time}</span>
                    <span>•</span>
                    <span className="flex items-center">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      {post.replies} replies
                    </span>
                    <span className="flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      {post.likes} likes
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Settings</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-slate-800 mb-4">Notifications</h4>
                <div className="space-y-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                    />
                    <span className="ml-3 text-slate-700">Email notifications for forum replies</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                    />
                    <span className="ml-3 text-slate-700">Weekly community updates</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                    />
                    <span className="ml-3 text-slate-700">New resource notifications</span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-slate-800 mb-4">Privacy</h4>
                <div className="space-y-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                    />
                    <span className="ml-3 text-slate-700">Show my posts in community activity</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                    />
                    <span className="ml-3 text-slate-700">Allow direct messages from other users</span>
                  </label>
                </div>
              </div>
            </div>

            <button className="mt-6 px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

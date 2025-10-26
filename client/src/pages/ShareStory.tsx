import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Eye, MessageCircle, Calendar, MapPin, User, Plus, Filter } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Story } from "@shared/schema";
import StorySubmissionForm from "@/components/StorySubmissionForm";
import StoryCard from "@/components/StoryCard";

const ShareStory = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [featuredStories, setFeaturedStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchStories();
    fetchFeaturedStories();
  }, [filter]);

  const fetchStories = async () => {
    try {
      const params = new URLSearchParams();
      if (filter !== 'all') {
        params.append('type', filter);
      }
      
      const response = await fetch(`/api/stories/?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setStories(data.results || data);
      }
    } catch (error) {
      console.error('Error fetching stories:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFeaturedStories = async () => {
    try {
      const response = await fetch('/api/stories/featured/');
      if (response.ok) {
        const data = await response.json();
        setFeaturedStories(data);
      }
    } catch (error) {
      console.error('Error fetching featured stories:', error);
    }
  };

  const handleStorySubmitted = () => {
    setShowSubmissionForm(false);
    fetchStories();
  };

  const storyTypes = [
    { value: 'all', label: 'All Stories' },
    { value: 'patient', label: 'Patient Stories' },
    { value: 'survivor', label: 'Survivor Stories' },
    { value: 'caregiver', label: 'Caregiver Stories' },
    { value: 'family', label: 'Family Stories' },
    { value: 'healthcare', label: 'Healthcare Professional Stories' },
  ];

  if (showSubmissionForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Button
              variant="outline"
              onClick={() => setShowSubmissionForm(false)}
              className="mb-4"
            >
              ← Back to Stories
            </Button>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Share Your Story</h1>
            <p className="text-slate-600">
              Your story can inspire and help others on their cancer journey. Share your experience with our community.
            </p>
          </div>
          
          <StorySubmissionForm onSubmitted={handleStorySubmitted} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Share Your Story</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Every story matters. Share your cancer journey to inspire hope, provide support, 
            and help others feel less alone in their fight.
          </p>
          
          {isAuthenticated ? (
            <Button
              onClick={() => setShowSubmissionForm(true)}
              size="lg"
              className="bg-primary-600 hover:bg-primary-700"
            >
              <Plus className="w-5 h-5 mr-2" />
              Share Your Story
            </Button>
          ) : (
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 max-w-md mx-auto">
              <p className="text-slate-600 mb-4">
                Join our community to share your story and connect with others.
              </p>
              <Button
                onClick={() => navigate('/auth')}
                size="lg"
                className="w-full"
              >
                Sign Up to Share Your Story
              </Button>
            </div>
          )}
        </div>

        {/* Featured Stories Section */}
        {featuredStories.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
              <Heart className="w-6 h-6 mr-2 text-accent-500" />
              Featured Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredStories.map((story) => (
                <StoryCard key={story.id} story={story} featured />
              ))}
            </div>
          </div>
        )}

        {/* Filter Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-800">Community Stories</h2>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-slate-500" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {storyTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stories Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="h-3 bg-slate-200 rounded"></div>
                    <div className="h-3 bg-slate-200 rounded"></div>
                    <div className="h-3 bg-slate-200 rounded w-2/3"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : stories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">No Stories Yet</h3>
            <p className="text-slate-600 mb-4">
              Be the first to share your story with our community.
            </p>
            {isAuthenticated && (
              <Button
                onClick={() => setShowSubmissionForm(true)}
                variant="outline"
              >
                Share Your Story
              </Button>
            )}
          </div>
        )}

        {/* Call to Action Section */}
        <div className="mt-16 bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">
            Your Story Can Make a Difference
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Whether you're a patient, survivor, caregiver, or healthcare professional, 
            your experience can provide hope and guidance to others facing similar challenges.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-primary-600" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Inspire Hope</h4>
              <p className="text-sm text-slate-600">
                Share your journey to give others strength and courage
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="w-6 h-6 text-accent-600" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Build Community</h4>
              <p className="text-sm text-slate-600">
                Connect with others who understand your experience
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <MessageCircle className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Provide Guidance</h4>
              <p className="text-sm text-slate-600">
                Help others navigate their cancer journey with your insights
              </p>
            </div>
          </div>
          
          {!isAuthenticated && (
            <Button
              onClick={() => navigate('/auth')}
              size="lg"
              className="bg-primary-600 hover:bg-primary-700"
            >
              Join Our Community
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShareStory;
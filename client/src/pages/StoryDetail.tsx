import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Heart, Eye, MessageCircle, Calendar, MapPin, User, ArrowLeft, 
  Share2, Flag, Star, AlertTriangle 
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Story, StoryComment } from "@shared/schema";

const StoryDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [story, setStory] = useState<Story | null>(null);
  const [comments, setComments] = useState<StoryComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [commentAnonymous, setCommentAnonymous] = useState(false);

  useEffect(() => {
    if (id) {
      fetchStory();
      fetchComments();
    }
  }, [id]);

  const fetchStory = async () => {
    try {
      const response = await fetch(`/api/stories/${id}/`, {
        credentials: 'include',
      });
      
      if (response.ok) {
        const data = await response.json();
        setStory(data);
        setLikeCount(data.likes_count);
        // Check if user has liked this story (would need to be added to API response)
      } else if (response.status === 404) {
        setError('Story not found');
      } else {
        setError('Failed to load story');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await fetch(`/api/stories/${id}/comments/`, {
        credentials: 'include',
      });
      
      if (response.ok) {
        const data = await response.json();
        setComments(data.results || data);
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }

    try {
      const response = await fetch(`/api/stories/${id}/like/`, {
        method: 'POST',
        credentials: 'include',
      });
      
      if (response.ok) {
        const data = await response.json();
        setIsLiked(data.liked);
        setLikeCount(data.like_count);
      }
    } catch (error) {
      console.error('Error liking story:', error);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }

    if (!newComment.trim()) return;

    setIsSubmittingComment(true);
    
    try {
      const response = await fetch(`/api/stories/${id}/comments/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          content: newComment.trim(),
          is_anonymous: commentAnonymous,
        }),
      });
      
      if (response.ok) {
        const newCommentData = await response.json();
        setComments([...comments, newCommentData]);
        setNewComment('');
        setCommentAnonymous(false);
      }
    } catch (error) {
      console.error('Error submitting comment:', error);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const getStoryTypeColor = (type: string) => {
    const colors = {
      patient: 'bg-blue-100 text-blue-800',
      survivor: 'bg-green-100 text-green-800',
      caregiver: 'bg-purple-100 text-purple-800',
      family: 'bg-pink-100 text-pink-800',
      healthcare: 'bg-orange-100 text-orange-800',
    };
    return colors[type as keyof typeof colors] || 'bg-slate-100 text-slate-800';
  };

  const getStoryTypeLabel = (type: string) => {
    const labels = {
      patient: 'Patient Story',
      survivor: 'Survivor Story',
      caregiver: 'Caregiver Story',
      family: 'Family Story',
      healthcare: 'Healthcare Professional Story',
    };
    return labels[type as keyof typeof labels] || type;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-200 rounded w-1/4 mb-6"></div>
            <Card>
              <CardHeader>
                <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-slate-200 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="h-4 bg-slate-200 rounded"></div>
                  <div className="h-4 bg-slate-200 rounded"></div>
                  <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button
            variant="outline"
            onClick={() => navigate('/share-story')}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Stories
          </Button>
          
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {error || 'Story not found'}
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={() => navigate('/share-story')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Stories
        </Button>

        {/* Story Content */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Badge className={getStoryTypeColor(story.story_type)}>
                  {getStoryTypeLabel(story.story_type)}
                </Badge>
                {story.is_featured && (
                  <Badge variant="secondary" className="bg-accent-100 text-accent-800">
                    <Star className="w-3 h-3 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Flag className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <CardTitle className="text-2xl md:text-3xl mb-4">
              {story.title}
            </CardTitle>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-4">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-1" />
                <span>{story.is_anonymous ? 'Anonymous' : story.author_name}</span>
              </div>
              
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{formatDate(story.published_at || story.created_at)}</span>
              </div>
              
              {story.location && (
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{story.location}</span>
                </div>
              )}
              
              <div className="flex items-center">
                <Eye className="w-4 h-4 mr-1" />
                <span>{story.views_count} views</span>
              </div>
            </div>

            {/* Story metadata */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {story.cancer_type && (
                <div>
                  <span className="font-medium text-slate-700">Cancer Type:</span>
                  <span className="ml-2 text-slate-600">{story.cancer_type}</span>
                </div>
              )}
              
              {story.diagnosis_year && (
                <div>
                  <span className="font-medium text-slate-700">Diagnosed:</span>
                  <span className="ml-2 text-slate-600">{story.diagnosis_year}</span>
                </div>
              )}
            </div>

            {/* Content warnings */}
            {story.content_warnings && story.content_warnings.length > 0 && (
              <Alert className="mb-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Content Warning:</strong> This story contains content related to:{' '}
                  {story.content_warnings.join(', ')}
                </AlertDescription>
              </Alert>
            )}
          </CardHeader>
          
          <CardContent>
            <div className="prose prose-slate max-w-none mb-6">
              <div className="whitespace-pre-wrap text-slate-700 leading-relaxed">
                {story.content}
              </div>
            </div>
            
            {/* Tags */}
            {story.tags && story.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {story.tags.map((tag, index) => (
                  <Badge key={index} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
            
            {/* Engagement Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-200">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  onClick={handleLike}
                  className={`flex items-center space-x-2 ${
                    isLiked ? 'text-red-600 hover:text-red-700' : 'text-slate-600 hover:text-red-600'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{likeCount}</span>
                </Button>
                
                <div className="flex items-center space-x-2 text-slate-600">
                  <MessageCircle className="w-5 h-5" />
                  <span>{comments.length}</span>
                </div>
              </div>
              
              <div className="text-sm text-slate-500">
                Story #{story.id.slice(0, 8)}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comments Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Comments ({comments.length})
            </CardTitle>
          </CardHeader>
          
          <CardContent>
            {/* Comment Form */}
            {isAuthenticated ? (
              <form onSubmit={handleSubmitComment} className="mb-6">
                <Textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts or support..."
                  rows={3}
                  className="mb-3"
                />
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 text-sm">
                    <input
                      type="checkbox"
                      checked={commentAnonymous}
                      onChange={(e) => setCommentAnonymous(e.target.checked)}
                      className="rounded"
                    />
                    <span>Comment anonymously</span>
                  </label>
                  
                  <Button
                    type="submit"
                    disabled={!newComment.trim() || isSubmittingComment}
                    size="sm"
                  >
                    {isSubmittingComment ? 'Posting...' : 'Post Comment'}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="mb-6 p-4 bg-slate-50 rounded-lg text-center">
                <p className="text-slate-600 mb-3">
                  Join our community to leave comments and support others.
                </p>
                <Button onClick={() => navigate('/auth')} size="sm">
                  Sign In to Comment
                </Button>
              </div>
            )}

            {/* Comments List */}
            <div className="space-y-4">
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <div key={comment.id} className="border-l-2 border-slate-200 pl-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <User className="w-4 h-4 text-slate-500" />
                      <span className="font-medium text-slate-700">
                        {comment.is_anonymous ? 'Anonymous' : comment.author?.display_name || comment.author?.username}
                      </span>
                      <span className="text-sm text-slate-500">
                        {formatDate(comment.created_at)}
                      </span>
                    </div>
                    <p className="text-slate-700 whitespace-pre-wrap">
                      {comment.content}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No comments yet. Be the first to share your thoughts!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StoryDetail;
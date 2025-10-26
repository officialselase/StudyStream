import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Heart, Bookmark, Download, Eye, Clock, User, Calendar, 
  Star, Share2, ExternalLink, Play, FileText, Tag, AlertTriangle 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/lib/auth';

interface EducationalResource {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  resource_type: string;
  category: {
    id: number;
    name: string;
    slug: string;
    color: string;
  };
  target_audience: string[];
  difficulty_level: string;
  author: string;
  reviewed_by?: string;
  medical_disclaimer: string;
  external_url?: string;
  video_url?: string;
  download_url?: string;
  tags: string[];
  keywords: string;
  is_featured: boolean;
  published_at: string;
  last_reviewed?: string;
  view_count: number;
  like_count: number;
  download_count: number;
  reading_time: number;
  is_liked: boolean;
  is_bookmarked: boolean;
  related_resources: EducationalResource[];
  average_rating?: number;
  feedback_count: number;
  created_at: string;
  updated_at: string;
}

interface ResourceFeedback {
  id: number;
  rating: number;
  comment: string;
  is_anonymous: boolean;
  user_display_name: string;
  created_at: string;
}

const RESOURCE_TYPE_LABELS = {
  article: 'Article',
  guide: 'Guide',
  factsheet: 'Fact Sheet',
  video: 'Video',
  infographic: 'Infographic',
  checklist: 'Checklist',
  worksheet: 'Worksheet',
  external_link: 'External Link',
};

const DIFFICULTY_LABELS = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const AUDIENCE_LABELS = {
  patients: 'Patients',
  survivors: 'Survivors',
  caregivers: 'Caregivers',
  families: 'Families',
  healthcare_providers: 'Healthcare Providers',
  general: 'General Public',
};

export default function ResourceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  
  const [resource, setResource] = useState<EducationalResource | null>(null);
  const [feedback, setFeedback] = useState<ResourceFeedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [submittingFeedback, setSubmittingFeedback] = useState(false);
  
  // Feedback form state
  const [rating, setRating] = useState<string>('');
  const [comment, setComment] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchResource();
      fetchFeedback();
    }
  }, [slug]);

  const fetchResource = async () => {
    try {
      const response = await fetch(`/api/content/resources/${slug}/`);
      if (response.ok) {
        const data = await response.json();
        setResource(data);
      } else if (response.status === 404) {
        navigate('/education');
        toast({
          title: "Resource not found",
          description: "The requested resource could not be found.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error fetching resource:', error);
      toast({
        title: "Error",
        description: "Failed to load resource. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchFeedback = async () => {
    if (!resource) return;
    
    try {
      const response = await fetch(`/api/content/resources/${resource.id}/feedback/list/`);
      if (response.ok) {
        const data = await response.json();
        setFeedback(data.results || data);
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
    }
  };

  const handleLike = async () => {
    if (!resource || !user) {
      toast({
        title: "Login required",
        description: "Please log in to like resources.",
        variant: "destructive",
      });
      return;
    }

    try {
      const method = resource.is_liked ? 'DELETE' : 'POST';
      const response = await fetch(`/api/content/resources/${resource.id}/like/`, {
        method,
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setResource(prev => prev ? {
          ...prev,
          is_liked: data.liked,
          like_count: data.like_count
        } : null);
      }
    } catch (error) {
      console.error('Error toggling like:', error);
      toast({
        title: "Error",
        description: "Failed to update like status.",
        variant: "destructive",
      });
    }
  };

  const handleBookmark = async () => {
    if (!resource || !user) {
      toast({
        title: "Login required",
        description: "Please log in to bookmark resources.",
        variant: "destructive",
      });
      return;
    }

    try {
      const method = resource.is_bookmarked ? 'DELETE' : 'POST';
      const response = await fetch(`/api/content/resources/${resource.id}/bookmark/`, {
        method,
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setResource(prev => prev ? {
          ...prev,
          is_bookmarked: data.bookmarked
        } : null);
        
        toast({
          title: data.bookmarked ? "Bookmarked" : "Bookmark removed",
          description: data.bookmarked 
            ? "Resource added to your bookmarks." 
            : "Resource removed from your bookmarks.",
        });
      }
    } catch (error) {
      console.error('Error toggling bookmark:', error);
      toast({
        title: "Error",
        description: "Failed to update bookmark status.",
        variant: "destructive",
      });
    }
  };

  const handleDownload = async () => {
    if (!resource?.download_url) return;

    try {
      // Track download
      await fetch(`/api/content/resources/${resource.id}/download/`, {
        method: 'POST',
        credentials: 'include',
      });

      // Open download URL
      window.open(resource.download_url, '_blank');
    } catch (error) {
      console.error('Error tracking download:', error);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: resource?.title,
          text: resource?.description,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Resource link copied to clipboard.",
      });
    }
  };

  const submitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resource || !rating) return;

    setSubmittingFeedback(true);
    try {
      const response = await fetch(`/api/content/resources/${resource.id}/feedback/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          resource: resource.id,
          rating: parseInt(rating),
          comment,
          is_anonymous: isAnonymous,
        }),
      });

      if (response.ok) {
        toast({
          title: "Feedback submitted",
          description: "Thank you for your feedback!",
        });
        setRating('');
        setComment('');
        setIsAnonymous(false);
        fetchFeedback(); // Refresh feedback list
      } else {
        throw new Error('Failed to submit feedback');
      }
    } catch (error) {
      console.error('Error submitting feedback:', error);
      toast({
        title: "Error",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmittingFeedback(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Resource not found</h1>
          <Button onClick={() => navigate('/education')}>
            Back to Education
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/education')}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Education
        </Button>

        {/* Resource header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">
                    {RESOURCE_TYPE_LABELS[resource.resource_type as keyof typeof RESOURCE_TYPE_LABELS]}
                  </Badge>
                  <Badge variant="outline">
                    {DIFFICULTY_LABELS[resource.difficulty_level as keyof typeof DIFFICULTY_LABELS]}
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className={`bg-${resource.category.color}-50 text-${resource.category.color}-700`}
                  >
                    {resource.category.name}
                  </Badge>
                  {resource.is_featured && (
                    <Badge variant="default" className="bg-yellow-100 text-yellow-800">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                </div>
                
                <CardTitle className="text-3xl mb-4">{resource.title}</CardTitle>
                <CardDescription className="text-lg">{resource.description}</CardDescription>
              </div>
            </div>

            {/* Resource metadata */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mt-6">
              {resource.author && (
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{resource.author}</span>
                </div>
              )}
              
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{new Date(resource.published_at).toLocaleDateString()}</span>
              </div>
              
              {resource.reading_time > 0 && (
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{resource.reading_time} min read</span>
                </div>
              )}
              
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{resource.view_count} views</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                <span>{resource.like_count} likes</span>
              </div>

              {resource.average_rating && (
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4" />
                  <span>{resource.average_rating}/5 ({resource.feedback_count} reviews)</span>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-2 mt-6">
              <Button 
                variant={resource.is_liked ? "default" : "outline"}
                onClick={handleLike}
                className="flex items-center gap-2"
              >
                <Heart className={`h-4 w-4 ${resource.is_liked ? 'fill-current' : ''}`} />
                {resource.is_liked ? 'Liked' : 'Like'}
              </Button>
              
              <Button 
                variant={resource.is_bookmarked ? "default" : "outline"}
                onClick={handleBookmark}
                className="flex items-center gap-2"
              >
                <Bookmark className={`h-4 w-4 ${resource.is_bookmarked ? 'fill-current' : ''}`} />
                {resource.is_bookmarked ? 'Bookmarked' : 'Bookmark'}
              </Button>
              
              <Button variant="outline" onClick={handleShare} className="flex items-center gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              
              {resource.download_url && (
                <Button variant="outline" onClick={handleDownload} className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              )}
              
              {resource.external_url && (
                <Button 
                  variant="outline" 
                  onClick={() => window.open(resource.external_url, '_blank')}
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  View External
                </Button>
              )}
              
              {resource.video_url && (
                <Button 
                  variant="outline" 
                  onClick={() => window.open(resource.video_url, '_blank')}
                  className="flex items-center gap-2"
                >
                  <Play className="h-4 w-4" />
                  Watch Video
                </Button>
              )}
            </div>
          </CardHeader>
        </Card>

        {/* Resource content */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Content
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: resource.content.replace(/\n/g, '<br>') }}
            />
            
            {/* Medical disclaimer */}
            {resource.medical_disclaimer && (
              <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-800 mb-1">Medical Disclaimer</h4>
                    <p className="text-sm text-yellow-700">{resource.medical_disclaimer}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tags and audience */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="space-y-4">
              {resource.target_audience.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Target Audience</h4>
                  <div className="flex flex-wrap gap-2">
                    {resource.target_audience.map((audience) => (
                      <Badge key={audience} variant="outline">
                        {AUDIENCE_LABELS[audience as keyof typeof AUDIENCE_LABELS]}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {resource.tags.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {resource.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="flex items-center gap-1">
                        <Tag className="h-3 w-3" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Feedback section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Feedback & Reviews</CardTitle>
            <CardDescription>
              Help others by sharing your thoughts on this resource.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Submit feedback form */}
            {user && (
              <form onSubmit={submitFeedback} className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rating
                  </label>
                  <Select value={rating} onValueChange={setRating}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 - Extremely Helpful</SelectItem>
                      <SelectItem value="4">4 - Very Helpful</SelectItem>
                      <SelectItem value="3">3 - Helpful</SelectItem>
                      <SelectItem value="2">2 - Somewhat Helpful</SelectItem>
                      <SelectItem value="1">1 - Not Helpful</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Comment (optional)
                  </label>
                  <Textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts about this resource..."
                    rows={3}
                  />
                </div>
                
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="anonymous"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded"
                  />
                  <label htmlFor="anonymous" className="text-sm text-gray-700">
                    Submit anonymously
                  </label>
                </div>
                
                <Button type="submit" disabled={!rating || submittingFeedback}>
                  {submittingFeedback ? 'Submitting...' : 'Submit Feedback'}
                </Button>
              </form>
            )}

            {!user && (
              <div className="text-center py-4 mb-6 bg-gray-50 rounded-lg">
                <p className="text-gray-600 mb-2">Please log in to leave feedback</p>
                <Button variant="outline" onClick={() => navigate('/auth')}>
                  Log In
                </Button>
              </div>
            )}

            <Separator className="my-6" />

            {/* Existing feedback */}
            <div className="space-y-4">
              {feedback.map((item) => (
                <div key={item.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{item.user_display_name}</span>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < item.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(item.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  {item.comment && (
                    <p className="text-gray-700">{item.comment}</p>
                  )}
                </div>
              ))}
              
              {feedback.length === 0 && (
                <p className="text-center text-gray-500 py-4">
                  No feedback yet. Be the first to share your thoughts!
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Related resources */}
        {resource.related_resources.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Related Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {resource.related_resources.map((related) => (
                  <div key={related.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <h4 className="font-medium mb-2">
                      <Link 
                        to={`/education/${related.slug}`}
                        className="hover:text-blue-600 transition-colors"
                      >
                        {related.title}
                      </Link>
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">{related.description}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {RESOURCE_TYPE_LABELS[related.resource_type as keyof typeof RESOURCE_TYPE_LABELS]}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {related.reading_time} min read
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
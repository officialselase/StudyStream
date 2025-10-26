import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Eye, MessageCircle, Calendar, MapPin, User, Star } from "lucide-react";
import { Story } from "@shared/schema";

interface StoryCardProps {
  story: Story;
  featured?: boolean;
}

const StoryCard = ({ story, featured = false }: StoryCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(story.likes_count);

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      const response = await fetch(`/api/stories/${story.id}/like/`, {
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
      patient: 'Patient',
      survivor: 'Survivor',
      caregiver: 'Caregiver',
      family: 'Family',
      healthcare: 'Healthcare Professional',
    };
    return labels[type as keyof typeof labels] || type;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getContentPreview = () => {
    if (story.excerpt) {
      return story.excerpt;
    }
    
    // Extract first 150 characters from content
    const content = story.content || '';
    if (content.length <= 150) {
      return content;
    }
    return content.substring(0, 150) + '...';
  };

  return (
    <Link to={`/stories/${story.id}`}>
      <Card className={`h-full hover:shadow-lg transition-all duration-200 cursor-pointer group ${
        featured ? 'ring-2 ring-accent-200 bg-gradient-to-br from-white to-accent-50' : 'hover:shadow-md'
      }`}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Badge className={getStoryTypeColor(story.story_type)}>
                {getStoryTypeLabel(story.story_type)}
              </Badge>
              {featured && (
                <Badge variant="secondary" className="bg-accent-100 text-accent-800">
                  <Star className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
              )}
            </div>
          </div>
          
          <CardTitle className="text-lg group-hover:text-primary-600 transition-colors line-clamp-2">
            {story.title}
          </CardTitle>
          
          <div className="flex items-center space-x-4 text-sm text-slate-500">
            <div className="flex items-center">
              {story.is_anonymous ? (
                <User className="w-4 h-4 mr-1" />
              ) : (
                <User className="w-4 h-4 mr-1" />
              )}
              <span>{story.is_anonymous ? 'Anonymous' : story.author_name}</span>
            </div>
            
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              <span>{formatDate(story.published_at || story.created_at)}</span>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <CardDescription className="text-slate-600 mb-4 line-clamp-3">
            {getContentPreview()}
          </CardDescription>
          
          {/* Story metadata */}
          <div className="space-y-2 mb-4">
            {story.cancer_type && (
              <div className="flex items-center text-sm text-slate-600">
                <span className="font-medium">Cancer Type:</span>
                <span className="ml-2">{story.cancer_type}</span>
              </div>
            )}
            
            {story.location && (
              <div className="flex items-center text-sm text-slate-600">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{story.location}</span>
              </div>
            )}
            
            {story.diagnosis_year && (
              <div className="flex items-center text-sm text-slate-600">
                <span className="font-medium">Diagnosed:</span>
                <span className="ml-2">{story.diagnosis_year}</span>
              </div>
            )}
          </div>
          
          {/* Tags */}
          {story.tags && story.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {story.tags.slice(0, 3).map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {story.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{story.tags.length - 3} more
                </Badge>
              )}
            </div>
          )}
          
          {/* Content warnings */}
          {story.content_warnings && story.content_warnings.length > 0 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-1">
                {story.content_warnings.map((warning, index) => (
                  <Badge key={index} variant="destructive" className="text-xs">
                    ⚠️ {warning}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          {/* Engagement stats */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex items-center space-x-4 text-sm text-slate-500">
              <div className="flex items-center">
                <Eye className="w-4 h-4 mr-1" />
                <span>{story.views_count}</span>
              </div>
              
              <div className="flex items-center">
                <MessageCircle className="w-4 h-4 mr-1" />
                <span>0</span> {/* Comments count - would need to be added to API */}
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`flex items-center space-x-1 ${
                isLiked ? 'text-red-600 hover:text-red-700' : 'text-slate-500 hover:text-red-600'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{likeCount}</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default StoryCard;
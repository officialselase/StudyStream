import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { X, Plus, AlertCircle, CheckCircle } from "lucide-react";
import { createStorySchema, CreateStory } from "@shared/schema";
import { useAuth } from "@/lib/auth";

interface StorySubmissionFormProps {
  onSubmitted: () => void;
}

const StorySubmissionForm = ({ onSubmitted }: StorySubmissionFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [newTag, setNewTag] = useState('');
  const [newWarning, setNewWarning] = useState('');
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    getValues,
    reset
  } = useForm<CreateStory>({
    resolver: zodResolver(createStorySchema),
    defaultValues: {
      author_name: user?.display_name || user?.username || '',
      is_anonymous: false,
      tags: [],
      content_warnings: [],
    }
  });

  const watchedTags = watch('tags') || [];
  const watchedWarnings = watch('content_warnings') || [];
  const watchedContent = watch('content') || '';

  const storyTypes = [
    { value: 'patient', label: 'Patient Story', description: 'Share your personal cancer journey' },
    { value: 'survivor', label: 'Survivor Story', description: 'Inspire others with your survival story' },
    { value: 'caregiver', label: 'Caregiver Story', description: 'Share your experience caring for a loved one' },
    { value: 'family', label: 'Family Story', description: 'Tell your story as a family member' },
    { value: 'healthcare', label: 'Healthcare Professional', description: 'Share your professional perspective' },
  ];

  const addTag = () => {
    if (newTag.trim() && watchedTags.length < 10 && !watchedTags.includes(newTag.trim())) {
      setValue('tags', [...watchedTags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setValue('tags', watchedTags.filter(tag => tag !== tagToRemove));
  };

  const addWarning = () => {
    if (newWarning.trim() && watchedWarnings.length < 5 && !watchedWarnings.includes(newWarning.trim())) {
      setValue('content_warnings', [...watchedWarnings, newWarning.trim()]);
      setNewWarning('');
    }
  };

  const removeWarning = (warningToRemove: string) => {
    setValue('content_warnings', watchedWarnings.filter(warning => warning !== warningToRemove));
  };

  const onSubmit = async (data: CreateStory) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/stories/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        reset();
        setTimeout(() => {
          onSubmitted();
        }, 2000);
      } else {
        const errorData = await response.json();
        setSubmitError(errorData.message || 'Failed to submit story. Please try again.');
      }
    } catch (error) {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">Story Submitted Successfully!</h3>
            <p className="text-slate-600 mb-4">
              Thank you for sharing your story. It will be reviewed by our team and published once approved.
            </p>
            <p className="text-sm text-slate-500">
              You'll be redirected back to the stories page shortly...
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Share Your Story</CardTitle>
        <CardDescription>
          Your story can inspire and help others on their cancer journey. All stories are reviewed before publication.
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {submitError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{submitError}</AlertDescription>
            </Alert>
          )}

          {/* Story Type */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Story Type *</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {storyTypes.map((type) => (
                <label key={type.value} className="cursor-pointer">
                  <input
                    type="radio"
                    value={type.value}
                    {...register('story_type')}
                    className="sr-only peer"
                  />
                  <div className="p-4 border border-slate-200 rounded-lg peer-checked:border-primary-500 peer-checked:bg-primary-50 hover:border-slate-300 transition-colors">
                    <div className="font-medium text-slate-800">{type.label}</div>
                    <div className="text-sm text-slate-600">{type.description}</div>
                  </div>
                </label>
              ))}
            </div>
            {errors.story_type && (
              <p className="text-sm text-red-600">{errors.story_type.message}</p>
            )}
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-base font-semibold">Story Title *</Label>
            <Input
              id="title"
              placeholder="Give your story a meaningful title"
              {...register('title')}
              className={errors.title ? 'border-red-500' : ''}
            />
            {errors.title && (
              <p className="text-sm text-red-600">{errors.title.message}</p>
            )}
          </div>

          {/* Author Name */}
          <div className="space-y-2">
            <Label htmlFor="author_name" className="text-base font-semibold">Author Name *</Label>
            <Input
              id="author_name"
              placeholder="Name to display publicly"
              {...register('author_name')}
              className={errors.author_name ? 'border-red-500' : ''}
            />
            <div className="flex items-center space-x-2">
              <Checkbox
                id="is_anonymous"
                {...register('is_anonymous')}
              />
              <Label htmlFor="is_anonymous" className="text-sm">
                Post anonymously (your name will not be shown)
              </Label>
            </div>
            {errors.author_name && (
              <p className="text-sm text-red-600">{errors.author_name.message}</p>
            )}
          </div>

          {/* Story Content */}
          <div className="space-y-2">
            <Label htmlFor="content" className="text-base font-semibold">Your Story *</Label>
            <Textarea
              id="content"
              placeholder="Share your story... (minimum 50 characters)"
              rows={12}
              {...register('content')}
              className={`resize-none ${errors.content ? 'border-red-500' : ''}`}
            />
            <div className="flex justify-between text-sm text-slate-500">
              <span>{watchedContent.length} characters</span>
              <span>Minimum 50 characters required</span>
            </div>
            {errors.content && (
              <p className="text-sm text-red-600">{errors.content.message}</p>
            )}
          </div>

          {/* Excerpt */}
          <div className="space-y-2">
            <Label htmlFor="excerpt" className="text-base font-semibold">Brief Summary (Optional)</Label>
            <Textarea
              id="excerpt"
              placeholder="A brief summary of your story for previews (max 500 characters)"
              rows={3}
              {...register('excerpt')}
              className="resize-none"
            />
            <p className="text-sm text-slate-500">
              This will be shown as a preview. If left empty, we'll use the first part of your story.
            </p>
          </div>

          {/* Cancer Type */}
          <div className="space-y-2">
            <Label htmlFor="cancer_type" className="text-base font-semibold">Cancer Type (Optional)</Label>
            <Input
              id="cancer_type"
              placeholder="e.g., Breast Cancer, Lung Cancer, etc."
              {...register('cancer_type')}
            />
          </div>

          {/* Location and Diagnosis Year */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location" className="text-base font-semibold">Location (Optional)</Label>
              <Input
                id="location"
                placeholder="City or region in Ghana"
                {...register('location')}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="diagnosis_year" className="text-base font-semibold">Diagnosis Year (Optional)</Label>
              <Input
                id="diagnosis_year"
                type="number"
                min="1900"
                max={new Date().getFullYear()}
                placeholder="e.g., 2020"
                {...register('diagnosis_year', { valueAsNumber: true })}
              />
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Tags (Optional)</Label>
            <div className="flex space-x-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add a tag"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                className="flex-1"
              />
              <Button type="button" onClick={addTag} variant="outline" size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {watchedTags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {watchedTags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="ml-1 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
            <p className="text-sm text-slate-500">
              Add up to 10 tags to help others find your story (e.g., hope, treatment, family support)
            </p>
          </div>

          {/* Content Warnings */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Content Warnings (Optional)</Label>
            <div className="flex space-x-2">
              <Input
                value={newWarning}
                onChange={(e) => setNewWarning(e.target.value)}
                placeholder="Add a content warning"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addWarning())}
                className="flex-1"
              />
              <Button type="button" onClick={addWarning} variant="outline" size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {watchedWarnings.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {watchedWarnings.map((warning, index) => (
                  <Badge key={index} variant="destructive" className="flex items-center space-x-1">
                    <span>⚠️ {warning}</span>
                    <button
                      type="button"
                      onClick={() => removeWarning(warning)}
                      className="ml-1 hover:text-red-200"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
            <p className="text-sm text-slate-500">
              Add warnings for sensitive content (e.g., death, medical procedures, depression)
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-slate-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => onSubmitted()}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary-600 hover:bg-primary-700"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Story'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default StorySubmissionForm;
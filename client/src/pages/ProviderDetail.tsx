import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, MapPin, Phone, Mail, Globe, Clock, Star, 
  Award, Users, Calendar, Shield, Languages, GraduationCap,
  Stethoscope, CreditCard, CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Specialty {
  id: number;
  name: string;
  description: string;
}

interface Region {
  id: number;
  name: string;
}

interface Availability {
  day_of_week: string;
  start_time: string;
  end_time: string;
}

interface Rating {
  id: number;
  rating: number;
  review: string;
  user_name: string;
  is_anonymous: boolean;
  created_at: string;
}

interface Provider {
  id: number;
  title: string;
  first_name: string;
  last_name: string;
  full_name: string;
  provider_type: string;
  specialties: Specialty[];
  phone: string;
  email: string;
  website: string;
  hospital_name: string;
  address: string;
  city: string;
  region: Region;
  years_experience: number;
  education: string;
  certifications: string;
  services_offered: string;
  languages_spoken: string;
  accepts_new_patients: boolean;
  accepts_insurance: boolean;
  insurance_accepted: string;
  consultation_fee_range: string;
  is_verified: boolean;
  verification_date: string;
  availability: Availability[];
  ratings: Rating[];
  average_rating: number | null;
  total_ratings: number;
}

const PROVIDER_TYPE_LABELS = {
  oncologist: 'Medical Oncologist',
  surgeon: 'Surgical Oncologist',
  radiologist: 'Radiation Oncologist',
  hematologist: 'Hematologist-Oncologist',
  gynecologist: 'Gynecologic Oncologist',
  pediatric: 'Pediatric Oncologist',
  palliative: 'Palliative Care Specialist',
  general: 'General Practitioner',
};

const DAY_LABELS = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export default function ProviderDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [provider, setProvider] = useState<Provider | null>(null);
  const [loading, setLoading] = useState(true);
  const [showRatingForm, setShowRatingForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newReview, setNewReview] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProvider();
    }
  }, [id]);

  const fetchProvider = async () => {
    try {
      const response = await fetch(`/api/providers/providers/${id}/`);
      if (response.ok) {
        const data = await response.json();
        setProvider(data);
      } else {
        navigate('/find-oncologist');
      }
    } catch (error) {
      console.error('Error fetching provider:', error);
      navigate('/find-oncologist');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRating = async () => {
    try {
      const response = await fetch(`/api/providers/providers/${id}/rate/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          provider: id,
          rating: newRating,
          review: newReview,
          is_anonymous: isAnonymous,
        }),
      });

      if (response.ok) {
        setShowRatingForm(false);
        setNewRating(5);
        setNewReview('');
        setIsAnonymous(false);
        fetchProvider(); // Refresh to show new rating
      }
    } catch (error) {
      console.error('Error submitting rating:', error);
    }
  };

  const renderStars = (rating: number | null, size: 'sm' | 'lg' = 'sm') => {
    if (!rating) return <span className="text-gray-400">No ratings</span>;
    
    const starSize = size === 'lg' ? 'h-6 w-6' : 'h-4 w-4';
    
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSize} ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
        <span className={`text-gray-600 ml-1 ${size === 'lg' ? 'text-lg' : 'text-sm'}`}>
          ({rating})
        </span>
      </div>
    );
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Provider Not Found</h1>
          <Button onClick={() => navigate('/find-oncologist')}>
            Back to Search
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/find-oncologist')}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Search
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Provider Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-3xl font-bold text-gray-900">
                        {provider.full_name}
                      </h1>
                      {provider.is_verified && (
                        <Badge className="bg-green-100 text-green-800">
                          <Award className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-xl text-blue-600 font-medium mb-2">
                      {PROVIDER_TYPE_LABELS[provider.provider_type as keyof typeof PROVIDER_TYPE_LABELS]}
                    </p>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="h-5 w-5" />
                      <span className="text-lg">{provider.hospital_name}</span>
                    </div>
                    <p className="text-gray-600 ml-7">{provider.address}</p>
                  </div>
                  <div className="text-right">
                    {renderStars(provider.average_rating, 'lg')}
                    <p className="text-gray-500 mt-1">
                      {provider.total_ratings} review{provider.total_ratings !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {provider.specialties.map((specialty) => (
                    <Badge key={specialty.id} variant="outline" className="text-sm">
                      {specialty.name}
                    </Badge>
                  ))}
                </div>

                {provider.accepts_new_patients && (
                  <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-lg">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">Currently accepting new patients</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Professional Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5" />
                  Professional Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Education</h4>
                  <p className="text-gray-700">{provider.education}</p>
                </div>
                <Separator />
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Certifications</h4>
                  <p className="text-gray-700">{provider.certifications}</p>
                </div>
                <Separator />
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Services Offered</h4>
                  <p className="text-gray-700">{provider.services_offered}</p>
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    Patient Reviews
                  </span>
                  <Button onClick={() => setShowRatingForm(true)}>
                    Write Review
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {showRatingForm && (
                  <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                    <h4 className="font-medium mb-3">Write a Review</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Rating</label>
                        <Select value={newRating.toString()} onValueChange={(value) => setNewRating(parseInt(value))}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[5, 4, 3, 2, 1].map((rating) => (
                              <SelectItem key={rating} value={rating.toString()}>
                                {rating} Star{rating !== 1 ? 's' : ''}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Review</label>
                        <Textarea
                          placeholder="Share your experience..."
                          value={newReview}
                          onChange={(e) => setNewReview(e.target.value)}
                          rows={4}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="anonymous"
                          checked={isAnonymous}
                          onChange={(e) => setIsAnonymous(e.target.checked)}
                        />
                        <label htmlFor="anonymous" className="text-sm">
                          Post anonymously
                        </label>
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={handleSubmitRating}>Submit Review</Button>
                        <Button variant="outline" onClick={() => setShowRatingForm(false)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {provider.ratings.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                      No reviews yet. Be the first to review this provider!
                    </p>
                  ) : (
                    provider.ratings.map((rating) => (
                      <div key={rating.id} className="border-b pb-4 last:border-b-0">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              {renderStars(rating.rating)}
                              <span className="text-sm text-gray-500">
                                by {rating.user_name}
                              </span>
                            </div>
                            <p className="text-sm text-gray-500">
                              {new Date(rating.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        {rating.review && (
                          <p className="text-gray-700">{rating.review}</p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <span>{provider.phone}</span>
                </div>
                {provider.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <span>{provider.email}</span>
                  </div>
                )}
                {provider.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-gray-400" />
                    <a href={provider.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      Website
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Facts */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Facts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <span>{provider.years_experience} years experience</span>
                </div>
                <div className="flex items-center gap-3">
                  <Languages className="h-5 w-5 text-gray-400" />
                  <span>{provider.languages_spoken}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-gray-400" />
                  <span>
                    {provider.accepts_new_patients ? 'Accepting new patients' : 'Not accepting new patients'}
                  </span>
                </div>
                {provider.accepts_insurance && (
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-gray-400" />
                    <span>Accepts insurance</span>
                  </div>
                )}
                {provider.consultation_fee_range && (
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-gray-400" />
                    <span>Fees: {provider.consultation_fee_range}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Availability */}
            {provider.availability.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Availability
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {provider.availability.map((slot, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="font-medium">
                          {DAY_LABELS[slot.day_of_week as keyof typeof DAY_LABELS]}
                        </span>
                        <span className="text-gray-600">
                          {formatTime(slot.start_time)} - {formatTime(slot.end_time)}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Insurance */}
            {provider.insurance_accepted && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Insurance Accepted
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700">{provider.insurance_accepted}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
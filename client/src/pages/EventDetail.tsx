import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, MapPin, Clock, Users, Share2, 
  ExternalLink, Phone, Mail, Globe,
  CheckCircle, XCircle, AlertCircle, ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

interface Event {
  id: number;
  title: string;
  slug: string;
  description: string;
  detailed_description: string;
  event_type: string;
  category: {
    id: number;
    name: string;
    color: string;
    icon: string;
  };
  start_datetime: string;
  end_datetime: string;
  timezone: string;
  all_day: boolean;
  is_recurring: boolean;
  recurrence_type: string;
  is_virtual: boolean;
  location_name?: string;
  location_address?: string;
  location_city?: string;
  location_region?: string;
  virtual_meeting_url?: string;
  virtual_meeting_id?: string;
  virtual_meeting_password?: string;
  access_level: string;
  registration_required: boolean;
  registration_deadline?: string;
  max_attendees?: number;
  min_attendees?: number;
  spots_remaining?: number;
  is_free: boolean;
  cost: number;
  early_bird_cost?: number;
  early_bird_deadline?: string;
  current_cost_display: string;
  organizer_name: string;
  organizer_organization?: string;
  organizer_email?: string;
  organizer_phone?: string;
  speakers: any[];
  agenda?: string;
  requirements?: string;
  target_audience: string[];
  tags: string[];
  featured_image_url?: string;
  gallery_images: string[];
  website_url?: string;
  facebook_event_url?: string;
  registration_url?: string;
  status: string;
  status_display: string;
  is_featured: boolean;
  is_cancelled: boolean;
  cancellation_reason?: string;
  registration_count: number;
  attendance_count: number;
  view_count: number;
  is_registered: boolean;
  is_wishlisted: boolean;
  user_registration?: any;
  duration_display: string;
  location_display: string;
  is_upcoming: boolean;
  is_live: boolean;
  is_past: boolean;
  can_register: boolean;
  related_events: any[];
  recent_registrations: any[];
  published_at: string;
  created_at: string;
  updated_at: string;
}

const EventDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchEvent();
    }
  }, [slug]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/events/${slug}/`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Event not found');
        }
        throw new Error('Failed to fetch event');
      }
      
      const data = await response.json();
      setEvent(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!event) return;
    
    try {
      setRegistering(true);
      const response = await fetch(`/api/events/${event.slug}/register/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          event: event.id,
          total_attendees: 1
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Registration failed');
      }

      toast({
        title: "Registration Successful!",
        description: "You have been registered for this event.",
      });

      // Refresh event data
      fetchEvent();
    } catch (err) {
      toast({
        title: "Registration Failed",
        description: err instanceof Error ? err.message : 'An error occurred',
        variant: "destructive",
      });
    } finally {
      setRegistering(false);
    }
  };

  const handleCancelRegistration = async () => {
    if (!event) return;
    
    try {
      const response = await fetch(`/api/events/${event.slug}/cancel-registration/`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Cancellation failed');
      }

      toast({
        title: "Registration Cancelled",
        description: "Your registration has been cancelled.",
      });

      // Refresh event data
      fetchEvent();
    } catch (err) {
      toast({
        title: "Cancellation Failed",
        description: err instanceof Error ? err.message : 'An error occurred',
        variant: "destructive",
      });
    }
  };

  const formatEventDate = (startDate: string, endDate: string, allDay: boolean) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    const dateOptions: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    
    const timeOptions: Intl.DateTimeFormatOptions = {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    };

    if (allDay) {
      return start.toLocaleDateString('en-US', dateOptions);
    }

    const isSameDay = start.toDateString() === end.toDateString();
    
    if (isSameDay) {
      return `${start.toLocaleDateString('en-US', dateOptions)} • ${start.toLocaleTimeString('en-US', timeOptions)} - ${end.toLocaleTimeString('en-US', timeOptions)}`;
    } else {
      return `${start.toLocaleDateString('en-US', dateOptions)} ${start.toLocaleTimeString('en-US', timeOptions)} - ${end.toLocaleDateString('en-US', dateOptions)} ${end.toLocaleTimeString('en-US', timeOptions)}`;
    }
  };

  const getEventTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      workshop: 'bg-blue-100 text-blue-800',
      seminar: 'bg-green-100 text-green-800',
      support_group: 'bg-purple-100 text-purple-800',
      webinar: 'bg-indigo-100 text-indigo-800',
      conference: 'bg-red-100 text-red-800',
      fundraiser: 'bg-pink-100 text-pink-800',
      awareness: 'bg-yellow-100 text-yellow-800',
      screening: 'bg-teal-100 text-teal-800',
      social: 'bg-orange-100 text-orange-800',
      educational: 'bg-cyan-100 text-cyan-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-slate-200 rounded w-1/4"></div>
            <div className="h-64 bg-slate-200 rounded"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-32 bg-slate-200 rounded"></div>
                <div className="h-48 bg-slate-200 rounded"></div>
              </div>
              <div className="space-y-6">
                <div className="h-48 bg-slate-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Event Not Found</h1>
            <p className="text-slate-600 mb-6">{error || 'The event you are looking for does not exist.'}</p>
            <Button onClick={() => navigate('/events')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Events
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => navigate('/events')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Events
        </Button>

        {/* Event Header */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
          {event.featured_image_url && (
            <div className="h-64 bg-cover bg-center" style={{ backgroundImage: `url(${event.featured_image_url})` }}>
              <div className="h-full bg-black bg-opacity-40 flex items-end">
                <div className="p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getEventTypeColor(event.event_type)}>
                      {event.event_type.replace('_', ' ')}
                    </Badge>
                    {event.is_featured && (
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
                  <p className="text-lg opacity-90">{event.description}</p>
                </div>
              </div>
            </div>
          )}
          
          {!event.featured_image_url && (
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Badge className={getEventTypeColor(event.event_type)}>
                  {event.event_type.replace('_', ' ')}
                </Badge>
                {event.is_featured && (
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    Featured
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{event.title}</h1>
              <p className="text-lg text-slate-600">{event.description}</p>
            </div>
          )}
        </div>

        {/* Event Status Alert */}
        {event.is_cancelled && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <XCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              <strong>Event Cancelled:</strong> {event.cancellation_reason || 'This event has been cancelled.'}
            </AlertDescription>
          </Alert>
        )}

        {event.is_live && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              <strong>Event is Live Now!</strong> Join the event using the meeting details below.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Event Details */}
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-5 h-5 mr-3 flex-shrink-0" />
                  <div>
                    <div className="font-medium">{formatEventDate(event.start_datetime, event.end_datetime, event.all_day)}</div>
                    <div className="text-sm">Duration: {event.duration_display}</div>
                  </div>
                </div>

                <div className="flex items-center text-slate-600">
                  <MapPin className="w-5 h-5 mr-3 flex-shrink-0" />
                  <div>
                    <div className="font-medium">{event.location_display}</div>
                    {event.location_address && (
                      <div className="text-sm">{event.location_address}</div>
                    )}
                  </div>
                </div>

                {event.registration_required && (
                  <div className="flex items-center text-slate-600">
                    <Users className="w-5 h-5 mr-3 flex-shrink-0" />
                    <div>
                      <div className="font-medium">{event.registration_count} people registered</div>
                      {event.spots_remaining !== null && (
                        <div className="text-sm">{event.spots_remaining} spots remaining</div>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-center text-slate-600">
                  <Clock className="w-5 h-5 mr-3 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Cost: {event.current_cost_display}</div>
                    {event.early_bird_cost && event.early_bird_deadline && (
                      <div className="text-sm">Early bird pricing available until {new Date(event.early_bird_deadline).toLocaleDateString()}</div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            {event.detailed_description && (
              <Card>
                <CardHeader>
                  <CardTitle>About This Event</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose max-w-none">
                    <p className="whitespace-pre-wrap">{event.detailed_description}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Agenda */}
            {event.agenda && (
              <Card>
                <CardHeader>
                  <CardTitle>Agenda</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose max-w-none">
                    <p className="whitespace-pre-wrap">{event.agenda}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Speakers */}
            {event.speakers && event.speakers.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Speakers & Facilitators</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {event.speakers.map((speaker, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        {speaker.image && (
                          <img 
                            src={speaker.image} 
                            alt={speaker.name}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                        )}
                        <div>
                          <h4 className="font-semibold">{speaker.name}</h4>
                          {speaker.title && <p className="text-sm text-slate-600">{speaker.title}</p>}
                          {speaker.bio && <p className="text-sm mt-1">{speaker.bio}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Requirements */}
            {event.requirements && (
              <Card>
                <CardHeader>
                  <CardTitle>What to Bring</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap">{event.requirements}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Registration Card */}
            <Card>
              <CardHeader>
                <CardTitle>Registration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-2">
                    {event.current_cost_display}
                  </div>
                  <Badge variant="outline" className={
                    event.is_live ? 'border-red-500 text-red-600' :
                    event.is_upcoming ? 'border-green-500 text-green-600' :
                    'border-gray-500 text-gray-600'
                  }>
                    {event.status_display}
                  </Badge>
                </div>

                {event.can_register && !event.is_registered && (
                  <Button 
                    onClick={handleRegister} 
                    disabled={registering}
                    className="w-full"
                  >
                    {registering ? 'Registering...' : 'Register Now'}
                  </Button>
                )}

                {event.is_registered && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-center text-green-600 mb-2">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      <span className="font-medium">You're Registered!</span>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={handleCancelRegistration}
                      className="w-full"
                    >
                      Cancel Registration
                    </Button>
                  </div>
                )}

                {!event.can_register && event.registration_required && (
                  <div className="text-center text-slate-600">
                    <AlertCircle className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">Registration is not available</p>
                  </div>
                )}

                {event.registration_deadline && (
                  <p className="text-sm text-slate-600 text-center">
                    Registration deadline: {new Date(event.registration_deadline).toLocaleDateString()}
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Meeting Details */}
            {event.is_virtual && event.virtual_meeting_url && (
              <Card>
                <CardHeader>
                  <CardTitle>Virtual Meeting Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button asChild className="w-full">
                    <a href={event.virtual_meeting_url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Join Meeting
                    </a>
                  </Button>
                  
                  {event.virtual_meeting_id && (
                    <div className="text-sm">
                      <span className="font-medium">Meeting ID:</span> {event.virtual_meeting_id}
                    </div>
                  )}
                  
                  {event.virtual_meeting_password && (
                    <div className="text-sm">
                      <span className="font-medium">Password:</span> {event.virtual_meeting_password}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Organizer Info */}
            <Card>
              <CardHeader>
                <CardTitle>Organizer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="font-medium">{event.organizer_name}</div>
                  {event.organizer_organization && (
                    <div className="text-sm text-slate-600">{event.organizer_organization}</div>
                  )}
                </div>

                <div className="space-y-2">
                  {event.organizer_email && (
                    <div className="flex items-center text-sm text-slate-600">
                      <Mail className="w-4 h-4 mr-2" />
                      <a href={`mailto:${event.organizer_email}`} className="hover:text-blue-600">
                        {event.organizer_email}
                      </a>
                    </div>
                  )}
                  
                  {event.organizer_phone && (
                    <div className="flex items-center text-sm text-slate-600">
                      <Phone className="w-4 h-4 mr-2" />
                      <a href={`tel:${event.organizer_phone}`} className="hover:text-blue-600">
                        {event.organizer_phone}
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex space-x-2">
                  {event.website_url && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={event.website_url} target="_blank" rel="noopener noreferrer">
                        <Globe className="w-4 h-4" />
                      </a>
                    </Button>
                  )}
                  
                  {event.facebook_event_url && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={event.facebook_event_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  )}
                  
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            {event.tags && event.tags.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {event.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Related Events */}
        {event.related_events && event.related_events.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Related Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {event.related_events.map((relatedEvent) => (
                <Card key={relatedEvent.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">
                      <Link 
                        to={`/events/${relatedEvent.slug}`}
                        className="hover:text-blue-600 transition-colors"
                      >
                        {relatedEvent.title}
                      </Link>
                    </CardTitle>
                    <p className="text-sm text-slate-600 line-clamp-2">{relatedEvent.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-slate-600">
                      <div className="flex items-center mb-1">
                        <Calendar className="w-4 h-4 mr-2" />
                        {new Date(relatedEvent.start_datetime).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {relatedEvent.location_display}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDetail;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users, Filter, Search, Grid, List, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Event {
  id: number;
  title: string;
  slug: string;
  description: string;
  event_type: string;
  category_name: string;
  category_color: string;
  start_datetime: string;
  end_datetime: string;
  timezone: string;
  all_day: boolean;
  is_virtual: boolean;
  location_name?: string;
  location_city?: string;
  location_region?: string;
  virtual_meeting_url?: string;
  access_level: string;
  registration_required: boolean;
  registration_deadline?: string;
  max_attendees?: number;
  spots_remaining?: number;
  is_free: boolean;
  current_cost_display: string;
  organizer_name: string;
  organizer_organization?: string;
  featured_image_url?: string;
  status: string;
  status_display: string;
  is_featured: boolean;
  registration_count: number;
  view_count: number;
  is_registered: boolean;
  is_wishlisted: boolean;
  duration_display: string;
  location_display: string;
  is_upcoming: boolean;
  is_live: boolean;
  is_past: boolean;
  can_register: boolean;
  created_at: string;
}

interface EventCategory {
  id: number;
  name: string;
  description: string;
  slug: string;
  color: string;
  icon: string;
  is_active: boolean;
  sort_order: number;
  event_count: number;
}

const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [categories, setCategories] = useState<EventCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [timeFilter, setTimeFilter] = useState<string>('upcoming');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [costFilter, setCostFilter] = useState<string>('all');
  const [accessFilter, setAccessFilter] = useState<string>('all');

  useEffect(() => {
    fetchEvents();
    fetchCategories();
  }, [searchTerm, selectedCategory, selectedType, timeFilter, locationFilter, costFilter, accessFilter]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (searchTerm) params.append('search', searchTerm);
      if (selectedCategory && selectedCategory !== 'all') params.append('category', selectedCategory);
      if (selectedType && selectedType !== 'all') params.append('type', selectedType);
      if (timeFilter && timeFilter !== 'all') params.append('time', timeFilter);
      if (locationFilter && locationFilter !== 'all') params.append('location', locationFilter);
      if (costFilter && costFilter !== 'all') params.append('cost', costFilter);
      if (accessFilter && accessFilter !== 'all') params.append('access', accessFilter);

      const response = await fetch(`/api/events/?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch events');
      
      const data = await response.json();
      setEvents(data.results || data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/events/categories/');
      if (!response.ok) throw new Error('Failed to fetch categories');
      
      const data = await response.json();
      setCategories(data.results || data);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const formatEventDate = (startDate: string, endDate: string, allDay: boolean) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    const dateOptions: Intl.DateTimeFormatOptions = {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: start.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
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

  const EventCard: React.FC<{ event: Event }> = ({ event }) => (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between mb-2">
          <Badge className={getEventTypeColor(event.event_type)}>
            {event.event_type.replace('_', ' ')}
          </Badge>
          {event.is_featured && (
            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
              Featured
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg leading-tight">
          <Link 
            to={`/events/${event.slug}`}
            className="hover:text-blue-600 transition-colors"
          >
            {event.title}
          </Link>
        </CardTitle>
        <p className="text-sm text-slate-600 line-clamp-2">{event.description}</p>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Date and Time */}
          <div className="flex items-center text-sm text-slate-600">
            <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{formatEventDate(event.start_datetime, event.end_datetime, event.all_day)}</span>
          </div>

          {/* Location */}
          <div className="flex items-center text-sm text-slate-600">
            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{event.location_display}</span>
          </div>

          {/* Duration */}
          <div className="flex items-center text-sm text-slate-600">
            <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{event.duration_display}</span>
          </div>

          {/* Registration Info */}
          {event.registration_required && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center text-slate-600">
                <Users className="w-4 h-4 mr-2" />
                <span>{event.registration_count} registered</span>
                {event.spots_remaining !== null && (
                  <span className="ml-1">• {event.spots_remaining} spots left</span>
                )}
              </div>
              <span className="font-medium text-green-600">{event.current_cost_display}</span>
            </div>
          )}

          {/* Organizer */}
          <div className="text-sm text-slate-500">
            by {event.organizer_name}
            {event.organizer_organization && ` • ${event.organizer_organization}`}
          </div>

          {/* Status and Actions */}
          <div className="flex items-center justify-between pt-2 border-t">
            <Badge variant="outline" className={
              event.is_live ? 'border-red-500 text-red-600' :
              event.is_upcoming ? 'border-green-500 text-green-600' :
              'border-gray-500 text-gray-600'
            }>
              {event.status_display}
            </Badge>
            
            {event.can_register && (
              <Button size="sm" asChild>
                <Link to={`/events/${event.slug}`}>
                  {event.is_registered ? 'View Registration' : 'Register'}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const EventListItem: React.FC<{ event: Event }> = ({ event }) => (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={getEventTypeColor(event.event_type)}>
                {event.event_type.replace('_', ' ')}
              </Badge>
              {event.is_featured && (
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                  Featured
                </Badge>
              )}
              <Badge variant="outline" className={
                event.is_live ? 'border-red-500 text-red-600' :
                event.is_upcoming ? 'border-green-500 text-green-600' :
                'border-gray-500 text-gray-600'
              }>
                {event.status_display}
              </Badge>
            </div>
            
            <h3 className="text-lg font-semibold mb-1">
              <Link 
                to={`/events/${event.slug}`}
                className="hover:text-blue-600 transition-colors"
              >
                {event.title}
              </Link>
            </h3>
            
            <p className="text-slate-600 mb-3 line-clamp-2">{event.description}</p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                {formatEventDate(event.start_datetime, event.end_datetime, event.all_day)}
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {event.location_display}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {event.duration_display}
              </div>
              {event.registration_required && (
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {event.registration_count} registered
                </div>
              )}
            </div>
            
            <div className="mt-2 text-sm text-slate-500">
              by {event.organizer_name}
              {event.organizer_organization && ` • ${event.organizer_organization}`}
            </div>
          </div>
          
          <div className="ml-4 flex flex-col items-end gap-2">
            <span className="font-medium text-green-600">{event.current_cost_display}</span>
            {event.can_register && (
              <Button size="sm" asChild>
                <Link to={`/events/${event.slug}`}>
                  {event.is_registered ? 'View Registration' : 'Register'}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-slate-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-6 space-y-4">
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                  <div className="h-20 bg-slate-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Upcoming Events</h1>
          <p className="text-lg text-slate-600">
            Join our community events, workshops, and support groups
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <Input
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.slug} value={category.slug}>
                    {category.name} ({category.event_count})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={timeFilter} onValueChange={setTimeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Time Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="this_week">This Week</SelectItem>
                <SelectItem value="this_month">This Month</SelectItem>
                <SelectItem value="past">Past Events</SelectItem>
              </SelectContent>
            </Select>

            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Location Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="virtual">Virtual</SelectItem>
                <SelectItem value="in_person">In Person</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Select value={costFilter} onValueChange={setCostFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Cost" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                </SelectContent>
              </Select>

              <Select value={accessFilter} onValueChange={setAccessFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Access Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Access</SelectItem>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="registered">Registered Users</SelectItem>
                  <SelectItem value="members">Members Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Results */}
        {error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-600">{error}</p>
            <Button onClick={fetchEvents} className="mt-4">
              Try Again
            </Button>
          </div>
        ) : events.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No events found</h3>
            <p className="text-slate-600 mb-4">
              Try adjusting your filters or check back later for new events.
            </p>
            <Button onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedType('all');
              setTimeFilter('upcoming');
              setLocationFilter('all');
              setCostFilter('all');
              setAccessFilter('all');
            }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-slate-600">
                {events.length} event{events.length !== 1 ? 's' : ''} found
              </p>
            </div>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {events.map((event) => (
                  <EventListItem key={event.id} event={event} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Events;
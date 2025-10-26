import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Users, 
  Video, 
  Filter, 
  Search, 
  Star,
  MapPin,
  Tag,
  ChevronRight,
  Play,
  UserCheck,
  Heart,
  BookOpen,
  Headphones
} from 'lucide-react';

interface VirtualProgram {
  id: number;
  title: string;
  slug: string;
  description: string;
  program_type: string;
  category_name: string;
  series_title?: string;
  start_datetime: string;
  end_datetime: string;
  timezone: string;
  duration_minutes: number;
  access_level: string;
  max_participants?: number;
  host_name: string;
  host_title: string;
  featured_image_url?: string;
  thumbnail_url?: string;
  is_featured: boolean;
  is_free: boolean;
  registration_count: number;
  view_count: number;
  is_registered: boolean;
  status_display: string;
  time_until_event?: string;
  spots_remaining?: number;
  can_register: boolean;
}

interface ProgramSeries {
  id: number;
  title: string;
  slug: string;
  description: string;
  category_name: string;
  host_name: string;
  host_organization?: string;
  series_image_url?: string;
  start_date: string;
  end_date?: string;
  is_featured: boolean;
  program_count: number;
  follower_count: number;
  is_following: boolean;
}

interface ProgramStats {
  total_programs: number;
  upcoming_programs: number;
  live_programs: number;
  total_registrations: number;
  total_series: number;
  featured_programs: number;
  popular_programs: VirtualProgram[];
  type_breakdown: Array<{ program_type: string; count: number }>;
}

const VirtualPrograms: React.FC = () => {
  const [programs, setPrograms] = useState<VirtualProgram[]>([]);
  const [series, setSeries] = useState<ProgramSeries[]>([]);
  const [stats, setStats] = useState<ProgramStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTime, setSelectedTime] = useState('upcoming');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchData();
  }, [selectedType, selectedCategory, selectedTime, searchTerm]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Build query parameters
      const params = new URLSearchParams();
      if (selectedType) params.append('type', selectedType);
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedTime) params.append('time', selectedTime);
      if (searchTerm) params.append('search', searchTerm);
      params.append('ordering', 'start_datetime');

      const [programsRes, seriesRes, statsRes] = await Promise.all([
        fetch(`/api/virtual-programs/?${params}`),
        fetch('/api/program-series/'),
        fetch('/api/virtual-programs/stats/')
      ]);

      if (!programsRes.ok || !seriesRes.ok || !statsRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const [programsData, seriesData, statsData] = await Promise.all([
        programsRes.json(),
        seriesRes.json(),
        statsRes.json()
      ]);

      setPrograms(programsData.results || programsData);
      setSeries(seriesData.results || seriesData);
      setStats(statsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateTimeStr: string) => {
    const date = new Date(dateTimeStr);
    return {
      date: date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      }),
      time: date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      })
    };
  };

  const getProgramTypeIcon = (type: string) => {
    switch (type) {
      case 'webinar': return <Video className="w-4 h-4" />;
      case 'support_group': return <Users className="w-4 h-4" />;
      case 'workshop': return <BookOpen className="w-4 h-4" />;
      case 'meditation': return <Heart className="w-4 h-4" />;
      case 'seminar': return <Headphones className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  const getProgramTypeColor = (type: string) => {
    switch (type) {
      case 'webinar': return 'bg-blue-100 text-blue-800';
      case 'support_group': return 'bg-green-100 text-green-800';
      case 'workshop': return 'bg-purple-100 text-purple-800';
      case 'meditation': return 'bg-pink-100 text-pink-800';
      case 'seminar': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live Now': return 'bg-red-100 text-red-800 border-red-200';
      case 'Upcoming': return 'bg-green-100 text-green-800 border-green-200';
      case 'Completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading virtual programs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error loading programs: {error}</p>
          <button 
            onClick={fetchData}
            className="bg-accent-600 text-white px-4 py-2 rounded-lg hover:bg-accent-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-accent-600 to-accent-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Virtual Programs</h1>
            <p className="text-xl text-accent-100 mb-8 max-w-3xl mx-auto">
              Join our online events, webinars, and support groups from the comfort of your home. 
              Connect with others, learn from experts, and access support when you need it most.
            </p>
            
            {/* Quick Stats */}
            {stats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">{stats.upcoming_programs}</div>
                  <div className="text-sm text-accent-100">Upcoming Programs</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">{stats.live_programs}</div>
                  <div className="text-sm text-accent-100">Live Now</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">{stats.total_series}</div>
                  <div className="text-sm text-accent-100">Program Series</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">{stats.total_registrations}</div>
                  <div className="text-sm text-accent-100">Total Registrations</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search programs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
              />
            </div>
            
            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Program Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-accent-500"
                >
                  <option value="">All Types</option>
                  <option value="webinar">Webinars</option>
                  <option value="support_group">Support Groups</option>
                  <option value="workshop">Workshops</option>
                  <option value="meditation">Meditation</option>
                  <option value="seminar">Seminars</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-accent-500"
                >
                  <option value="">All Categories</option>
                  <option value="support-groups">Support Groups</option>
                  <option value="educational-programs">Educational Programs</option>
                  <option value="wellness-mental-health">Wellness & Mental Health</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-accent-500"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="live">Live Now</option>
                  <option value="today">Today</option>
                  <option value="this_week">This Week</option>
                  <option value="this_month">This Month</option>
                  <option value="past">Past Programs</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Featured Programs */}
        {programs.some(p => p.is_featured) && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Programs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.filter(p => p.is_featured).slice(0, 3).map((program) => (
                <div key={program.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  {program.thumbnail_url && (
                    <img 
                      src={program.thumbnail_url} 
                      alt={program.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getProgramTypeColor(program.program_type)}`}>
                        {getProgramTypeIcon(program.program_type)}
                        {program.program_type.replace('_', ' ')}
                      </span>
                      
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(program.status_display)}`}>
                        {program.status_display}
                      </span>
                      
                      {program.is_featured && (
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      )}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{program.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{program.description}</p>
                    
                    <div className="space-y-2 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDateTime(program.start_datetime).date}</span>
                        <Clock className="w-4 h-4 ml-2" />
                        <span>{formatDateTime(program.start_datetime).time}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{program.host_name}</span>
                        {program.host_title && (
                          <span className="text-gray-400">• {program.host_title}</span>
                        )}
                      </div>
                      
                      {program.max_participants && (
                        <div className="flex items-center gap-2">
                          <UserCheck className="w-4 h-4" />
                          <span>{program.registration_count}/{program.max_participants} registered</span>
                          {program.spots_remaining && program.spots_remaining <= 5 && (
                            <span className="text-orange-600 font-medium">
                              Only {program.spots_remaining} spots left!
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Link
                        to={`/virtual-programs/${program.slug}`}
                        className="text-accent-600 hover:text-accent-700 font-medium text-sm flex items-center gap-1"
                      >
                        Learn More
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                      
                      {program.can_register && (
                        <button className="bg-accent-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-accent-700 transition-colors">
                          {program.is_registered ? 'Registered' : 'Register'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Program Series */}
        {series.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Program Series</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {series.slice(0, 4).map((seriesItem) => (
                <div key={seriesItem.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{seriesItem.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{seriesItem.description}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {seriesItem.program_count} programs
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {seriesItem.follower_count} followers
                        </span>
                      </div>
                    </div>
                    
                    {seriesItem.is_featured && (
                      <Star className="w-5 h-5 text-yellow-500 fill-current flex-shrink-0" />
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      <span className="font-medium">{seriesItem.host_name}</span>
                      {seriesItem.host_organization && (
                        <span> • {seriesItem.host_organization}</span>
                      )}
                    </div>
                    
                    <Link
                      to={`/program-series/${seriesItem.slug}`}
                      className="text-accent-600 hover:text-accent-700 font-medium text-sm flex items-center gap-1"
                    >
                      View Series
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Programs */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedTime === 'live' ? 'Live Programs' : 
               selectedTime === 'upcoming' ? 'Upcoming Programs' :
               selectedTime === 'past' ? 'Past Programs' : 'All Programs'}
            </h2>
            
            {programs.length > 0 && (
              <span className="text-gray-500 text-sm">
                {programs.length} program{programs.length !== 1 ? 's' : ''} found
              </span>
            )}
          </div>

          {programs.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No programs found</h3>
              <p className="text-gray-500">
                {searchTerm || selectedType || selectedCategory 
                  ? 'Try adjusting your search or filters to find more programs.'
                  : 'Check back soon for new programs and events.'}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {programs.map((program) => (
                <div key={program.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Program Image */}
                    {program.thumbnail_url && (
                      <div className="lg:w-48 flex-shrink-0">
                        <img 
                          src={program.thumbnail_url} 
                          alt={program.title}
                          className="w-full h-32 lg:h-full object-cover rounded-lg"
                        />
                      </div>
                    )}
                    
                    {/* Program Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getProgramTypeColor(program.program_type)}`}>
                          {getProgramTypeIcon(program.program_type)}
                          {program.program_type.replace('_', ' ')}
                        </span>
                        
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(program.status_display)}`}>
                          {program.status_display}
                        </span>
                        
                        {program.time_until_event && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                            {program.time_until_event}
                          </span>
                        )}
                        
                        {program.is_featured && (
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        )}
                        
                        {program.is_free && (
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                            Free
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{program.title}</h3>
                      
                      {program.series_title && (
                        <p className="text-sm text-accent-600 mb-2">
                          Part of: {program.series_title}
                        </p>
                      )}
                      
                      <p className="text-gray-600 mb-4">{program.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDateTime(program.start_datetime).date}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{formatDateTime(program.start_datetime).time}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{program.host_name}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4" />
                          <span>{program.category_name}</span>
                        </div>
                      </div>
                      
                      {program.max_participants && (
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                          <UserCheck className="w-4 h-4" />
                          <span>{program.registration_count}/{program.max_participants} registered</span>
                          {program.spots_remaining && program.spots_remaining <= 10 && (
                            <span className="text-orange-600 font-medium ml-2">
                              {program.spots_remaining <= 5 ? 'Almost full!' : `${program.spots_remaining} spots left`}
                            </span>
                          )}
                        </div>
                      )}
                      
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                          to={`/virtual-programs/${program.slug}`}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          Learn More
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                        
                        {program.can_register && (
                          <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors">
                            {program.is_registered ? (
                              <>
                                <UserCheck className="w-4 h-4" />
                                Registered
                              </>
                            ) : (
                              'Register Now'
                            )}
                          </button>
                        )}
                        
                        {program.status_display === 'Live Now' && (
                          <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                            <Play className="w-4 h-4" />
                            Join Live
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VirtualPrograms;
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { createAuthHeaders } from '@/lib/csrf';
import { 
  Calendar, 
  Clock, 
  Users, 
  ChevronLeft,
  Star,
  Heart,
  Bell,
  BellOff,
  Building,
  User
} from 'lucide-react';

interface ProgramSeriesDetail {
  id: number;
  title: string;
  slug: string;
  description: string;
  category: {
    id: number;
    name: string;
    slug: string;
    icon: string;
    color: string;
  };
  host_name: string;
  host_organization?: string;
  series_image_url?: string;
  start_date: string;
  end_date?: string;
  is_featured: boolean;
  program_count: number;
  follower_count: number;
  is_following: boolean;
  upcoming_programs: Array<{
    id: number;
    title: string;
    slug: string;
    description: string;
    program_type: string;
    start_datetime: string;
    end_datetime: string;
    duration_minutes: number;
    registration_count: number;
    max_participants?: number;
    is_featured: boolean;
    can_register: boolean;
    status_display: string;
  }>;
}

const ProgramSeriesDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [series, setSeries] = useState<ProgramSeriesDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchSeries();
    }
  }, [slug]);

  const fetchSeries = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/program-series/${slug}/`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Program series not found');
        }
        throw new Error('Failed to load program series');
      }

      const data = await response.json();
      setSeries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleFollowToggle = async () => {
    if (!series) return;

    try {
      setFollowing(true);
      const response = await fetch(`/api/program-series/${series.id}/follow/`, {
        method: 'POST',
        headers: createAuthHeaders(),
        credentials: 'include',
      });

      if (response.ok) {
        // Refresh series data to get updated following status
        await fetchSeries();
      } else {
        throw new Error('Failed to update following status');
      }
    } catch (err) {
      console.error('Follow toggle error:', err);
    } finally {
      setFollowing(false);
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
          <p className="mt-4 text-gray-600">Loading program series...</p>
        </div>
      </div>
    );
  }

  if (error || !series) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Program series not found'}</p>
          <button 
            onClick={() => navigate('/virtual-programs')}
            className="bg-accent-600 text-white px-4 py-2 rounded-lg hover:bg-accent-700"
          >
            Back to Programs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/virtual-programs')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Virtual Programs
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Series Header */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              {series.series_image_url && (
                <img 
                  src={series.series_image_url} 
                  alt={series.title}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
              )}

              <div className="flex items-center gap-2 mb-4">
                {series.is_featured && (
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                )}
                <span className="px-3 py-1 bg-accent-100 text-accent-800 rounded-full text-sm font-medium">
                  Program Series
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{series.title}</h1>
              <p className="text-lg text-gray-600 mb-6">{series.description}</p>

              {/* Series Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent-600">{series.program_count}</div>
                  <div className="text-sm text-gray-500">Programs</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent-600">{series.follower_count}</div>
                  <div className="text-sm text-gray-500">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent-600">{series.upcoming_programs.length}</div>
                  <div className="text-sm text-gray-500">Upcoming</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent-600">{series.category.name}</div>
                  <div className="text-sm text-gray-500">Category</div>
                </div>
              </div>

              {/* Host Information */}
              <div className="border-t pt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Series Host</h3>
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">{series.host_name}</div>
                    {series.host_organization && (
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <Building className="w-4 h-4" />
                        {series.host_organization}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Programs */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Upcoming Programs</h2>
                <span className="text-sm text-gray-500">
                  {series.upcoming_programs.length} program{series.upcoming_programs.length !== 1 ? 's' : ''}
                </span>
              </div>

              {series.upcoming_programs.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming programs</h3>
                  <p className="text-gray-500">
                    Follow this series to be notified when new programs are scheduled.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {series.upcoming_programs.map((program) => (
                    <div key={program.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getProgramTypeColor(program.program_type)}`}>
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
                          <p className="text-gray-600 mb-3">{program.description}</p>
                          
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{formatDateTime(program.start_datetime).date}</span>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{formatDateTime(program.start_datetime).time}</span>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              <span>
                                {program.max_participants 
                                  ? `${program.registration_count}/${program.max_participants} registered`
                                  : `${program.registration_count} registered`
                                }
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-2">
                          <Link
                            to={`/virtual-programs/${program.slug}`}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-center"
                          >
                            View Details
                          </Link>
                          
                          {program.can_register && (
                            <button className="px-4 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors">
                              Register
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Follow Series Card */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6 sticky top-6">
              <div className="text-center mb-4">
                <button
                  onClick={handleFollowToggle}
                  disabled={following}
                  className={`w-full px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 ${
                    series.is_following
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : 'bg-accent-600 text-white hover:bg-accent-700'
                  }`}
                >
                  {following ? (
                    'Updating...'
                  ) : series.is_following ? (
                    <>
                      <BellOff className="w-4 h-4 inline mr-2" />
                      Unfollow Series
                    </>
                  ) : (
                    <>
                      <Bell className="w-4 h-4 inline mr-2" />
                      Follow Series
                    </>
                  )}
                </button>
              </div>
              
              <p className="text-sm text-gray-600 text-center">
                {series.is_following 
                  ? 'You\'ll receive notifications about new programs in this series.'
                  : 'Get notified when new programs are added to this series.'
                }
              </p>
            </div>

            {/* Series Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Series Information</h3>
              
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-500">Category:</span>
                  <span className="ml-2 font-medium">{series.category.name}</span>
                </div>
                
                <div>
                  <span className="text-gray-500">Start Date:</span>
                  <span className="ml-2 font-medium">
                    {new Date(series.start_date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                
                {series.end_date && (
                  <div>
                    <span className="text-gray-500">End Date:</span>
                    <span className="ml-2 font-medium">
                      {new Date(series.end_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                )}
                
                <div>
                  <span className="text-gray-500">Total Programs:</span>
                  <span className="ml-2 font-medium">{series.program_count}</span>
                </div>
                
                <div>
                  <span className="text-gray-500">Followers:</span>
                  <span className="ml-2 font-medium">{series.follower_count}</span>
                </div>
                
                <div>
                  <span className="text-gray-500">Host:</span>
                  <span className="ml-2 font-medium">{series.host_name}</span>
                </div>
                
                {series.host_organization && (
                  <div>
                    <span className="text-gray-500">Organization:</span>
                    <span className="ml-2 font-medium">{series.host_organization}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramSeriesDetail;
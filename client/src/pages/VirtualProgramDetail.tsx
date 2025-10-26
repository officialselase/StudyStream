import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { createAuthHeaders } from '@/lib/csrf';
import { 
  Calendar, 
  Clock, 
  Users, 
  Video, 
  MapPin,
  Tag,
  ChevronLeft,
  Play,
  UserCheck,
  Heart,
  BookOpen,
  Headphones,
  Star,
  Share2,
  Download,
  ExternalLink,
  Phone,
  Mail,
  Globe
} from 'lucide-react';

interface VirtualProgramDetail {
  id: number;
  title: string;
  slug: string;
  description: string;
  detailed_description: string;
  program_type: string;
  category: {
    id: number;
    name: string;
    slug: string;
    icon: string;
    color: string;
  };
  series?: {
    id: number;
    title: string;
    slug: string;
    description: string;
    host_name: string;
    host_organization?: string;
  };
  start_datetime: string;
  end_datetime: string;
  timezone: string;
  duration_minutes: number;
  access_level: string;
  max_participants?: number;
  host_name: string;
  host_title: string;
  host_bio: string;
  host_image_url?: string;
  speakers: Array<{
    name: string;
    title: string;
    bio?: string;
    image_url?: string;
  }>;
  meeting_platform: string;
  meeting_url?: string;
  meeting_id?: string;
  dial_in_number?: string;
  agenda?: string;
  prerequisites?: string;
  materials_url?: string;
  recording_url?: string;
  featured_image_url?: string;
  thumbnail_url?: string;
  is_featured: boolean;
  is_free: boolean;
  registration_count: number;
  attendance_count: number;
  view_count: number;
  is_registered: boolean;
  status_display: string;
  time_until_event?: string;
  spots_remaining?: number;
  can_register: boolean;
  target_audience: string[];
  tags: string[];
  related_programs: Array<{
    id: number;
    title: string;
    slug: string;
    start_datetime: string;
    program_type: string;
    is_featured: boolean;
  }>;
}

const VirtualProgramDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [program, setProgram] = useState<VirtualProgramDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchProgram();
    }
  }, [slug]);

  const fetchProgram = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/virtual-programs/${slug}/`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Program not found');
        }
        throw new Error('Failed to load program');
      }

      const data = await response.json();
      setProgram(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleRegistration = async () => {
    if (!program) return;

    try {
      setRegistering(true);
      const response = await fetch(`/api/program-registration/${program.id}/`, {
        method: 'POST',
        headers: createAuthHeaders(),
        credentials: 'include',
      });

      if (response.ok) {
        // Refresh program data to get updated registration status
        await fetchProgram();
      } else {
        throw new Error('Registration failed');
      }
    } catch (err) {
      console.error('Registration error:', err);
      // You might want to show a toast notification here
    } finally {
      setRegistering(false);
    }
  };

  const formatDateTime = (dateTimeStr: string) => {
    const date = new Date(dateTimeStr);
    return {
      date: date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric',
        month: 'long', 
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
      case 'webinar': return <Video className="w-5 h-5" />;
      case 'support_group': return <Users className="w-5 h-5" />;
      case 'workshop': return <BookOpen className="w-5 h-5" />;
      case 'meditation': return <Heart className="w-5 h-5" />;
      case 'seminar': return <Headphones className="w-5 h-5" />;
      default: return <Calendar className="w-5 h-5" />;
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
          <p className="mt-4 text-gray-600">Loading program details...</p>
        </div>
      </div>
    );
  }

  if (error || !program) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Program not found'}</p>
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

  const startDateTime = formatDateTime(program.start_datetime);
  const endDateTime = formatDateTime(program.end_datetime);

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
            {/* Program Header */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              {program.featured_image_url && (
                <img 
                  src={program.featured_image_url} 
                  alt={program.title}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
              )}

              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getProgramTypeColor(program.program_type)}`}>
                  {getProgramTypeIcon(program.program_type)}
                  {program.program_type.replace('_', ' ')}
                </span>
                
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(program.status_display)}`}>
                  {program.status_display}
                </span>
                
                {program.time_until_event && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {program.time_until_event}
                  </span>
                )}
                
                {program.is_featured && (
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                )}
                
                {program.is_free && (
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    Free
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{program.title}</h1>
              
              {program.series && (
                <p className="text-accent-600 mb-4">
                  Part of: <Link to={`/program-series/${program.series.slug}`} className="hover:underline font-medium">{program.series.title}</Link>
                </p>
              )}

              <p className="text-lg text-gray-600 mb-6">{program.description}</p>

              {/* Key Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-medium">{startDateTime.date}</div>
                    <div className="text-sm text-gray-500">{startDateTime.time} - {endDateTime.time}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-medium">{program.duration_minutes} minutes</div>
                    <div className="text-sm text-gray-500">Duration</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-medium">{program.meeting_platform}</div>
                    <div className="text-sm text-gray-500">Platform</div>
                  </div>
                </div>
                
                {program.max_participants && (
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="font-medium">{program.registration_count}/{program.max_participants}</div>
                      <div className="text-sm text-gray-500">Registered</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Registration Alert */}
              {program.spots_remaining && program.spots_remaining <= 5 && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-orange-600" />
                    <span className="font-medium text-orange-800">
                      Only {program.spots_remaining} spot{program.spots_remaining !== 1 ? 's' : ''} remaining!
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Detailed Description */}
            {program.detailed_description && (
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">About This Program</h2>
                <div className="prose max-w-none">
                  <div className="whitespace-pre-line text-gray-700">
                    {program.detailed_description}
                  </div>
                </div>
              </div>
            )}

            {/* Agenda */}
            {program.agenda && (
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Agenda</h2>
                <div className="whitespace-pre-line text-gray-700">
                  {program.agenda}
                </div>
              </div>
            )}

            {/* Prerequisites */}
            {program.prerequisites && (
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Prerequisites</h2>
                <div className="whitespace-pre-line text-gray-700">
                  {program.prerequisites}
                </div>
              </div>
            )}

            {/* Host Information */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Host</h2>
              <div className="flex items-start gap-4">
                {program.host_image_url && (
                  <img 
                    src={program.host_image_url} 
                    alt={program.host_name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                )}
                <div>
                  <h3 className="font-semibold text-gray-900">{program.host_name}</h3>
                  {program.host_title && (
                    <p className="text-accent-600 mb-2">{program.host_title}</p>
                  )}
                  {program.host_bio && (
                    <p className="text-gray-600">{program.host_bio}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Additional Speakers */}
            {program.speakers && program.speakers.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Additional Speakers</h2>
                <div className="space-y-4">
                  {program.speakers.map((speaker, index) => (
                    <div key={index} className="flex items-start gap-4">
                      {speaker.image_url && (
                        <img 
                          src={speaker.image_url} 
                          alt={speaker.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <h4 className="font-medium text-gray-900">{speaker.name}</h4>
                        {speaker.title && (
                          <p className="text-accent-600 text-sm">{speaker.title}</p>
                        )}
                        {speaker.bio && (
                          <p className="text-gray-600 text-sm mt-1">{speaker.bio}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Programs */}
            {program.related_programs && program.related_programs.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Related Programs</h2>
                <div className="space-y-3">
                  {program.related_programs.map((relatedProgram) => (
                    <Link
                      key={relatedProgram.id}
                      to={`/virtual-programs/${relatedProgram.slug}`}
                      className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{relatedProgram.title}</h4>
                          <p className="text-sm text-gray-500">
                            {formatDateTime(relatedProgram.start_datetime).date}
                          </p>
                        </div>
                        {relatedProgram.is_featured && (
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Registration Card */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6 sticky top-6">
              <div className="text-center mb-6">
                {program.can_register ? (
                  <button
                    onClick={handleRegistration}
                    disabled={registering}
                    className="w-full bg-accent-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-accent-700 transition-colors disabled:opacity-50"
                  >
                    {registering ? 'Registering...' : program.is_registered ? 'Registered' : 'Register Now'}
                  </button>
                ) : program.status_display === 'Live Now' ? (
                  <button className="w-full bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors">
                    <Play className="w-4 h-4 inline mr-2" />
                    Join Live Session
                  </button>
                ) : (
                  <div className="text-gray-500">
                    {program.status_display === 'Completed' ? 'Program Completed' : 'Registration Closed'}
                  </div>
                )}
              </div>

              {/* Meeting Details */}
              {program.is_registered && (program.meeting_url || program.meeting_id) && (
                <div className="border-t pt-4 mb-4">
                  <h3 className="font-medium text-gray-900 mb-3">Meeting Details</h3>
                  
                  {program.meeting_url && (
                    <div className="mb-2">
                      <a 
                        href={program.meeting_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-accent-600 hover:text-accent-700"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Join Meeting
                      </a>
                    </div>
                  )}
                  
                  {program.meeting_id && (
                    <div className="mb-2">
                      <span className="text-sm text-gray-500">Meeting ID: </span>
                      <span className="font-mono text-sm">{program.meeting_id}</span>
                    </div>
                  )}
                  
                  {program.dial_in_number && (
                    <div className="mb-2">
                      <span className="text-sm text-gray-500">Dial-in: </span>
                      <span className="font-mono text-sm">{program.dial_in_number}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Quick Actions */}
              <div className="border-t pt-4 space-y-2">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share Program
                </button>
                
                {program.materials_url && (
                  <a 
                    href={program.materials_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download Materials
                  </a>
                )}
                
                {program.recording_url && (
                  <a 
                    href={program.recording_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    Watch Recording
                  </a>
                )}
              </div>
            </div>

            {/* Program Info */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Program Information</h3>
              
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-500">Category:</span>
                  <span className="ml-2 font-medium">{program.category.name}</span>
                </div>
                
                <div>
                  <span className="text-gray-500">Access Level:</span>
                  <span className="ml-2 font-medium capitalize">{program.access_level.replace('_', ' ')}</span>
                </div>
                
                {program.target_audience.length > 0 && (
                  <div>
                    <span className="text-gray-500">Target Audience:</span>
                    <div className="mt-1">
                      {program.target_audience.map((audience, index) => (
                        <span key={index} className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs mr-1 mb-1 capitalize">
                          {audience.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {program.tags.length > 0 && (
                  <div>
                    <span className="text-gray-500">Tags:</span>
                    <div className="mt-1">
                      {program.tags.map((tag, index) => (
                        <span key={index} className="inline-block bg-accent-100 text-accent-700 px-2 py-1 rounded text-xs mr-1 mb-1">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <div>
                  <span className="text-gray-500">Views:</span>
                  <span className="ml-2 font-medium">{program.view_count}</span>
                </div>
                
                {program.attendance_count > 0 && (
                  <div>
                    <span className="text-gray-500">Past Attendance:</span>
                    <span className="ml-2 font-medium">{program.attendance_count}</span>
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

export default VirtualProgramDetail;
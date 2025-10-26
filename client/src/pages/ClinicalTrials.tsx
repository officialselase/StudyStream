import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Filter, MapPin, Clock, Users, Star } from 'lucide-react';

interface ClinicalTrial {
  id: number;
  nct_id: string;
  title: string;
  brief_title: string;
  brief_summary: string;
  overall_status: string;
  phase: string;
  study_type: string;
  start_date: string;
  completion_date: string;
  conditions: string[];
  interventions: string[];
  minimum_age: string;
  maximum_age: string;
  gender: string;
  is_available_in_ghana: boolean;
  is_featured: boolean;
  view_count: number;
  is_interested: boolean;
  location_summary: string;
  condition_summary: string;
  created_at: string;
}

interface TrialFilters {
  search: string;
  status: string;
  phase: string;
  condition: string;
  ghana_only: boolean;
  recruiting: boolean;
  featured: boolean;
}

const ClinicalTrials: React.FC = () => {
  const [filters, setFilters] = useState<TrialFilters>({
    search: '',
    status: '',
    phase: '',
    condition: '',
    ghana_only: false,
    recruiting: false,
    featured: false,
  });

  const [showFilters, setShowFilters] = useState(false);

  const { data: trials, isLoading, error } = useQuery({
    queryKey: ['clinical-trials', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      
      if (filters.search) params.append('search', filters.search);
      if (filters.status) params.append('status', filters.status);
      if (filters.phase) params.append('phase', filters.phase);
      if (filters.condition) params.append('condition', filters.condition);
      if (filters.ghana_only) params.append('ghana_only', 'true');
      if (filters.recruiting) params.append('recruiting', 'true');
      if (filters.featured) params.append('featured', 'true');

      const response = await fetch(`/api/content/trials/?${params}`);
      if (!response.ok) throw new Error('Failed to fetch trials');
      return response.json();
    },
  });

  const { data: stats } = useQuery({
    queryKey: ['trial-stats'],
    queryFn: async () => {
      const response = await fetch('/api/content/trials/stats/');
      if (!response.ok) throw new Error('Failed to fetch stats');
      return response.json();
    },
  });

  const handleFilterChange = (key: keyof TrialFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      status: '',
      phase: '',
      condition: '',
      ghana_only: false,
      recruiting: false,
      featured: false,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'recruiting': return 'bg-green-100 text-green-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'suspended': return 'bg-yellow-100 text-yellow-800';
      case 'terminated': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'phase_1': return 'bg-purple-100 text-purple-800';
      case 'phase_2': return 'bg-indigo-100 text-indigo-800';
      case 'phase_3': return 'bg-blue-100 text-blue-800';
      case 'phase_4': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Trials</h2>
          <p className="text-gray-600">Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Clinical Trials Finder
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find clinical trials for cancer treatment and research. Connect with opportunities 
              to access cutting-edge treatments and contribute to medical research.
            </p>
          </div>

          {/* Stats */}
          {stats && (
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.total_trials}</div>
                <div className="text-sm text-blue-800">Total Trials</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">{stats.recruiting_trials}</div>
                <div className="text-sm text-green-800">Recruiting</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-600">{stats.ghana_trials}</div>
                <div className="text-sm text-purple-800">In Ghana</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-orange-600">{stats.featured_trials}</div>
                <div className="text-sm text-orange-800">Featured</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search trials by title, condition, or NCT ID..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Quick Filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => handleFilterChange('recruiting', !filters.recruiting)}
              className={`px-3 py-1 rounded-full text-sm ${
                filters.recruiting 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Recruiting Now
            </button>
            <button
              onClick={() => handleFilterChange('ghana_only', !filters.ghana_only)}
              className={`px-3 py-1 rounded-full text-sm ${
                filters.ghana_only 
                  ? 'bg-purple-100 text-purple-800' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Available in Ghana
            </button>
            <button
              onClick={() => handleFilterChange('featured', !filters.featured)}
              className={`px-3 py-1 rounded-full text-sm ${
                filters.featured 
                  ? 'bg-orange-100 text-orange-800' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Featured Trials
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={filters.status}
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Statuses</option>
                    <option value="recruiting">Recruiting</option>
                    <option value="active">Active, not recruiting</option>
                    <option value="completed">Completed</option>
                    <option value="suspended">Suspended</option>
                    <option value="terminated">Terminated</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phase
                  </label>
                  <select
                    value={filters.phase}
                    onChange={(e) => handleFilterChange('phase', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Phases</option>
                    <option value="early_phase_1">Early Phase 1</option>
                    <option value="phase_1">Phase 1</option>
                    <option value="phase_2">Phase 2</option>
                    <option value="phase_3">Phase 3</option>
                    <option value="phase_4">Phase 4</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Condition
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Breast Cancer"
                    value={filters.condition}
                    onChange={(e) => handleFilterChange('condition', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading clinical trials...</p>
          </div>
        ) : trials && trials.length > 0 ? (
          <div className="space-y-6">
            {trials.map((trial: ClinicalTrial) => (
              <TrialCard key={trial.id} trial={trial} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No trials found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

interface TrialCardProps {
  trial: ClinicalTrial;
}

const TrialCard: React.FC<TrialCardProps> = ({ trial }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'recruiting': return 'bg-green-100 text-green-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'suspended': return 'bg-yellow-100 text-yellow-800';
      case 'terminated': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'phase_1': return 'bg-purple-100 text-purple-800';
      case 'phase_2': return 'bg-indigo-100 text-indigo-800';
      case 'phase_3': return 'bg-blue-100 text-blue-800';
      case 'phase_4': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {trial.is_featured && (
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
            )}
            <span className="text-sm font-medium text-blue-600">{trial.nct_id}</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trial.overall_status)}`}>
              {trial.overall_status.replace('_', ' ')}
            </span>
            {trial.phase && (
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPhaseColor(trial.phase)}`}>
                {trial.phase.replace('_', ' ')}
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {trial.brief_title || trial.title}
          </h3>
          <p className="text-gray-600 mb-4 line-clamp-3">
            {trial.brief_summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Users className="w-4 h-4" />
          <span>{trial.condition_summary}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{trial.location_summary}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{trial.view_count} views</span>
        </div>
      </div>

      {trial.is_available_in_ghana && (
        <div className="mb-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
            Available in Ghana
          </span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Age: {trial.minimum_age || 'No minimum'} - {trial.maximum_age || 'No maximum'} | 
          Gender: {trial.gender}
        </div>
        <a
          href={`/clinical-trials/${trial.nct_id}`}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          View Details
        </a>
      </div>
    </div>
  );
};

export default ClinicalTrials;
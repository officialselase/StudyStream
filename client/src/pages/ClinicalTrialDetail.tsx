import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  ArrowLeft, MapPin, Calendar, Users, Phone, Mail, 
  ExternalLink, Heart, Star, Clock, AlertCircle 
} from 'lucide-react';

interface ClinicalTrialDetail {
  id: number;
  nct_id: string;
  title: string;
  brief_title: string;
  official_title: string;
  brief_summary: string;
  detailed_description: string;
  primary_purpose: string;
  study_type: string;
  phase: string;
  overall_status: string;
  start_date: string;
  completion_date: string;
  last_update_date: string;
  conditions: string[];
  interventions: string[];
  keywords: string[];
  minimum_age: string;
  maximum_age: string;
  gender: string;
  healthy_volunteers: boolean;
  eligibility_criteria: string;
  contact_name: string;
  contact_phone: string;
  contact_email: string;
  locations: any[];
  lead_sponsor: string;
  collaborators: string[];
  clinicaltrials_gov_url: string;
  study_website: string;
  is_available_in_ghana: boolean;
  ghana_locations: any[];
  ghana_contact_info: string;
  is_featured: boolean;
  view_count: number;
  is_interested: boolean;
  related_trials: any[];
  interest_count: number;
  created_at: string;
  updated_at: string;
}

const ClinicalTrialDetail: React.FC = () => {
  const { nctId } = useParams<{ nctId: string }>();
  const queryClient = useQueryClient();
  const [showInterestForm, setShowInterestForm] = useState(false);
  const [interestNotes, setInterestNotes] = useState('');

  const { data: trial, isLoading, error } = useQuery({
    queryKey: ['clinical-trial', nctId],
    queryFn: async () => {
      const response = await fetch(`/api/content/trials/${nctId}/`);
      if (!response.ok) throw new Error('Failed to fetch trial details');
      return response.json();
    },
    enabled: !!nctId,
  });

  const interestMutation = useMutation({
    mutationFn: async ({ action, notes }: { action: 'add' | 'remove'; notes?: string }) => {
      const method = action === 'add' ? 'POST' : 'DELETE';
      const body = action === 'add' ? JSON.stringify({ notes }) : undefined;
      
      const response = await fetch(`/api/content/trials/${trial.id}/interest/`, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body,
      });
      
      if (!response.ok) throw new Error('Failed to update interest');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clinical-trial', nctId] });
      setShowInterestForm(false);
      setInterestNotes('');
    },
  });

  const handleInterestToggle = () => {
    if (trial.is_interested) {
      interestMutation.mutate({ action: 'remove' });
    } else {
      setShowInterestForm(true);
    }
  };

  const handleInterestSubmit = () => {
    interestMutation.mutate({ action: 'add', notes: interestNotes });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'recruiting': return 'bg-green-100 text-green-800 border-green-200';
      case 'active': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'suspended': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'terminated': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'phase_1': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'phase_2': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'phase_3': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'phase_4': return 'bg-teal-100 text-teal-800 border-teal-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading trial details...</p>
        </div>
      </div>
    );
  }

  if (error || !trial) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Trial Not Found</h2>
          <p className="text-gray-600 mb-4">The clinical trial you're looking for could not be found.</p>
          <Link
            to="/clinical-trials"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Trials
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4 mb-6">
            <Link
              to="/clinical-trials"
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Trials
            </Link>
          </div>

          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                {trial.is_featured && (
                  <Star className="w-6 h-6 text-yellow-500 fill-current" />
                )}
                <span className="text-lg font-semibold text-blue-600">{trial.nct_id}</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(trial.overall_status)}`}>
                  {trial.overall_status.replace('_', ' ')}
                </span>
                {trial.phase && (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPhaseColor(trial.phase)}`}>
                    {trial.phase.replace('_', ' ')}
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {trial.brief_title || trial.title}
              </h1>

              {trial.official_title && trial.official_title !== trial.title && (
                <p className="text-lg text-gray-600 mb-4">
                  {trial.official_title}
                </p>
              )}

              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{trial.view_count} views</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  <span>{trial.interest_count} interested</span>
                </div>
              </div>
            </div>

            <div className="ml-6">
              <button
                onClick={handleInterestToggle}
                disabled={interestMutation.isPending}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                  trial.is_interested
                    ? 'bg-red-100 text-red-700 hover:bg-red-200'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <Heart className={`w-5 h-5 ${trial.is_interested ? 'fill-current' : ''}`} />
                {trial.is_interested ? 'Remove Interest' : 'Express Interest'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Interest Form Modal */}
        {showInterestForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold mb-4">Express Interest in This Trial</h3>
              <p className="text-gray-600 mb-4">
                Add any notes about why you're interested in this trial (optional).
              </p>
              <textarea
                value={interestNotes}
                onChange={(e) => setInterestNotes(e.target.value)}
                placeholder="Notes about your interest..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 mb-4"
                rows={3}
              />
              <div className="flex gap-3">
                <button
                  onClick={handleInterestSubmit}
                  disabled={interestMutation.isPending}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {interestMutation.isPending ? 'Saving...' : 'Express Interest'}
                </button>
                <button
                  onClick={() => setShowInterestForm(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Study Summary</h2>
              <p className="text-gray-700 leading-relaxed">
                {trial.brief_summary}
              </p>
              {trial.detailed_description && (
                <div className="mt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Detailed Description</h3>
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {trial.detailed_description}
                  </div>
                </div>
              )}
            </div>

            {/* Conditions and Interventions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Study Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Conditions</h3>
                  <div className="space-y-2">
                    {trial.conditions.map((condition, index) => (
                      <span
                        key={index}
                        className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                      >
                        {condition}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Interventions</h3>
                  <div className="space-y-2">
                    {trial.interventions.map((intervention, index) => (
                      <span
                        key={index}
                        className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                      >
                        {intervention}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Eligibility */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Eligibility Criteria</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {trial.minimum_age || 'No min'}
                  </div>
                  <div className="text-sm text-gray-600">Minimum Age</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {trial.maximum_age || 'No max'}
                  </div>
                  <div className="text-sm text-gray-600">Maximum Age</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {trial.gender}
                  </div>
                  <div className="text-sm text-gray-600">Gender</div>
                </div>
              </div>

              {trial.eligibility_criteria && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Detailed Criteria</h3>
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {trial.eligibility_criteria}
                  </div>
                </div>
              )}
            </div>

            {/* Locations */}
            {(trial.locations.length > 0 || trial.ghana_locations.length > 0) && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Study Locations</h2>
                
                {trial.is_available_in_ghana && trial.ghana_locations.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-purple-600" />
                      Ghana Locations
                    </h3>
                    <div className="space-y-3">
                      {trial.ghana_locations.map((location, index) => (
                        <div key={index} className="p-4 bg-purple-50 rounded-lg">
                          <div className="font-medium text-gray-900">{location.facility}</div>
                          <div className="text-gray-600">{location.city}, {location.country}</div>
                          {location.status && (
                            <span className="inline-block mt-2 px-2 py-1 bg-purple-100 text-purple-800 text-sm rounded">
                              {location.status}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                    {trial.ghana_contact_info && (
                      <div className="mt-4 p-4 bg-purple-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">Ghana Contact Information</h4>
                        <div className="text-gray-700 whitespace-pre-line">
                          {trial.ghana_contact_info}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {trial.locations.length > 0 && (
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3">Other Locations</h3>
                    <div className="space-y-3">
                      {trial.locations.slice(0, 5).map((location, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg">
                          <div className="font-medium text-gray-900">{location.facility}</div>
                          <div className="text-gray-600">{location.city}, {location.country}</div>
                          {location.status && (
                            <span className="inline-block mt-2 px-2 py-1 bg-gray-100 text-gray-800 text-sm rounded">
                              {location.status}
                            </span>
                          )}
                        </div>
                      ))}
                      {trial.locations.length > 5 && (
                        <div className="text-center text-gray-600">
                          And {trial.locations.length - 5} more locations...
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Information</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-gray-700">Study Type</div>
                  <div className="text-gray-900">{trial.study_type}</div>
                </div>
                
                {trial.primary_purpose && (
                  <div>
                    <div className="text-sm font-medium text-gray-700">Primary Purpose</div>
                    <div className="text-gray-900">{trial.primary_purpose}</div>
                  </div>
                )}
                
                <div>
                  <div className="text-sm font-medium text-gray-700">Start Date</div>
                  <div className="text-gray-900">
                    {trial.start_date ? new Date(trial.start_date).toLocaleDateString() : 'Not specified'}
                  </div>
                </div>
                
                {trial.completion_date && (
                  <div>
                    <div className="text-sm font-medium text-gray-700">Completion Date</div>
                    <div className="text-gray-900">
                      {new Date(trial.completion_date).toLocaleDateString()}
                    </div>
                  </div>
                )}
                
                {trial.lead_sponsor && (
                  <div>
                    <div className="text-sm font-medium text-gray-700">Lead Sponsor</div>
                    <div className="text-gray-900">{trial.lead_sponsor}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Information */}
            {(trial.contact_name || trial.contact_phone || trial.contact_email) && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                
                <div className="space-y-3">
                  {trial.contact_name && (
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-900">{trial.contact_name}</span>
                    </div>
                  )}
                  
                  {trial.contact_phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <a href={`tel:${trial.contact_phone}`} className="text-blue-600 hover:text-blue-800">
                        {trial.contact_phone}
                      </a>
                    </div>
                  )}
                  
                  {trial.contact_email && (
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <a href={`mailto:${trial.contact_email}`} className="text-blue-600 hover:text-blue-800">
                        {trial.contact_email}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* External Links */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">External Resources</h3>
              
              <div className="space-y-3">
                {trial.clinicaltrials_gov_url && (
                  <a
                    href={trial.clinicaltrials_gov_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink className="w-5 h-5" />
                    ClinicalTrials.gov
                  </a>
                )}
                
                {trial.study_website && (
                  <a
                    href={trial.study_website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Study Website
                  </a>
                )}
              </div>
            </div>

            {/* Related Trials */}
            {trial.related_trials && trial.related_trials.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Trials</h3>
                
                <div className="space-y-4">
                  {trial.related_trials.map((relatedTrial) => (
                    <div key={relatedTrial.id} className="border-l-4 border-blue-200 pl-4">
                      <Link
                        to={`/clinical-trials/${relatedTrial.nct_id}`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {relatedTrial.brief_title || relatedTrial.title}
                      </Link>
                      <div className="text-sm text-gray-600 mt-1">
                        {relatedTrial.nct_id} • {relatedTrial.overall_status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClinicalTrialDetail;
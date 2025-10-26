import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Phone, Mail, Star, Filter, Users, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';

interface Specialty {
  id: number;
  name: string;
  description: string;
}

interface Region {
  id: number;
  name: string;
}

interface Provider {
  id: number;
  full_name: string;
  provider_type: string;
  hospital_name: string;
  city: string;
  region: Region;
  specialties: Specialty[];
  phone: string;
  email: string;
  accepts_new_patients: boolean;
  languages_spoken: string;
  years_experience: number;
  average_rating: number | null;
  total_ratings: number;
  is_verified: boolean;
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

export default function FindOncologist() {
  const navigate = useNavigate();
  const [providers, setProviders] = useState<Provider[]>([]);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [selectedProviderType, setSelectedProviderType] = useState<string>('all');
  const [acceptingNewPatients, setAcceptingNewPatients] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [minRating, setMinRating] = useState<string>('all');

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchProviders();
  }, [searchQuery, selectedRegion, selectedSpecialty, selectedProviderType, acceptingNewPatients, verifiedOnly, minRating]);

  const fetchInitialData = async () => {
    try {
      const [specialtiesRes, regionsRes] = await Promise.all([
        fetch('/api/providers/specialties/'),
        fetch('/api/providers/regions/')
      ]);

      if (specialtiesRes.ok && regionsRes.ok) {
        const [specialtiesData, regionsData] = await Promise.all([
          specialtiesRes.json(),
          regionsRes.json()
        ]);
        setSpecialties(specialtiesData);
        setRegions(regionsData);
      }
    } catch (error) {
      console.error('Error fetching initial data:', error);
    }
  };

  const fetchProviders = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      
      if (searchQuery) params.append('search', searchQuery);
      if (selectedRegion && selectedRegion !== 'all') params.append('region', selectedRegion);
      if (selectedSpecialty && selectedSpecialty !== 'all') params.append('specialty', selectedSpecialty);
      if (selectedProviderType && selectedProviderType !== 'all') params.append('provider_type', selectedProviderType);
      if (acceptingNewPatients) params.append('accepts_new_patients', 'true');
      if (verifiedOnly) params.append('is_verified', 'true');
      if (minRating && minRating !== 'all') params.append('min_rating', minRating);

      const response = await fetch(`/api/providers/providers/?${params}`);
      if (response.ok) {
        const data = await response.json();
        setProviders(data.results || data);
      }
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedRegion('all');
    setSelectedSpecialty('all');
    setSelectedProviderType('all');
    setAcceptingNewPatients(false);
    setVerifiedOnly(false);
    setMinRating('all');
  };

  const renderStars = (rating: number | null) => {
    if (!rating) return <span className="text-gray-400">No ratings</span>;
    
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Find an Oncologist</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Connect with qualified cancer specialists across Ghana. Find experienced oncologists, 
              surgeons, and cancer care providers in your area.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Filters
                  </span>
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear All
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Doctor name, hospital, city..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Region */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Region</label>
                  <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Regions</SelectItem>
                      {regions.map((region) => (
                        <SelectItem key={region.id} value={region.id.toString()}>
                          {region.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Provider Type */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Provider Type</label>
                  <Select value={selectedProviderType} onValueChange={setSelectedProviderType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {Object.entries(PROVIDER_TYPE_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Specialty */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Specialty</label>
                  <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Specialties</SelectItem>
                      {specialties.map((specialty) => (
                        <SelectItem key={specialty.id} value={specialty.id.toString()}>
                          {specialty.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Minimum Rating */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Minimum Rating</label>
                  <Select value={minRating} onValueChange={setMinRating}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any Rating</SelectItem>
                      <SelectItem value="4">4+ Stars</SelectItem>
                      <SelectItem value="3">3+ Stars</SelectItem>
                      <SelectItem value="2">2+ Stars</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Checkboxes */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="accepting-patients"
                      checked={acceptingNewPatients}
                      onCheckedChange={(checked) => setAcceptingNewPatients(checked === true)}
                    />
                    <label htmlFor="accepting-patients" className="text-sm">
                      Accepting new patients
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="verified-only"
                      checked={verifiedOnly}
                      onCheckedChange={(checked) => setVerifiedOnly(checked === true)}
                    />
                    <label htmlFor="verified-only" className="text-sm">
                      Verified providers only
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {loading ? 'Searching...' : `${providers.length} providers found`}
              </h2>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : providers.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No providers found</h3>
                  <p className="text-gray-600">
                    Try adjusting your search criteria or clearing some filters.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {providers.map((provider) => (
                  <Card key={provider.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-xl font-semibold text-gray-900">
                              {provider.full_name}
                            </h3>
                            {provider.is_verified && (
                              <Badge variant="secondary" className="bg-green-100 text-green-800">
                                <Award className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <p className="text-lg text-blue-600 font-medium">
                            {PROVIDER_TYPE_LABELS[provider.provider_type as keyof typeof PROVIDER_TYPE_LABELS]}
                          </p>
                          <div className="flex items-center gap-2 text-gray-600 mt-1">
                            <MapPin className="h-4 w-4" />
                            <span>{provider.hospital_name}, {provider.city}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          {renderStars(provider.average_rating)}
                          <p className="text-sm text-gray-500 mt-1">
                            {provider.total_ratings} review{provider.total_ratings !== 1 ? 's' : ''}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Specialties</h4>
                          <div className="flex flex-wrap gap-1">
                            {provider.specialties.map((specialty) => (
                              <Badge key={specialty.id} variant="outline">
                                {specialty.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Experience & Languages</h4>
                          <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{provider.years_experience} years experience</span>
                            </div>
                            <p>Languages: {provider.languages_spoken}</p>
                          </div>
                        </div>
                      </div>

                      <Separator className="my-4" />

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                            <span>{provider.phone}</span>
                          </div>
                          {provider.email && (
                            <div className="flex items-center gap-1">
                              <Mail className="h-4 w-4" />
                              <span>{provider.email}</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {provider.accepts_new_patients && (
                            <Badge className="bg-green-100 text-green-800">
                              Accepting New Patients
                            </Badge>
                          )}
                          <Button onClick={() => navigate(`/providers/${provider.id}`)}>
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
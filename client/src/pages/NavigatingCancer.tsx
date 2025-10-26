import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Search, 
  Filter, 
  Heart, 
  Users, 
  Building2, 
  Stethoscope,
  CreditCard,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface NavigationResource {
  id: number;
  title: string;
  description: string;
  content: string;
  category: {
    name: string;
    slug: string;
  };
  tags: string[];
  difficulty_level: string;
  target_audience: string[];
  is_featured: boolean;
}

interface Hospital {
  name: string;
  location: string;
  region: string;
  services: string[];
  contact: string;
  specialties: string[];
  type: 'public' | 'private' | 'teaching';
}

const NavigatingCancer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  // Fetch navigation resources from Django API
  const { data: resources, isLoading } = useQuery({
    queryKey: ['navigation-resources'],
    queryFn: async () => {
      const response = await fetch('/api/content/resources/?category=healthcare-navigation');
      if (!response.ok) {
        throw new Error('Failed to fetch navigation resources');
      }
      return response.json();
    }
  });

  // Static hospital data for Ghana (this could be moved to Django backend later)
  const hospitals: Hospital[] = [
    {
      name: 'Korle-Bu Teaching Hospital',
      location: 'Accra',
      region: 'Greater Accra',
      services: ['Comprehensive Cancer Care', 'Chemotherapy', 'Radiation Therapy', 'Surgery', 'Clinical Trials'],
      contact: '+233 30 2665401',
      specialties: ['All Cancer Types', 'Oncology Research', 'Specialized Surgery'],
      type: 'teaching'
    },
    {
      name: 'Komfo Anokye Teaching Hospital',
      location: 'Kumasi',
      region: 'Ashanti',
      services: ['Full Cancer Treatment', 'Surgical Oncology', 'Medical Oncology', 'Radiation Therapy'],
      contact: '+233 32 2022308',
      specialties: ['Surgical Oncology', 'Medical Oncology', 'Pediatric Oncology'],
      type: 'teaching'
    },
    {
      name: '37 Military Hospital',
      location: 'Accra',
      region: 'Greater Accra',
      services: ['Cancer Treatment', 'Preventive Care', 'Early Detection', 'Comprehensive Care'],
      contact: '+233 30 2776111',
      specialties: ['Early Detection', 'Modern Equipment', 'Preventive Programs'],
      type: 'public'
    },
    {
      name: 'Cape Coast Teaching Hospital',
      location: 'Cape Coast',
      region: 'Central',
      services: ['Cancer Screening', 'Basic Treatment', 'Referral Services'],
      contact: '+233 33 2132076',
      specialties: ['Cancer Screening', 'Community Outreach'],
      type: 'teaching'
    },
    {
      name: 'Tamale Teaching Hospital',
      location: 'Tamale',
      region: 'Northern',
      services: ['Basic Cancer Services', 'Screening', 'Referral Coordination'],
      contact: '+233 37 2022417',
      specialties: ['Northern Ghana Coverage', 'Referral Network'],
      type: 'teaching'
    }
  ];

  const regions = ['Greater Accra', 'Ashanti', 'Central', 'Northern', 'Western', 'Eastern', 'Volta', 'Upper East', 'Upper West', 'Brong Ahafo'];

  const filteredHospitals = hospitals.filter(hospital => {
    const matchesSearch = hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hospital.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hospital.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRegion = selectedRegion === 'all' || hospital.region === selectedRegion;
    const matchesType = selectedType === 'all' || hospital.type === selectedType;
    
    return matchesSearch && matchesRegion && matchesType;
  });

  const getHospitalTypeColor = (type: string) => {
    switch (type) {
      case 'teaching': return 'bg-blue-100 text-blue-800';
      case 'public': return 'bg-green-100 text-green-800';
      case 'private': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const navigationSteps = [
    {
      step: 1,
      title: 'Initial Consultation',
      description: 'Visit your nearest health facility for symptoms evaluation',
      icon: <Stethoscope className="h-6 w-6" />,
      details: [
        'Start with a health center or polyclinic',
        'Explain your symptoms clearly',
        'Request appropriate screening tests',
        'Get referral if needed'
      ]
    },
    {
      step: 2,
      title: 'Get Diagnosis',
      description: 'Obtain proper diagnosis and understand your condition',
      icon: <AlertCircle className="h-6 w-6" />,
      details: [
        'Ask questions about your diagnosis',
        'Request copies of all test results',
        'Understand the stage and type of cancer',
        'Seek a second opinion if needed'
      ]
    },
    {
      step: 3,
      title: 'Plan Treatment',
      description: 'Work with your care team to develop a treatment plan',
      icon: <Users className="h-6 w-6" />,
      details: [
        'Assemble your care team',
        'Create a treatment calendar',
        'Arrange transportation and accommodation',
        'Prepare your support network'
      ]
    },
    {
      step: 4,
      title: 'Manage Finances',
      description: 'Navigate insurance and financial assistance options',
      icon: <CreditCard className="h-6 w-6" />,
      details: [
        'Ensure NHIS is active and current',
        'Understand coverage limitations',
        'Explore financial assistance programs',
        'Plan for out-of-pocket expenses'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Navigating Cancer Care in Ghana
            </h1>
            <p className="text-xl text-teal-100 max-w-3xl mx-auto">
              Your comprehensive guide to accessing and navigating cancer care services throughout Ghana. 
              Find hospitals, understand insurance, and get the support you need.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs defaultValue="guide" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="guide">Navigation Guide</TabsTrigger>
            <TabsTrigger value="hospitals">Find Hospitals</TabsTrigger>
            <TabsTrigger value="insurance">Insurance Help</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Navigation Guide Tab */}
          <TabsContent value="guide" className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Step-by-Step Navigation Guide
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Follow these steps to successfully navigate your cancer care journey in Ghana
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {navigationSteps.map((step) => (
                <Card key={step.step} className="relative overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center text-teal-600">
                        {step.icon}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-teal-600 mb-1">
                          Step {step.step}
                        </div>
                        <CardTitle className="text-xl">{step.title}</CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-base mt-2">
                      {step.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {step.details.map((detail, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-teal-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Emergency Information */}
            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-red-800">
                  <AlertCircle className="h-5 w-5" />
                  <span>Emergency Situations</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-red-800 mb-2">When to Seek Immediate Care:</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• Severe pain that interferes with daily activities</li>
                      <li>• High fever (above 38°C/100.4°F)</li>
                      <li>• Difficulty breathing or chest pain</li>
                      <li>• Severe nausea/vomiting</li>
                      <li>• Signs of infection</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-800 mb-2">Emergency Contacts:</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      <li>• National Emergency: <strong>193 or 112</strong></li>
                      <li>• Hospital Emergency Departments (24/7)</li>
                      <li>• Your oncologist's emergency line</li>
                      <li>• Pharmacy emergency services</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Find Hospitals Tab */}
          <TabsContent value="hospitals" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Cancer Treatment Centers in Ghana
              </h2>
              <p className="text-lg text-gray-600">
                Find hospitals and treatment centers that provide cancer care services
              </p>
            </div>

            {/* Search and Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search hospitals or services..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="all">All Regions</option>
                    {regions.map(region => (
                      <option key={region} value={region}>{region}</option>
                    ))}
                  </select>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="all">All Types</option>
                    <option value="teaching">Teaching Hospitals</option>
                    <option value="public">Public Hospitals</option>
                    <option value="private">Private Hospitals</option>
                  </select>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <span>More Filters</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Hospital Listings */}
            <div className="grid gap-6">
              {filteredHospitals.map((hospital, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {hospital.name}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{hospital.location}, {hospital.region}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Phone className="h-4 w-4" />
                            <span>{hospital.contact}</span>
                          </div>
                        </div>
                        <Badge className={getHospitalTypeColor(hospital.type)}>
                          {hospital.type.charAt(0).toUpperCase() + hospital.type.slice(1)} Hospital
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Get Directions
                      </Button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Services Available:</h4>
                        <ul className="space-y-1">
                          {hospital.services.map((service, idx) => (
                            <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                              <CheckCircle className="h-3 w-3 text-green-500" />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                        <div className="flex flex-wrap gap-2">
                          {hospital.specialties.map((specialty, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Insurance Help Tab */}
          <TabsContent value="insurance" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Understanding Health Insurance for Cancer Care
              </h2>
              <p className="text-lg text-gray-600">
                Navigate insurance options and maximize your coverage
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* NHIS Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    <span>National Health Insurance Scheme (NHIS)</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">What's Covered:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Initial consultations and diagnosis</li>
                      <li>• Basic chemotherapy drugs</li>
                      <li>• Surgical procedures</li>
                      <li>• Radiation therapy (at participating facilities)</li>
                      <li>• Hospital admissions</li>
                      <li>• Laboratory tests and imaging</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-800 mb-2">May Not Be Covered:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Newer, expensive chemotherapy drugs</li>
                      <li>• Some targeted therapy medications</li>
                      <li>• Private room accommodations</li>
                      <li>• Transportation costs</li>
                      <li>• Nutritional supplements</li>
                    </ul>
                  </div>
                  <Button className="w-full">
                    Learn More About NHIS
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              {/* Private Insurance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Building2 className="h-5 w-5 text-blue-500" />
                    <span>Private Health Insurance</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2">Benefits:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• More comprehensive coverage</li>
                      <li>• Shorter waiting times</li>
                      <li>• Private room options</li>
                      <li>• Broader drug coverage</li>
                      <li>• International treatment options</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Types Available:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Individual health insurance</li>
                      <li>• Employer-provided insurance</li>
                      <li>• International health insurance</li>
                      <li>• Group policies</li>
                    </ul>
                  </div>
                  <Button variant="outline" className="w-full">
                    Compare Insurance Options
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Financial Assistance */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-800">Financial Assistance Programs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2">Government Programs:</h4>
                    <ul className="space-y-1 text-sm text-blue-700">
                      <li>• District Assembly Common Fund</li>
                      <li>• MP's Common Fund health assistance</li>
                      <li>• Ministry of Health cancer programs</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2">NGO Support:</h4>
                    <ul className="space-y-1 text-sm text-blue-700">
                      <li>• Ghana Cancer Society assistance</li>
                      <li>• International NGO programs</li>
                      <li>• Religious organization support</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2">Other Options:</h4>
                    <ul className="space-y-1 text-sm text-blue-700">
                      <li>• Hospital charity care programs</li>
                      <li>• Community fundraising</li>
                      <li>• Employer assistance programs</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Navigation Resources & Guides
              </h2>
              <p className="text-lg text-gray-600">
                Comprehensive guides and resources to help you navigate cancer care
              </p>
            </div>

            {isLoading ? (
              <div className="grid gap-6 md:grid-cols-2">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded"></div>
                        <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {resources?.results?.map((resource: NavigationResource) => (
                  <Card key={resource.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-2">{resource.title}</CardTitle>
                          <CardDescription>{resource.description}</CardDescription>
                        </div>
                        {resource.is_featured && (
                          <Badge className="bg-yellow-100 text-yellow-800">Featured</Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {resource.tags.slice(0, 3).map((tag, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-500">
                            Level: {resource.difficulty_level}
                          </div>
                          <Button size="sm">
                            Read Guide
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )) || (
                  <div className="col-span-2 text-center py-12">
                    <p className="text-gray-500">No navigation resources available at the moment.</p>
                  </div>
                )}
              </div>
            )}

            {/* Quick Links */}
            <Card className="bg-teal-50 border-teal-200">
              <CardHeader>
                <CardTitle className="text-teal-800">Quick Navigation Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <Button variant="outline" className="justify-start h-auto p-4">
                    <div className="text-left">
                      <div className="font-semibold">Find an Oncologist</div>
                      <div className="text-xs text-gray-500">Provider directory</div>
                    </div>
                  </Button>
                  <Button variant="outline" className="justify-start h-auto p-4">
                    <div className="text-left">
                      <div className="font-semibold">Clinical Trials</div>
                      <div className="text-xs text-gray-500">Research opportunities</div>
                    </div>
                  </Button>
                  <Button variant="outline" className="justify-start h-auto p-4">
                    <div className="text-left">
                      <div className="font-semibold">Support Groups</div>
                      <div className="text-xs text-gray-500">Connect with others</div>
                    </div>
                  </Button>
                  <Button variant="outline" className="justify-start h-auto p-4">
                    <div className="text-left">
                      <div className="font-semibold">Financial Aid</div>
                      <div className="text-xs text-gray-500">Assistance programs</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default NavigatingCancer;
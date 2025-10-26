import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, Eye, Clock, User, Tag, Star, BookOpen, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface EducationalResource {
  id: number;
  title: string;
  slug: string;
  description: string;
  resource_type: string;
  category_name: string;
  category_slug: string;
  target_audience: string[];
  difficulty_level: string;
  author: string;
  is_featured: boolean;
  published_at: string;
  tags: string[];
  view_count: number;
  like_count: number;
  reading_time: number;
  is_liked: boolean;
  is_bookmarked: boolean;
  external_url?: string;
  video_url?: string;
}

const DIFFICULTY_LABELS = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const AUDIENCE_LABELS = {
  patients: 'Patients',
  survivors: 'Survivors',
  caregivers: 'Caregivers',
  families: 'Families',
  healthcare_providers: 'Healthcare Providers',
  general: 'General Public',
};

// Featured cancer types with detailed information
const FEATURED_CANCER_TYPES = [
  {
    name: 'Breast Cancer',
    description: 'The most common cancer among women in Ghana. Early detection through screening saves lives.',
    prevalence: 'Most common in women',
    keyFacts: ['Affects 1 in 8 women', 'Highly treatable when caught early', 'Regular screening recommended'],
    color: 'pink',
    icon: '🎗️'
  },
  {
    name: 'Cervical Cancer',
    description: 'Highly preventable through HPV vaccination and regular screening.',
    prevalence: 'Leading cause of cancer death in women',
    keyFacts: ['Caused by HPV virus', 'Preventable with vaccination', 'Pap smears detect early changes'],
    color: 'teal',
    icon: '🔬'
  },
  {
    name: 'Prostate Cancer',
    description: 'Common among men over 50, especially in Ghana and across Africa.',
    prevalence: 'Most common cancer in men',
    keyFacts: ['Affects men over 50', 'Often grows slowly', 'PSA screening available'],
    color: 'blue',
    icon: '👨‍⚕️'
  },
  {
    name: 'Liver Cancer',
    description: 'Often linked to hepatitis B infection, which is common in Ghana.',
    prevalence: 'High incidence in Ghana',
    keyFacts: ['Linked to hepatitis B', 'Vaccination prevents hepatitis B', 'Early symptoms are subtle'],
    color: 'orange',
    icon: '🫀'
  },
  {
    name: 'Colorectal Cancer',
    description: 'Cancer of the colon or rectum, often preventable through screening.',
    prevalence: 'Increasing in urban areas',
    keyFacts: ['Often starts as polyps', 'Screening prevents cancer', 'Diet and lifestyle matter'],
    color: 'green',
    icon: '🩺'
  },
  {
    name: 'Lung Cancer',
    description: 'Strongly linked to smoking and air pollution exposure.',
    prevalence: 'Leading cancer killer worldwide',
    keyFacts: ['Smoking is main cause', 'Air pollution increases risk', 'Quitting smoking helps'],
    color: 'gray',
    icon: '🫁'
  }
];

export default function CancerTypes() {
  const [resources, setResources] = useState<EducationalResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAudience, setSelectedAudience] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  useEffect(() => {
    fetchCancerTypeResources();
  }, [searchQuery, selectedAudience, selectedDifficulty]);

  const fetchCancerTypeResources = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('category', 'cancer-types');
      if (searchQuery) params.append('search', searchQuery);
      if (selectedAudience) params.append('audience', selectedAudience);
      if (selectedDifficulty) params.append('difficulty', selectedDifficulty);

      const response = await fetch(`/api/content/resources/?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        const resourcesData = data.results || data;
        setResources(Array.isArray(resourcesData) ? resourcesData : []);
      } else {
        setResources([]);
      }
    } catch (error) {
      console.error('Error fetching cancer type resources:', error);
      setResources([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedAudience('');
    setSelectedDifficulty('');
  };

  const ResourceCard = ({ resource }: { resource: EducationalResource }) => (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg leading-tight mb-2">
              <Link 
                to={`/education/${resource.slug}`}
                className="hover:text-blue-600 transition-colors"
              >
                {resource.title}
              </Link>
            </CardTitle>
            <CardDescription className="text-sm">
              {resource.description}
            </CardDescription>
          </div>
          {resource.is_featured && (
            <Star className="h-4 w-4 text-yellow-500 fill-current flex-shrink-0" />
          )}
        </div>
        
        <div className="flex flex-wrap gap-2 mt-3">
          <Badge variant="secondary" className="text-xs">
            Guide
          </Badge>
          <Badge variant="outline" className="text-xs">
            {DIFFICULTY_LABELS[resource.difficulty_level as keyof typeof DIFFICULTY_LABELS]}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              <span>{resource.view_count}</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-3 w-3" />
              <span>{resource.like_count}</span>
            </div>
            {resource.reading_time > 0 && (
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{resource.reading_time} min</span>
              </div>
            )}
          </div>
        </div>
        
        {resource.author && (
          <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
            <User className="h-3 w-3" />
            <span>{resource.author}</span>
          </div>
        )}
        
        {Array.isArray(resource.tags) && resource.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {resource.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                <Tag className="h-2 w-2 mr-1" />
                {tag}
              </Badge>
            ))}
            {resource.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{resource.tags.length - 3} more
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );

  const CancerTypeCard = ({ cancerType }: { cancerType: typeof FEATURED_CANCER_TYPES[0] }) => (
    <Card className="h-full hover:shadow-lg transition-shadow border-l-4" 
          style={{ borderLeftColor: `var(--${cancerType.color}-500, #6b7280)` }}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <span className="text-2xl">{cancerType.icon}</span>
          <div>
            <h3 className="text-lg font-semibold">{cancerType.name}</h3>
            <p className="text-sm text-gray-600 font-normal">{cancerType.prevalence}</p>
          </div>
        </CardTitle>
        <CardDescription className="mt-2">
          {cancerType.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Key Facts:</h4>
            <ul className="space-y-1">
              {cancerType.keyFacts.map((fact, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => setSearchQuery(cancerType.name)}
          >
            Learn More
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Explore Cancer Types
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn about different types of cancer, their symptoms, risk factors, and treatment options. 
              Information specifically tailored for patients and families in Ghana.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured Cancer Types */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Common Cancer Types in Ghana</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These are the most prevalent cancer types affecting people in Ghana. Click on any type to learn more about symptoms, prevention, and treatment options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {FEATURED_CANCER_TYPES.map((cancerType) => (
              <CancerTypeCard key={cancerType.name} cancerType={cancerType} />
            ))}
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Find Detailed Information
              </CardTitle>
              <CardDescription>
                Search for specific cancer types or filter by audience and difficulty level
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSearch} className="flex gap-2">
                <Input
                  placeholder="Search cancer types..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit">Search</Button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select value={selectedAudience || "all"} onValueChange={(value) => setSelectedAudience(value === "all" ? "" : value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Target Audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Audiences</SelectItem>
                    {Object.entries(AUDIENCE_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedDifficulty || "all"} onValueChange={(value) => setSelectedDifficulty(value === "all" ? "" : value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Difficulty Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    {Object.entries(DIFFICULTY_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {(searchQuery || selectedAudience || selectedDifficulty) && (
                <Button variant="outline" onClick={clearFilters} className="w-full">
                  Clear All Filters
                </Button>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Detailed Resources */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Detailed Cancer Information</h2>
            <Link to="/education?category=cancer-types">
              <Button variant="outline">
                View All Resources
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading cancer type information...</p>
            </div>
          ) : resources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchQuery ? 'No matching resources found' : 'Cancer type resources coming soon'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {searchQuery 
                    ? 'Try adjusting your search terms or browse the featured cancer types above.'
                    : 'We are working on adding detailed information about each cancer type.'
                  }
                </p>
                {searchQuery && (
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Search
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </section>

        {/* Additional Resources */}
        <section className="mt-12 bg-blue-50 rounded-lg p-8">
          <div className="text-center">
            <Activity className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Need More Information?</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Explore our comprehensive education resources, connect with others in our community forums, 
              or find local support services in Ghana.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/education">
                <Button className="w-full sm:w-auto">
                  Browse All Resources
                </Button>
              </Link>
              <Link to="/forums">
                <Button variant="outline" className="w-full sm:w-auto">
                  Join Community Forums
                </Button>
              </Link>
              <Link to="/local-support">
                <Button variant="outline" className="w-full sm:w-auto">
                  Find Local Support
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
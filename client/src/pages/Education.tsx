import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, BookOpen, Heart, Eye, Star, Clock, User, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ResourceCategory {
  id: number;
  name: string;
  description: string;
  slug: string;
  icon: string;
  color: string;
  resource_count: number;
  subcategories: ResourceCategory[];
}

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

const RESOURCE_TYPE_LABELS = {
  article: 'Article',
  guide: 'Guide',
  factsheet: 'Fact Sheet',
  video: 'Video',
  infographic: 'Infographic',
  checklist: 'Checklist',
  worksheet: 'Worksheet',
  external_link: 'External Link',
};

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

export default function Education() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<ResourceCategory[]>([]);
  const [resources, setResources] = useState<EducationalResource[]>([]);
  const [featuredResources, setFeaturedResources] = useState<EducationalResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  const [selectedAudience, setSelectedAudience] = useState(searchParams.get('audience') || '');
  const [selectedDifficulty, setSelectedDifficulty] = useState(searchParams.get('difficulty') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'recent');

  useEffect(() => {
    fetchCategories();
    fetchFeaturedResources();
    fetchResources();
  }, []);

  useEffect(() => {
    fetchResources();
  }, [searchQuery, selectedCategory, selectedType, selectedAudience, selectedDifficulty, sortBy]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/content/categories/');
      if (response.ok) {
        const data = await response.json();
        setCategories(Array.isArray(data) ? data : []);
      } else {
        setCategories([]);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]);
    }
  };

  const fetchFeaturedResources = async () => {
    try {
      const response = await fetch('/api/content/resources/featured/');
      if (response.ok) {
        const data = await response.json();
        setFeaturedResources(Array.isArray(data) ? data : []);
      } else {
        setFeaturedResources([]);
      }
    } catch (error) {
      console.error('Error fetching featured resources:', error);
      setFeaturedResources([]);
    }
  };

  const fetchResources = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedType) params.append('type', selectedType);
      if (selectedAudience) params.append('audience', selectedAudience);
      if (selectedDifficulty) params.append('difficulty', selectedDifficulty);
      if (sortBy) params.append('ordering', sortBy);

      const response = await fetch(`/api/content/resources/?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        const resourcesData = data.results || data;
        setResources(Array.isArray(resourcesData) ? resourcesData : []);
      } else {
        setResources([]);
      }
    } catch (error) {
      console.error('Error fetching resources:', error);
      setResources([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateSearchParams({ search: searchQuery });
  };

  const updateSearchParams = (updates: Record<string, string>) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedType('');
    setSelectedAudience('');
    setSelectedDifficulty('');
    setSortBy('recent');
    setSearchParams(new URLSearchParams());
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
            {RESOURCE_TYPE_LABELS[resource.resource_type as keyof typeof RESOURCE_TYPE_LABELS]}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {DIFFICULTY_LABELS[resource.difficulty_level as keyof typeof DIFFICULTY_LABELS]}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {resource.category_name}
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Education & Resources
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access comprehensive, reliable information about cancer prevention, treatment, 
              and support resources specifically tailored for Ghana.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="browse" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="browse">Browse Resources</TabsTrigger>
            <TabsTrigger value="categories">By Category</TabsTrigger>
            <TabsTrigger value="featured">Featured</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Search & Filter Resources
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleSearch} className="flex gap-2">
                  <Input
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit">Search</Button>
                </form>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Select value={selectedCategory || "all"} onValueChange={(value) => setSelectedCategory(value === "all" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {Array.isArray(categories) && categories.map((category) => (
                        <SelectItem key={category.slug} value={category.slug}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedType || "all"} onValueChange={(value) => setSelectedType(value === "all" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Resource Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {Object.entries(RESOURCE_TYPE_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedAudience || "all"} onValueChange={(value) => setSelectedAudience(value === "all" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Audience" />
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

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Most Recent</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="title">Title A-Z</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {(searchQuery || selectedCategory || selectedType || selectedAudience || selectedDifficulty) && (
                  <Button variant="outline" onClick={clearFilters} className="w-full">
                    Clear All Filters
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Resources Grid */}
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading resources...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.isArray(resources) && resources.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
            )}

            {!loading && resources.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or browse by category.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.isArray(categories) && categories.map((category) => (
                <Card key={category.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className={`p-2 rounded-lg bg-${category.color}-100`}>
                        <BookOpen className={`h-5 w-5 text-${category.color}-600`} />
                      </div>
                      {category.name}
                    </CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        {category.resource_count} resources
                      </span>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setSelectedCategory(category.slug);
                          updateSearchParams({ category: category.slug });
                        }}
                      >
                        Browse
                      </Button>
                    </div>
                    
                    {Array.isArray(category.subcategories) && category.subcategories.length > 0 && (
                      <div className="mt-4 space-y-2">
                        <p className="text-sm font-medium text-gray-700">Subcategories:</p>
                        <div className="flex flex-wrap gap-1">
                          {category.subcategories.map((sub) => (
                            <Badge key={sub.id} variant="outline" className="text-xs">
                              {sub.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="featured" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured Resources</h2>
              <p className="text-gray-600">
                Our most important and popular resources, carefully selected by our medical team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.isArray(featuredResources) && featuredResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
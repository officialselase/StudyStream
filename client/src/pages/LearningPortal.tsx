import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, BookOpen, Play, Download, Clock, Users, Star, 
  GraduationCap, FileText, Video, CheckSquare, Award,
  Filter, Grid, List, ChevronRight, User, Eye, Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

interface LearningCourse {
  id: number;
  title: string;
  slug: string;
  description: string;
  level: string;
  duration_hours: number;
  category_name: string;
  instructor_name: string;
  thumbnail_url?: string;
  is_featured: boolean;
  is_free: boolean;
  enrollment_count: number;
  average_rating: number;
  completion_rate: number;
  is_enrolled: boolean;
  user_progress: number;
  total_modules: number;
  total_lessons: number;
  published_at: string;
}

interface LearningMaterial {
  id: number;
  title: string;
  slug: string;
  description: string;
  material_type: string;
  category_name: string;
  course_title?: string;
  tags: string[];
  target_audience: string[];
  file_url?: string;
  external_url?: string;
  preview_image_url?: string;
  file_size_display?: string;
  language: string;
  is_featured: boolean;
  requires_enrollment: boolean;
  download_count: number;
  view_count: number;
  created_at: string;
}

interface ResourceCategory {
  id: number;
  name: string;
  description: string;
  slug: string;
  icon: string;
  color: string;
  resource_count: number;
}

const LEVEL_LABELS = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  professional: 'Professional',
};

const MATERIAL_TYPE_LABELS = {
  pdf: 'PDF Document',
  worksheet: 'Worksheet',
  checklist: 'Checklist',
  infographic: 'Infographic',
  presentation: 'Presentation',
  audio: 'Audio File',
  video: 'Video File',
  interactive: 'Interactive Tool',
};

const MATERIAL_TYPE_ICONS = {
  pdf: FileText,
  worksheet: FileText,
  checklist: CheckSquare,
  infographic: FileText,
  presentation: FileText,
  audio: Play,
  video: Video,
  interactive: GraduationCap,
};

export default function LearningPortal() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState<LearningCourse[]>([]);
  const [materials, setMaterials] = useState<LearningMaterial[]>([]);
  const [categories, setCategories] = useState<ResourceCategory[]>([]);
  const [featuredCourses, setFeaturedCourses] = useState<LearningCourse[]>([]);
  const [featuredMaterials, setFeaturedMaterials] = useState<LearningMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedLevel, setSelectedLevel] = useState(searchParams.get('level') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (activeTab === 'courses') {
      fetchCourses();
    } else if (activeTab === 'materials') {
      fetchMaterials();
    }
  }, [activeTab, searchQuery, selectedCategory, selectedLevel, selectedType, sortBy]);

  const fetchInitialData = async () => {
    try {
      const [categoriesRes, featuredCoursesRes, featuredMaterialsRes] = await Promise.all([
        fetch('/api/content/categories/'),
        fetch('/api/learning/courses/featured/'),
        fetch('/api/learning/materials/featured/')
      ]);

      if (categoriesRes.ok) {
        const categoriesData = await categoriesRes.json();
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      }

      if (featuredCoursesRes.ok) {
        const featuredCoursesData = await featuredCoursesRes.json();
        setFeaturedCourses(Array.isArray(featuredCoursesData) ? featuredCoursesData : []);
      }

      if (featuredMaterialsRes.ok) {
        const featuredMaterialsData = await featuredMaterialsRes.json();
        setFeaturedMaterials(Array.isArray(featuredMaterialsData) ? featuredMaterialsData : []);
      }
    } catch (error) {
      console.error('Error fetching initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedLevel) params.append('level', selectedLevel);
      if (sortBy) params.append('ordering', sortBy);

      const response = await fetch(`/api/learning/courses/?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        const coursesData = data.results || data;
        setCourses(Array.isArray(coursesData) ? coursesData : []);
      } else {
        setCourses([]);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedType) params.append('type', selectedType);
      if (sortBy) params.append('ordering', sortBy);

      const response = await fetch(`/api/learning/materials/?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        const materialsData = data.results || data;
        setMaterials(Array.isArray(materialsData) ? materialsData : []);
      } else {
        setMaterials([]);
      }
    } catch (error) {
      console.error('Error fetching materials:', error);
      setMaterials([]);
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
    setSelectedLevel('');
    setSelectedType('');
    setSortBy('featured');
    setSearchParams(new URLSearchParams());
  };

  const CourseCard = ({ course }: { course: LearningCourse }) => (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg leading-tight mb-2">
              <Link 
                to={`/learning-portal/courses/${course.slug}`}
                className="hover:text-blue-600 transition-colors"
              >
                {course.title}
              </Link>
            </CardTitle>
            <CardDescription className="text-sm">
              {course.description}
            </CardDescription>
          </div>
          {course.is_featured && (
            <Star className="h-4 w-4 text-yellow-500 fill-current flex-shrink-0" />
          )}
        </div>
        
        <div className="flex flex-wrap gap-2 mt-3">
          <Badge variant="secondary" className="text-xs">
            {LEVEL_LABELS[course.level as keyof typeof LEVEL_LABELS]}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {course.category_name}
          </Badge>
          {course.is_free && (
            <Badge variant="outline" className="text-xs text-green-600">
              Free
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{course.duration_hours}h</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              <span>{course.enrollment_count}</span>
            </div>
            {course.average_rating > 0 && (
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 text-yellow-500" />
                <span>{course.average_rating.toFixed(1)}</span>
              </div>
            )}
          </div>
          
          {course.instructor_name && (
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <User className="h-3 w-3" />
              <span>{course.instructor_name}</span>
            </div>
          )}
          
          {course.is_enrolled && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Progress</span>
                <span>{course.user_progress}%</span>
              </div>
              <Progress value={course.user_progress} className="h-2" />
            </div>
          )}
          
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{course.total_modules} modules</span>
            <span>{course.total_lessons} lessons</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const MaterialCard = ({ material }: { material: LearningMaterial }) => {
    const IconComponent = MATERIAL_TYPE_ICONS[material.material_type as keyof typeof MATERIAL_TYPE_ICONS] || FileText;
    
    return (
      <Card className="h-full hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <IconComponent className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg leading-tight mb-2">
                <Link 
                  to={`/learning-portal/materials/${material.slug}`}
                  className="hover:text-blue-600 transition-colors"
                >
                  {material.title}
                </Link>
              </CardTitle>
              <CardDescription className="text-sm">
                {material.description}
              </CardDescription>
            </div>
            {material.is_featured && (
              <Star className="h-4 w-4 text-yellow-500 fill-current flex-shrink-0" />
            )}
          </div>
          
          <div className="flex flex-wrap gap-2 mt-3">
            <Badge variant="secondary" className="text-xs">
              {MATERIAL_TYPE_LABELS[material.material_type as keyof typeof MATERIAL_TYPE_LABELS]}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {material.category_name}
            </Badge>
            {material.requires_enrollment && (
              <Badge variant="outline" className="text-xs text-orange-600">
                Enrollment Required
              </Badge>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Download className="h-3 w-3" />
                  <span>{material.download_count}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  <span>{material.view_count}</span>
                </div>
              </div>
              {material.file_size_display && (
                <span className="text-xs">{material.file_size_display}</span>
              )}
            </div>
            
            {material.course_title && (
              <div className="text-sm text-gray-600">
                <span className="font-medium">Course:</span> {material.course_title}
              </div>
            )}
            
            {Array.isArray(material.tags) && material.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {material.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {material.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{material.tags.length - 3} more
                  </Badge>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Oncology Learning Portal
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive educational courses and materials for healthcare professionals, 
              patients, and caregivers in Ghana's cancer care community.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="materials">Materials</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Featured Courses */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Featured Courses</h2>
                <Button 
                  variant="outline" 
                  onClick={() => setActiveTab('courses')}
                  className="flex items-center gap-2"
                >
                  View All Courses
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredCourses.slice(0, 6).map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </section>

            {/* Featured Materials */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Featured Materials</h2>
                <Button 
                  variant="outline" 
                  onClick={() => setActiveTab('materials')}
                  className="flex items-center gap-2"
                >
                  View All Materials
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredMaterials.slice(0, 6).map((material) => (
                  <MaterialCard key={material.id} material={material} />
                ))}
              </div>
            </section>

            {/* Quick Stats */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <GraduationCap className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{featuredCourses.length}</div>
                  <div className="text-sm text-gray-600">Featured Courses</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <FileText className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{featuredMaterials.length}</div>
                  <div className="text-sm text-gray-600">Learning Materials</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <BookOpen className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{categories.length}</div>
                  <div className="text-sm text-gray-600">Categories</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <Award className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">Free</div>
                  <div className="text-sm text-gray-600">Access</div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Search & Filter Courses
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleSearch} className="flex gap-2">
                  <Input
                    placeholder="Search courses..."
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
                      {categories.map((category) => (
                        <SelectItem key={category.slug} value={category.slug}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedLevel || "all"} onValueChange={(value) => setSelectedLevel(value === "all" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      {Object.entries(LEVEL_LABELS).map(([key, label]) => (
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
                      <SelectItem value="featured">Featured First</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="recent">Most Recent</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="title">Title A-Z</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex gap-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {(searchQuery || selectedCategory || selectedLevel) && (
                  <Button variant="outline" onClick={clearFilters} className="w-full">
                    Clear All Filters
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Courses Grid */}
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading courses...</p>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}

            {!loading && courses.length === 0 && (
              <div className="text-center py-12">
                <GraduationCap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or browse by category.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="materials" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Search & Filter Materials
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleSearch} className="flex gap-2">
                  <Input
                    placeholder="Search materials..."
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
                      {categories.map((category) => (
                        <SelectItem key={category.slug} value={category.slug}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedType || "all"} onValueChange={(value) => setSelectedType(value === "all" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Material Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {Object.entries(MATERIAL_TYPE_LABELS).map(([key, label]) => (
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
                      <SelectItem value="featured">Featured First</SelectItem>
                      <SelectItem value="popular">Most Downloaded</SelectItem>
                      <SelectItem value="recent">Most Recent</SelectItem>
                      <SelectItem value="title">Title A-Z</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex gap-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {(searchQuery || selectedCategory || selectedType) && (
                  <Button variant="outline" onClick={clearFilters} className="w-full">
                    Clear All Filters
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Materials Grid */}
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading materials...</p>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
                {materials.map((material) => (
                  <MaterialCard key={material.id} material={material} />
                ))}
              </div>
            )}

            {!loading && materials.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No materials found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or browse by category.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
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
                          setActiveTab('courses');
                        }}
                      >
                        Browse
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
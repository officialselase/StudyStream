import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Users, 
  Brain, 
  Phone, 
  BookOpen, 
  Calendar,
  MessageCircle,
  Shield,
  Lightbulb,
  CheckCircle,
  ArrowRight,
  Star,
  Clock,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface EducationalResource {
  id: number;
  title: string;
  slug: string;
  description: string;
  resource_type: string;
  category_name: string;
  author: string;
  reading_time: number;
  view_count: number;
  like_count: number;
  tags: string[];
  is_featured: boolean;
}

const copingStrategies = [
  {
    icon: Brain,
    title: "Managing Emotions",
    description: "Learn healthy ways to process fear, anxiety, anger, and sadness",
    tips: [
      "Acknowledge your feelings - they are valid and normal",
      "Practice mindfulness and meditation techniques",
      "Keep a journal to express your thoughts",
      "Consider professional counseling or therapy"
    ]
  },
  {
    icon: Users,
    title: "Building Support Networks",
    description: "Connect with others who understand your journey",
    tips: [
      "Join cancer support groups in your community",
      "Connect with online cancer communities",
      "Lean on family and friends for emotional support",
      "Consider peer mentorship programs"
    ]
  },
  {
    icon: Heart,
    title: "Self-Care Practices",
    description: "Prioritize your physical and mental well-being",
    tips: [
      "Maintain a regular sleep schedule",
      "Eat nutritious meals when possible",
      "Engage in gentle exercise as approved by your doctor",
      "Practice relaxation techniques like deep breathing"
    ]
  },
  {
    icon: Calendar,
    title: "Managing Daily Life",
    description: "Practical strategies for maintaining routines and responsibilities",
    tips: [
      "Create flexible daily routines",
      "Ask for help with household tasks",
      "Prioritize important activities and let go of others",
      "Plan for treatment days and recovery time"
    ]
  }
];

const practicalGuidance = [
  {
    icon: Phone,
    title: "Communication",
    items: [
      "How to talk to family and friends about your diagnosis",
      "Discussing cancer with children",
      "Communicating with your healthcare team",
      "Setting boundaries with well-meaning but overwhelming support"
    ]
  },
  {
    icon: Shield,
    title: "Managing Treatment Side Effects",
    items: [
      "Dealing with fatigue and low energy",
      "Managing nausea and appetite changes",
      "Coping with hair loss and body image changes",
      "Handling pain and discomfort"
    ]
  },
  {
    icon: Lightbulb,
    title: "Making Decisions",
    items: [
      "Understanding treatment options",
      "Getting second opinions",
      "Advance care planning",
      "Making informed choices about your care"
    ]
  },
  {
    icon: MessageCircle,
    title: "Workplace & Finances",
    items: [
      "Talking to your employer about cancer",
      "Understanding your rights and benefits",
      "Managing medical expenses",
      "Planning for time off work"
    ]
  }
];

const ghanaSpecificResources = [
  {
    title: "Ghana Cancer Society",
    description: "National organization providing support and advocacy",
    contact: "Contact: +233 302 665 009",
    services: ["Support groups", "Educational programs", "Advocacy"]
  },
  {
    title: "Korle-Bu Teaching Hospital Cancer Centre",
    description: "Comprehensive cancer care and support services",
    contact: "Location: Accra",
    services: ["Medical treatment", "Counseling", "Support groups"]
  },
  {
    title: "Peace and Love Hospital",
    description: "Cancer treatment and patient support",
    contact: "Location: Accra",
    services: ["Treatment", "Patient navigation", "Family support"]
  },
  {
    title: "Hope for Future Generations",
    description: "NGO supporting cancer patients and families",
    contact: "Focus: Childhood cancers",
    services: ["Financial assistance", "Family support", "Advocacy"]
  }
];

export default function CopingWithCancer() {
  const [relatedResources, setRelatedResources] = useState<EducationalResource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRelatedResources();
  }, []);

  const fetchRelatedResources = async () => {
    try {
      const response = await fetch('/api/content/resources/?category=living-with-cancer&type=guide');
      if (response.ok) {
        const data = await response.json();
        const resourcesData = data.results || data;
        setRelatedResources(Array.isArray(resourcesData) ? resourcesData.slice(0, 6) : []);
      }
    } catch (error) {
      console.error('Error fetching related resources:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Coping with Cancer
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Emotional and practical guidance to help you navigate your cancer journey with strength, 
              hope, and the support you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <MessageCircle className="mr-2 h-5 w-5" />
                Join Support Groups
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Phone className="mr-2 h-5 w-5" />
                Get Immediate Help
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Crisis Support Alert */}
        <Alert className="mb-8 border-red-200 bg-red-50">
          <Phone className="h-4 w-4" />
          <AlertDescription className="text-red-800">
            <strong>Need immediate support?</strong> If you're experiencing thoughts of self-harm or need crisis support, 
            contact the Ghana National Ambulance Service at <strong>193</strong> or your nearest hospital emergency department.
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="emotional" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="emotional">Emotional Support</TabsTrigger>
            <TabsTrigger value="practical">Practical Guidance</TabsTrigger>
            <TabsTrigger value="resources">Local Resources</TabsTrigger>
            <TabsTrigger value="tools">Tools & Resources</TabsTrigger>
          </TabsList>

          <TabsContent value="emotional" className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Emotional Support & Coping Strategies
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Cancer affects not just your body, but your emotions, relationships, and daily life. 
                These strategies can help you cope with the emotional challenges.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {copingStrategies.map((strategy, index) => (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <strategy.icon className="h-6 w-6 text-blue-600" />
                      </div>
                      {strategy.title}
                    </CardTitle>
                    <CardDescription>{strategy.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {strategy.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Common Emotions Section */}
            <Card className="mt-12">
              <CardHeader>
                <CardTitle className="text-2xl">Understanding Common Emotions</CardTitle>
                <CardDescription>
                  It's normal to experience a wide range of emotions during your cancer journey. 
                  Here are some common feelings and ways to cope:
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-red-600">Fear & Anxiety</h4>
                    <p className="text-sm text-gray-600">
                      Fear about the future, treatment, or death is normal. Practice deep breathing, 
                      talk to your healthcare team about concerns, and consider anxiety management techniques.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-blue-600">Sadness & Grief</h4>
                    <p className="text-sm text-gray-600">
                      Grieving the loss of your previous life is natural. Allow yourself to feel sad, 
                      seek support from loved ones, and consider professional counseling.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-orange-600">Anger & Frustration</h4>
                    <p className="text-sm text-gray-600">
                      Feeling angry about your diagnosis or situation is common. Find healthy outlets 
                      like exercise, journaling, or talking to a counselor.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-purple-600">Guilt & Shame</h4>
                    <p className="text-sm text-gray-600">
                      You may feel guilty about being a burden or ashamed of body changes. 
                      Remember that cancer is not your fault, and seeking help shows strength.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-green-600">Hope & Determination</h4>
                    <p className="text-sm text-gray-600">
                      Maintaining hope is important for healing. Set small goals, celebrate victories, 
                      and focus on what you can control.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-indigo-600">Isolation & Loneliness</h4>
                    <p className="text-sm text-gray-600">
                      Feeling alone is common, even when surrounded by people. Connect with others 
                      who understand, join support groups, and maintain social connections.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="practical" className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Practical Guidance for Daily Life
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Managing the practical aspects of life with cancer can feel overwhelming. 
                These guides will help you navigate common challenges.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {practicalGuidance.map((guide, index) => (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <guide.icon className="h-6 w-6 text-green-600" />
                      </div>
                      {guide.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {guide.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-2">
                          <ArrowRight className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Tips Section */}
            <Card className="mt-12">
              <CardHeader>
                <CardTitle className="text-2xl">Quick Daily Coping Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    "Start each day with one small, achievable goal",
                    "Keep a 'good things' journal to focus on positives",
                    "Create a comfort kit with items that bring you peace",
                    "Establish a simple morning routine you can maintain",
                    "Ask for specific help rather than saying 'I'm fine'",
                    "Give yourself permission to have bad days",
                    "Stay connected with friends through texts or calls",
                    "Find activities that bring you joy and energy",
                    "Practice saying 'no' to things that drain you"
                  ].map((tip, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                      <Lightbulb className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{tip}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Support Resources in Ghana
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Connect with local organizations, support groups, and services 
                specifically available in Ghana.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ghanaSpecificResources.map((resource, index) => (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                    <CardDescription>{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-3">{resource.contact}</p>
                    <div className="flex flex-wrap gap-2">
                      {resource.services.map((service, serviceIndex) => (
                        <Badge key={serviceIndex} variant="secondary" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Emergency Contacts */}
            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-800 flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Emergency & Crisis Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-red-700 mb-2">Medical Emergency</h4>
                    <p className="text-sm text-red-600">Ghana National Ambulance Service: <strong>193</strong></p>
                    <p className="text-sm text-red-600">Police Emergency: <strong>191</strong></p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-700 mb-2">Mental Health Crisis</h4>
                    <p className="text-sm text-red-600">Accra Psychiatric Hospital: <strong>+233 302 773 221</strong></p>
                    <p className="text-sm text-red-600">Mental Health Authority Helpline: <strong>+233 244 846 701</strong></p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Online Communities */}
            <Card>
              <CardHeader>
                <CardTitle>Online Support Communities</CardTitle>
                <CardDescription>
                  Connect with others online when in-person meetings aren't possible
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium">Hope Connect Ghana Forums</h4>
                      <p className="text-sm text-gray-600">Local cancer support community</p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/forums">Join Now</Link>
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium">AI Support Assistant</h4>
                      <p className="text-sm text-gray-600">24/7 emotional and informational support</p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/ai-assistant">Chat Now</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tools" className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Helpful Tools & Resources
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Educational materials, worksheets, and tools to support your coping journey.
              </p>
            </div>

            {/* Related Resources */}
            {!loading && relatedResources.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Educational Resources</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedResources.map((resource) => (
                    <Card key={resource.id} className="h-full hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle className="text-lg leading-tight">
                            <Link 
                              to={`/education/${resource.slug}`}
                              className="hover:text-blue-600 transition-colors"
                            >
                              {resource.title}
                            </Link>
                          </CardTitle>
                          {resource.is_featured && (
                            <Star className="h-4 w-4 text-yellow-500 fill-current flex-shrink-0" />
                          )}
                        </div>
                        <CardDescription className="text-sm">
                          {resource.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{resource.reading_time} min read</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            <span>{resource.author}</span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full" asChild>
                          <Link to={`/education/${resource.slug}`}>
                            Read More
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Tools */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                    Mood Tracking
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Track your daily mood and energy levels to identify patterns and share with your healthcare team.
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    Download Mood Tracker
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-green-600" />
                    Treatment Planner
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Organize your appointments, medications, and treatment schedule in one place.
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    Get Planner Template
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-purple-600" />
                    Communication Guide
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Scripts and tips for difficult conversations with family, friends, and healthcare providers.
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Guide
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Call to Action */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-blue-900 mb-2">
                    Need More Personalized Support?
                  </h3>
                  <p className="text-blue-700 mb-4">
                    Our support team is here to help you find the resources and support that work best for your situation.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Phone className="mr-2 h-4 w-4" />
                      Contact Support Team
                    </Button>
                    <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white" asChild>
                      <Link to="/forums">
                        <Users className="mr-2 h-4 w-4" />
                        Join Community Forums
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
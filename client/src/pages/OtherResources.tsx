import { 
  ExternalLink, 
  Phone, 
  Globe, 
  BookOpen, 
  Heart, 
  Users, 
  MapPin, 
  Calendar, 
  FileText, 
  Video, 
  Headphones,
  MessageCircle,
  Shield,
  Info,
  ArrowRight,
  Download,
  Mail,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const OtherResources = () => {
  const nationalResources = [
    {
      category: "Government Health Services",
      resources: [
        {
          title: "Ghana Health Service",
          description: "Official government health service providing cancer care information and hospital directories.",
          url: "https://ghs.gov.gh",
          type: "website",
          availability: "24/7 online",
          languages: ["English"]
        },
        {
          title: "Ministry of Health Ghana",
          description: "National health policies, cancer prevention programs, and public health initiatives.",
          url: "https://moh.gov.gh",
          type: "website",
          availability: "Business hours",
          languages: ["English"]
        },
        {
          title: "National Health Insurance Scheme",
          description: "Information about cancer treatment coverage and insurance benefits.",
          url: "https://nhis.gov.gh",
          type: "website",
          availability: "24/7 online",
          languages: ["English"]
        }
      ]
    },
    {
      category: "Major Cancer Treatment Centers",
      resources: [
        {
          title: "Korle-Bu Teaching Hospital - Oncology Unit",
          description: "Ghana's premier cancer treatment facility with comprehensive oncology services.",
          url: "tel:+233-30-2665401",
          type: "hospital",
          availability: "24/7 emergency",
          languages: ["English", "Twi", "Ga"]
        },
        {
          title: "Komfo Anokye Teaching Hospital - Cancer Center",
          description: "Leading cancer treatment center serving northern Ghana with modern facilities.",
          url: "tel:+233-32-2022308",
          type: "hospital",
          availability: "24/7 emergency",
          languages: ["English", "Twi", "Asante"]
        },
        {
          title: "37 Military Hospital - Oncology Department",
          description: "Military hospital with specialized cancer care and treatment services.",
          url: "tel:+233-30-2776111",
          type: "hospital",
          availability: "24/7 emergency",
          languages: ["English"]
        }
      ]
    }
  ];

  const internationalResources = [
    {
      category: "Global Cancer Organizations",
      resources: [
        {
          title: "World Health Organization - Cancer",
          description: "Global cancer statistics, prevention guidelines, and treatment protocols.",
          url: "https://www.who.int/health-topics/cancer",
          type: "website",
          availability: "24/7 online",
          languages: ["English", "French", "Arabic"]
        },
        {
          title: "International Agency for Research on Cancer",
          description: "Leading international cancer research organization with prevention resources.",
          url: "https://www.iarc.who.int",
          type: "website",
          availability: "24/7 online",
          languages: ["English", "French"]
        },
        {
          title: "Union for International Cancer Control",
          description: "Global cancer advocacy and awareness programs.",
          url: "https://www.uicc.org",
          type: "website",
          availability: "24/7 online",
          languages: ["English", "French", "Spanish"]
        }
      ]
    },
    {
      category: "International Support Networks",
      resources: [
        {
          title: "Cancer Support Community",
          description: "Global network providing emotional support and educational resources.",
          url: "https://www.cancersupportcommunity.org",
          type: "website",
          availability: "24/7 online",
          languages: ["English", "Spanish"]
        },
        {
          title: "Macmillan Cancer Support",
          description: "UK-based organization with comprehensive cancer support resources.",
          url: "https://www.macmillan.org.uk",
          type: "website",
          availability: "24/7 online",
          languages: ["English"]
        },
        {
          title: "American Cancer Society",
          description: "Extensive cancer information, research, and support resources.",
          url: "https://www.cancer.org",
          type: "website",
          availability: "24/7 online",
          languages: ["English", "Spanish"]
        }
      ]
    }
  ];

  const specializedResources = [
    {
      category: "Mental Health & Counseling",
      resources: [
        {
          title: "Ghana Psychology Association",
          description: "Directory of licensed psychologists and mental health professionals.",
          url: "https://ghanapsychology.org",
          type: "website",
          availability: "Business hours",
          languages: ["English"]
        },
        {
          title: "Mental Health Authority Ghana",
          description: "Government mental health services and crisis intervention resources.",
          url: "tel:+233-30-2684359",
          type: "phone",
          availability: "24/7 crisis line",
          languages: ["English", "Twi", "Ga"]
        },
        {
          title: "Kintampo Health Research Centre",
          description: "Research-based mental health support and counseling services.",
          url: "https://kintampo-hrc.org",
          type: "website",
          availability: "Business hours",
          languages: ["English"]
        }
      ]
    },
    {
      category: "Financial Assistance",
      resources: [
        {
          title: "Ghana Cancer Society",
          description: "Financial assistance programs for cancer patients and families.",
          url: "tel:+233-24-4567890",
          type: "phone",
          availability: "Business hours",
          languages: ["English", "Twi"]
        },
        {
          title: "Leukaemia & Lymphoma Society of Ghana",
          description: "Specialized support for blood cancer patients including financial aid.",
          url: "mailto:info@llsghana.org",
          type: "email",
          availability: "Business hours",
          languages: ["English"]
        },
        {
          title: "Children's Cancer Foundation Ghana",
          description: "Support specifically for children with cancer and their families.",
          url: "https://ccfghana.org",
          type: "website",
          availability: "Business hours",
          languages: ["English"]
        }
      ]
    },
    {
      category: "Nutrition & Wellness",
      resources: [
        {
          title: "Ghana Nutrition Association",
          description: "Nutritional guidance and dietary support for cancer patients.",
          url: "https://ghananutrition.org",
          type: "website",
          availability: "Business hours",
          languages: ["English"]
        },
        {
          title: "Wellness Centre Ghana",
          description: "Holistic wellness programs including yoga, meditation, and fitness.",
          url: "tel:+233-30-2123456",
          type: "phone",
          availability: "Business hours",
          languages: ["English"]
        },
        {
          title: "Traditional Medicine Practice Council",
          description: "Information about licensed traditional medicine practitioners.",
          url: "https://tmpcghana.org",
          type: "website",
          availability: "Business hours",
          languages: ["English", "Twi"]
        }
      ]
    }
  ];

  const emergencyResources = [
    {
      title: "National Emergency Services",
      number: "999",
      description: "Police, Fire, and Medical emergencies",
      availability: "24/7"
    },
    {
      title: "National Ambulance Service",
      number: "193",
      description: "Emergency medical transport and paramedic services",
      availability: "24/7"
    },
    {
      title: "Ghana Cancer Lifeline Crisis Line",
      number: "+233 20 123 4567",
      description: "Cancer-specific crisis support and emotional assistance",
      availability: "24/7"
    },
    {
      title: "Mental Health Crisis Helpline",
      number: "+233 24 XXX XXXX",
      description: "Immediate mental health crisis intervention",
      availability: "24/7"
    }
  ];

  const downloadableResources = [
    {
      title: "Cancer Prevention Guide for Ghana",
      description: "Comprehensive guide to cancer prevention tailored for Ghanaian lifestyle and diet.",
      format: "PDF",
      size: "2.5 MB",
      languages: ["English", "Twi"],
      downloadUrl: "/downloads/cancer-prevention-guide-ghana.pdf"
    },
    {
      title: "Understanding Cancer Treatment Options",
      description: "Patient-friendly explanation of different cancer treatments available in Ghana.",
      format: "PDF",
      size: "1.8 MB",
      languages: ["English"],
      downloadUrl: "/downloads/treatment-options-guide.pdf"
    },
    {
      title: "Caregiver Support Handbook",
      description: "Essential guide for family members and friends caring for cancer patients.",
      format: "PDF",
      size: "3.2 MB",
      languages: ["English", "Twi"],
      downloadUrl: "/downloads/caregiver-handbook.pdf"
    },
    {
      title: "Nutrition During Cancer Treatment",
      description: "Dietary guidelines and meal planning for cancer patients using local foods.",
      format: "PDF",
      size: "2.1 MB",
      languages: ["English"],
      downloadUrl: "/downloads/nutrition-guide.pdf"
    }
  ];

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'website': return Globe;
      case 'phone': return Phone;
      case 'email': return Mail;
      case 'hospital': return MapPin;
      default: return ExternalLink;
    }
  };

  const getResourceColor = (type: string) => {
    switch (type) {
      case 'website': return 'text-blue-600';
      case 'phone': return 'text-green-600';
      case 'email': return 'text-purple-600';
      case 'hospital': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const ResourceCard = ({ resource }: { resource: any }) => {
    const IconComponent = getResourceIcon(resource.type);
    const colorClass = getResourceColor(resource.type);
    
    return (
      <Card className="h-full hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg leading-tight mb-2 flex items-center gap-2">
                <IconComponent className={`h-5 w-5 ${colorClass}`} />
                {resource.title}
              </CardTitle>
              <CardDescription className="text-sm">
                {resource.description}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>{resource.availability}</span>
            </div>
            
            <div className="flex flex-wrap gap-1">
              {resource.languages.map((lang: string) => (
                <Badge key={lang} variant="outline" className="text-xs">
                  {lang}
                </Badge>
              ))}
            </div>
            
            <div className="pt-2">
              {resource.type === 'phone' ? (
                <a
                  href={resource.url}
                  className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
                >
                  <Phone className="h-4 w-4 mr-1" />
                  Call Now
                </a>
              ) : resource.type === 'email' ? (
                <a
                  href={resource.url}
                  className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium"
                >
                  <Mail className="h-4 w-4 mr-1" />
                  Send Email
                </a>
              ) : (
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Visit Website
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              )}
            </div>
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
            <div className="w-20 h-20 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Other Resources
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Additional support resources, organizations, and services to complement your cancer care journey. 
              Find specialized help, emergency contacts, and downloadable resources.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="national" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="national">National</TabsTrigger>
            <TabsTrigger value="international">International</TabsTrigger>
            <TabsTrigger value="specialized">Specialized</TabsTrigger>
            <TabsTrigger value="emergency">Emergency</TabsTrigger>
            <TabsTrigger value="downloads">Downloads</TabsTrigger>
          </TabsList>

          <TabsContent value="national" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">National Resources</h2>
              <p className="text-gray-600">
                Government services, major hospitals, and national organizations providing cancer support in Ghana.
              </p>
            </div>

            {nationalResources.map((category, categoryIndex) => (
              <div key={categoryIndex} className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.resources.map((resource, resourceIndex) => (
                    <ResourceCard key={resourceIndex} resource={resource} />
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="international" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">International Resources</h2>
              <p className="text-gray-600">
                Global cancer organizations, research institutions, and international support networks.
              </p>
            </div>

            {internationalResources.map((category, categoryIndex) => (
              <div key={categoryIndex} className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.resources.map((resource, resourceIndex) => (
                    <ResourceCard key={resourceIndex} resource={resource} />
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="specialized" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Specialized Support</h2>
              <p className="text-gray-600">
                Specialized services for mental health, financial assistance, nutrition, and complementary care.
              </p>
            </div>

            {specializedResources.map((category, categoryIndex) => (
              <div key={categoryIndex} className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.resources.map((resource, resourceIndex) => (
                    <ResourceCard key={resourceIndex} resource={resource} />
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="emergency" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Emergency Contacts</h2>
              <p className="text-gray-600">
                Important phone numbers for medical emergencies, crisis support, and immediate assistance.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <div className="flex items-center mb-4">
                <Shield className="h-6 w-6 text-red-600 mr-2" />
                <h3 className="text-lg font-semibold text-red-800">Emergency Notice</h3>
              </div>
              <p className="text-red-700">
                If you are experiencing a life-threatening emergency, call 999 immediately or go to your nearest hospital emergency room. 
                These resources are for support and information, not emergency medical care.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {emergencyResources.map((contact, index) => (
                <Card key={index} className="border-l-4 border-l-red-500">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Phone className="h-5 w-5 text-red-600" />
                      {contact.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <a
                        href={`tel:${contact.number}`}
                        className="text-2xl font-bold text-red-600 hover:text-red-700 block"
                      >
                        {contact.number}
                      </a>
                      <p className="text-gray-600">{contact.description}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="h-4 w-4" />
                        <span>{contact.availability}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="downloads" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Downloadable Resources</h2>
              <p className="text-gray-600">
                Free guides, handbooks, and educational materials you can download and keep for reference.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {downloadableResources.map((resource, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-blue-600" />
                      {resource.title}
                    </CardTitle>
                    <CardDescription>{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Format: {resource.format}</span>
                        <span>Size: {resource.size}</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {resource.languages.map((lang) => (
                          <Badge key={lang} variant="outline" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                      
                      <Button className="w-full" asChild>
                        <a href={resource.downloadUrl} download>
                          <Download className="h-4 w-4 mr-2" />
                          Download {resource.format}
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Additional Information */}
        <div className="mt-16 bg-blue-50 rounded-2xl p-8">
          <div className="text-center">
            <Info className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Need More Help?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team is here to help you connect with the right resources for your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link to="/contact" className="flex items-center">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contact Support
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/ai-assistant" className="flex items-center">
                  Ask AI Assistant
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherResources;
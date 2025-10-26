import { 
  Heart, 
  Users, 
  MessageCircle, 
  Bot, 
  Phone, 
  MapPin, 
  BookOpen, 
  Calendar, 
  Shield, 
  Clock, 
  Globe,
  ArrowRight,
  Stethoscope,
  UserCheck,
  HeartHandshake,
  Lightbulb
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const GetSupport = () => {
  const supportServices = [
    {
      icon: Users,
      title: "Online Community Forums",
      description: "Connect with fellow cancer patients, survivors, and caregivers in our safe, moderated community spaces.",
      features: [
        "General Cancer Support",
        "Breast Cancer Forum", 
        "Caregivers' Corner",
        "Survivor Stories",
        "Mental Health Support",
        "Ghana-Specific Support"
      ],
      link: "/online-community",
      buttonText: "Join Community",
      color: "primary",
      available: true
    },
    {
      icon: Bot,
      title: "AI Support Assistant",
      description: "Get instant, reliable answers to cancer-related questions from our AI assistant, available 24/7.",
      features: [
        "Cancer information and guidance",
        "Treatment option explanations",
        "Local resource recommendations",
        "Emotional support conversations",
        "Ghana-specific healthcare navigation"
      ],
      link: "/ai-assistant",
      buttonText: "Chat Now",
      color: "secondary",
      available: true
    },
    {
      icon: MapPin,
      title: "Local Support Locations",
      description: "Find cancer support services, hospitals, and healthcare providers in your area across Ghana.",
      features: [
        "Hospital and clinic directory",
        "Support group locations",
        "Specialist oncologist finder",
        "Regional resource centers",
        "Transportation assistance info"
      ],
      link: "/local-support",
      buttonText: "Find Locations",
      color: "green",
      available: true
    },
    {
      icon: Phone,
      title: "Crisis Support Helpline",
      description: "Immediate support when you need it most. Our trained volunteers are here to listen and help.",
      features: [
        "24/7 crisis intervention",
        "Emotional support calls",
        "Resource referrals",
        "Multilingual support (English, Twi, Ga)",
        "Confidential and free"
      ],
      link: "tel:+233-XXX-XXXX",
      buttonText: "Call Now",
      color: "red",
      available: true,
      external: true
    }
  ];

  const additionalResources = [
    {
      icon: BookOpen,
      title: "Educational Resources",
      description: "Comprehensive library of cancer information, treatment guides, and wellness resources.",
      link: "/education",
      color: "blue"
    },
    {
      icon: Stethoscope,
      title: "Find an Oncologist",
      description: "Directory of qualified oncologists and cancer specialists across Ghana.",
      link: "/find-oncologist", 
      color: "purple"
    },
    {
      icon: Calendar,
      title: "Virtual Programs & Events",
      description: "Online support groups, educational webinars, and wellness programs.",
      link: "/virtual-programs",
      color: "orange"
    },
    {
      icon: UserCheck,
      title: "Share Your Story",
      description: "Inspire others by sharing your cancer journey and experiences.",
      link: "/share-story",
      color: "pink"
    },
    {
      icon: HeartHandshake,
      title: "Caregiver Support",
      description: "Specialized resources and support for family members and caregivers.",
      link: "/coping",
      color: "teal"
    },
    {
      icon: Lightbulb,
      title: "Clinical Trials",
      description: "Information about cancer research studies and clinical trial opportunities.",
      link: "/clinical-trials",
      color: "indigo"
    },
    {
      icon: Globe,
      title: "Other Resources",
      description: "Additional support organizations, emergency contacts, and downloadable resources.",
      link: "/resources",
      color: "gray"
    }
  ];

  const emergencyContacts = [
    {
      title: "National Emergency",
      number: "999",
      description: "For life-threatening emergencies"
    },
    {
      title: "Ghana Cancer Lifeline Helpline",
      number: "+233 20 123 4567",
      description: "24/7 cancer support and crisis intervention"
    },
    {
      title: "Mental Health Crisis Line",
      number: "+233 30 XXX XXXX",
      description: "Immediate mental health support"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      primary: {
        bg: "bg-primary-100",
        text: "text-primary-600",
        button: "bg-primary-500 hover:bg-primary-600",
        border: "border-primary-200"
      },
      secondary: {
        bg: "bg-secondary-100", 
        text: "text-secondary-600",
        button: "bg-secondary-500 hover:bg-secondary-600",
        border: "border-secondary-200"
      },
      green: {
        bg: "bg-green-100",
        text: "text-green-600", 
        button: "bg-green-500 hover:bg-green-600",
        border: "border-green-200"
      },
      red: {
        bg: "bg-red-100",
        text: "text-red-600",
        button: "bg-red-500 hover:bg-red-600", 
        border: "border-red-200"
      },
      blue: {
        bg: "bg-blue-100",
        text: "text-blue-600",
        button: "bg-blue-500 hover:bg-blue-600",
        border: "border-blue-200"
      },
      purple: {
        bg: "bg-purple-100",
        text: "text-purple-600",
        button: "bg-purple-500 hover:bg-purple-600",
        border: "border-purple-200"
      },
      orange: {
        bg: "bg-orange-100",
        text: "text-orange-600",
        button: "bg-orange-500 hover:bg-orange-600",
        border: "border-orange-200"
      },
      pink: {
        bg: "bg-pink-100",
        text: "text-pink-600",
        button: "bg-pink-500 hover:bg-pink-600",
        border: "border-pink-200"
      },
      teal: {
        bg: "bg-teal-100",
        text: "text-teal-600",
        button: "bg-teal-500 hover:bg-teal-600",
        border: "border-teal-200"
      },
      indigo: {
        bg: "bg-indigo-100",
        text: "text-indigo-600",
        button: "bg-indigo-500 hover:bg-indigo-600",
        border: "border-indigo-200"
      },
      gray: {
        bg: "bg-gray-100",
        text: "text-gray-600",
        button: "bg-gray-500 hover:bg-gray-600",
        border: "border-gray-200"
      }
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.primary;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50">
      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
              Get <span className="text-primary-500">Support</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              You don't have to face cancer alone. Ghana Cancer Lifeline offers comprehensive support services designed to help you navigate your cancer journey with confidence, hope, and community.
            </p>
            <div className="bg-white rounded-2xl p-6 shadow-lg max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-green-600 mr-2" />
                <span className="text-lg font-semibold text-slate-800">Available 24/7 • Confidential • Free</span>
              </div>
              <p className="text-slate-600">
                All our support services are provided free of charge and are available to anyone affected by cancer in Ghana.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Support Services */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Core Support Services</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our primary support services are designed to provide immediate help and ongoing support throughout your cancer journey.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {supportServices.map((service, index) => {
              const IconComponent = service.icon;
              const colors = getColorClasses(service.color);
              
              return (
                <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-all duration-200 border-0">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center">
                        <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center mr-4`}>
                          <IconComponent className={`w-6 h-6 ${colors.text}`} />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-slate-800">{service.title}</CardTitle>
                          {service.available && (
                            <div className="flex items-center mt-1">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                              <span className="text-sm text-green-600 font-medium">Available Now</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-slate-600 leading-relaxed mt-4">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <h4 className="font-semibold text-slate-800 mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-slate-600">
                            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-3 flex-shrink-0"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {service.external ? (
                      <a
                        href={service.link}
                        className={`inline-flex items-center px-6 py-3 ${colors.button} text-white rounded-xl font-semibold transition-colors duration-200`}
                      >
                        {service.buttonText}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </a>
                    ) : (
                      <Button asChild className={`${colors.button} text-white`}>
                        <Link to={service.link} className="inline-flex items-center">
                          {service.buttonText}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Additional Resources</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Explore our comprehensive library of resources designed to support every aspect of your cancer journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalResources.map((resource, index) => {
              const IconComponent = resource.icon;
              const colors = getColorClasses(resource.color);
              
              return (
                <Card key={index} className="bg-white shadow-md hover:shadow-lg transition-all duration-200 border-0 group">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                      <IconComponent className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">{resource.title}</h3>
                    <p className="text-slate-600 mb-4 leading-relaxed">{resource.description}</p>
                    <Link
                      to={resource.link}
                      className={`inline-flex items-center ${colors.text} font-medium hover:underline transition-colors duration-200`}
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency Support */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Emergency Support</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              If you're experiencing a medical emergency or crisis, don't hesitate to reach out for immediate help.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid md:grid-cols-3 gap-6">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">{contact.title}</h3>
                  <a
                    href={`tel:${contact.number}`}
                    className="text-2xl font-bold text-red-600 hover:text-red-700 transition-colors duration-200 block mb-2"
                  >
                    {contact.number}
                  </a>
                  <p className="text-sm text-slate-600">{contact.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-red-50 rounded-xl">
              <p className="text-sm text-red-800 text-center">
                <strong>Remember:</strong> If you're having thoughts of self-harm or suicide, please call emergency services (999) immediately or go to your nearest hospital emergency room.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Get Started */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">How to Get Started</h2>
            <p className="text-xl text-slate-600">
              Getting support is easy. Here's how you can begin your journey with Ghana Cancer Lifeline.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">Choose Your Support</h3>
              <p className="text-slate-600 leading-relaxed">
                Browse our support services above and choose what feels right for you. You can use multiple services at the same time.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-secondary-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">Connect & Engage</h3>
              <p className="text-slate-600 leading-relaxed">
                Join our community, chat with our AI assistant, or call our helpline. All services are free and confidential.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-accent-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">Get Ongoing Support</h3>
              <p className="text-slate-600 leading-relaxed">
                Continue using our services as needed. Our support is available throughout your entire cancer journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-500 to-secondary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            You Don't Have to Face This Alone
          </h2>
          <p className="text-xl text-primary-100 mb-8 leading-relaxed">
            Thousands of people in Ghana have found hope, support, and community through Ghana Cancer Lifeline. Take the first step today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary-600 hover:bg-primary-50">
              <Link to="/online-community" className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Join Our Community
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
              <Link to="/ai-assistant" className="flex items-center">
                <Bot className="w-5 h-5 mr-2" />
                Chat with AI Assistant
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetSupport;
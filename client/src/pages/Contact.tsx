import { useState } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare, 
  Heart, 
  Users, 
  Building, 
  Navigation,
  CheckCircle,
  AlertCircle,
  Globe,
  Calendar,
  Headphones,
  FileText,
  User,
  HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: "",
    preferredContact: "email"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you within 24 hours during business days.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        category: "",
        message: "",
        preferredContact: "email"
      });
    } catch (error) {
      toast({
        title: "Error Sending Message",
        description: "Please try again or contact us directly via phone or email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      description: "Get detailed responses to your questions",
      contact: "support@ghanacancerlifeline.org",
      action: "mailto:support@ghanacancerlifeline.org",
      availability: "24/7 - Response within 24 hours",
      color: "blue"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Speak directly with our support team",
      contact: "+233 20 123 4567",
      action: "tel:+233201234567",
      availability: "Mon-Fri: 8:00 AM - 6:00 PM GMT",
      color: "green"
    },
    {
      icon: MessageSquare,
      title: "Live Chat",
      description: "Instant support through our AI assistant",
      contact: "Available on our platform",
      action: "/ai-assistant",
      availability: "24/7 - Immediate response",
      color: "purple"
    },
    {
      icon: Headphones,
      title: "Crisis Helpline",
      description: "Immediate support for urgent situations",
      contact: "+233 30 456 7890",
      action: "tel:+233304567890",
      availability: "24/7 - Always available",
      color: "red"
    }
  ];

  const offices = [
    {
      name: "Accra Headquarters",
      address: "123 Liberation Road, Accra, Ghana",
      phone: "+233 20 123 4567",
      email: "accra@ghanacancerlifeline.org",
      coordinates: { lat: 5.6037, lng: -0.1870 },
      hours: {
        weekdays: "8:00 AM - 6:00 PM",
        saturday: "9:00 AM - 4:00 PM",
        sunday: "Closed"
      },
      services: [
        "Patient Support Services",
        "Counseling and Mental Health",
        "Educational Resources",
        "Community Outreach",
        "Administrative Services"
      ],
      directions: "Located in the heart of Accra, easily accessible by public transport. Near Kwame Nkrumah Circle.",
      parking: "Free parking available on-site",
      accessibility: "Wheelchair accessible with ramp access and accessible restrooms"
    },
    {
      name: "Kumasi Regional Office",
      address: "456 Prempeh II Street, Kumasi, Ghana",
      phone: "+233 32 234 5678",
      email: "kumasi@ghanacancerlifeline.org",
      coordinates: { lat: 6.6885, lng: -1.6244 },
      hours: {
        weekdays: "8:30 AM - 5:30 PM",
        saturday: "9:00 AM - 3:00 PM",
        sunday: "Closed"
      },
      services: [
        "Patient Support Services",
        "Community Health Programs",
        "Educational Workshops",
        "Volunteer Coordination"
      ],
      directions: "Located near Komfo Anokye Teaching Hospital. Take the Kejetia-Suame route.",
      parking: "Limited street parking available",
      accessibility: "Ground floor access, wheelchair accessible"
    },
    {
      name: "Tamale Northern Office",
      address: "789 Hospital Road, Tamale, Ghana",
      phone: "+233 37 345 6789",
      email: "tamale@ghanacancerlifeline.org",
      coordinates: { lat: 9.4034, lng: -0.8424 },
      hours: {
        weekdays: "8:00 AM - 5:00 PM",
        saturday: "9:00 AM - 2:00 PM",
        sunday: "Closed"
      },
      services: [
        "Patient Support Services",
        "Community Outreach",
        "Health Education",
        "Mobile Clinic Coordination"
      ],
      directions: "Near Tamale Teaching Hospital. Accessible via the main Bolgatanga-Tamale highway.",
      parking: "Parking available in hospital compound",
      accessibility: "Wheelchair accessible with assistance available"
    }
  ];

  const getColorClasses = (color: string, type: "bg" | "text" | "border" = "bg") => {
    const colorMap = {
      bg: {
        blue: "bg-blue-100",
        green: "bg-green-100",
        purple: "bg-purple-100",
        red: "bg-red-100",
        orange: "bg-orange-100"
      },
      text: {
        blue: "text-blue-600",
        green: "text-green-600",
        purple: "text-purple-600",
        red: "text-red-600",
        orange: "text-orange-600"
      },
      border: {
        blue: "border-blue-200",
        green: "border-green-200",
        purple: "border-purple-200",
        red: "border-red-200",
        orange: "border-orange-200"
      }
    } as const;
    
    const colorKey = color as keyof typeof colorMap.bg;
    return colorMap[type][colorKey] || colorMap[type].blue;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">Contact Us</h1>
        <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          We're here to support you every step of the way. Reach out to us through any of the methods below, 
          and our dedicated team will respond as quickly as possible.
        </p>
      </div>

      {/* Contact Methods */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">How to Reach Us</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Choose the contact method that works best for you. We're committed to providing timely, helpful responses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 text-center group">
                <div className={`w-16 h-16 ${getColorClasses(method.color)} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <IconComponent className={`w-8 h-8 ${getColorClasses(method.color, "text")}`} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{method.title}</h3>
                <p className="text-slate-600 text-sm mb-3">{method.description}</p>
                <div className="mb-3">
                  <a 
                    href={method.action}
                    className={`${getColorClasses(method.color, "text")} font-semibold hover:underline text-sm`}
                  >
                    {method.contact}
                  </a>
                </div>
                <p className="text-xs text-slate-500">{method.availability}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Form */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Send Us a Message</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Fill out the form below and we'll get back to you within 24 hours during business days.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter your full name"
                    required
                    className="h-12"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="h-12"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+233 XX XXX XXXX"
                    className="h-12"
                  />
                </div>
                <div>
                  <label htmlFor="category" className="block text-sm font-semibold text-slate-700 mb-2">
                    Inquiry Category *
                  </label>
                  <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Information</SelectItem>
                      <SelectItem value="support">Patient Support</SelectItem>
                      <SelectItem value="technical">Technical Support</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                      <SelectItem value="volunteer">Volunteer Opportunities</SelectItem>
                      <SelectItem value="media">Media Inquiries</SelectItem>
                      <SelectItem value="feedback">Feedback & Suggestions</SelectItem>
                      <SelectItem value="emergency">Crisis Support</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject *
                </label>
                <Input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleInputChange("subject", e.target.value)}
                  placeholder="Brief description of your inquiry"
                  required
                  className="h-12"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder="Please provide details about your inquiry..."
                  required
                  className="min-h-[120px] resize-none"
                />
              </div>

              <div>
                <label htmlFor="preferredContact" className="block text-sm font-semibold text-slate-700 mb-2">
                  Preferred Contact Method
                </label>
                <Select value={formData.preferredContact} onValueChange={(value) => handleInputChange("preferredContact", value)}>
                  <SelectTrigger className="h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="phone">Phone Call</SelectItem>
                    <SelectItem value="either">Either Email or Phone</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-blue-800">
                    <p className="font-semibold mb-1">Privacy Notice</p>
                    <p>
                      Your information will be kept confidential and used only to respond to your inquiry. 
                      We never share personal information with third parties without your consent.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="flex-1 h-12 bg-primary-500 hover:bg-primary-600 text-white font-semibold"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    category: "",
                    message: "",
                    preferredContact: "email"
                  })}
                  className="h-12 font-semibold"
                >
                  Clear Form
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>      {/* Of
fice Locations */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Our Office Locations</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Visit us in person at any of our offices across Ghana. We're strategically located to serve communities nationwide.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {offices.map((office, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{office.name}</h3>
                    <div className="flex items-start text-slate-600 mb-2">
                      <MapPin className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                      <span className="text-sm">{office.address}</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                    <Building className="w-6 h-6 text-primary-600" />
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 text-green-600 mr-3" />
                    <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-sm text-slate-700 hover:text-green-600">
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 text-blue-600 mr-3" />
                    <a href={`mailto:${office.email}`} className="text-sm text-slate-700 hover:text-blue-600">
                      {office.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="mb-6">
                  <h4 className="font-semibold text-slate-800 mb-3 flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Office Hours
                  </h4>
                  <div className="space-y-1 text-sm text-slate-600">
                    <div className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span className="font-medium">{office.hours.weekdays}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday:</span>
                      <span className="font-medium">{office.hours.saturday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday:</span>
                      <span className="font-medium text-red-600">{office.hours.sunday}</span>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-6">
                  <h4 className="font-semibold text-slate-800 mb-3 flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    Services Available
                  </h4>
                  <ul className="space-y-1">
                    {office.services.map((service, serviceIndex) => (
                      <li key={serviceIndex} className="flex items-start text-sm text-slate-600">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-2 mt-1 flex-shrink-0" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Directions & Accessibility */}
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2 flex items-center">
                      <Navigation className="w-4 h-4 mr-2" />
                      Directions
                    </h4>
                    <p className="text-sm text-slate-600">{office.directions}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">Parking</h4>
                    <p className="text-sm text-slate-600">{office.parking}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">Accessibility</h4>
                    <p className="text-sm text-slate-600">{office.accessibility}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(office.address)}`, '_blank')}
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => window.open(`tel:${office.phone.replace(/\s/g, '')}`, '_self')}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Office
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency & Crisis Support */}
      <div className="mb-20">
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-8 lg:p-12 border border-red-100">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Emergency & Crisis Support</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              If you're experiencing a medical emergency or mental health crisis, please contact emergency services immediately or use our crisis helpline.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4">
                  <Phone className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Crisis Helpline</h3>
                  <p className="text-sm text-slate-600">24/7 Immediate Support</p>
                </div>
              </div>
              <div className="mb-4">
                <a 
                  href="tel:+233304567890" 
                  className="text-2xl font-bold text-red-600 hover:text-red-700"
                >
                  +233 30 456 7890
                </a>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Trained counselors available 24/7 for immediate crisis intervention and emotional support.
              </p>
              <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                <Phone className="w-4 h-4 mr-2" />
                Call Crisis Line
              </Button>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Emergency Chat</h3>
                  <p className="text-sm text-slate-600">Instant Crisis Support</p>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-lg font-semibold text-blue-600">Available 24/7</span>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Connect with our AI crisis support system for immediate guidance and resources.
              </p>
              <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-50">
                <MessageSquare className="w-4 h-4 mr-2" />
                Start Emergency Chat
              </Button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 max-w-2xl mx-auto">
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-yellow-800">
                  <p className="font-semibold mb-1">Medical Emergency</p>
                  <p>
                    For life-threatening medical emergencies, call <strong>193</strong> (Ghana National Ambulance Service) 
                    or go to your nearest emergency room immediately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Quick answers to common questions about contacting us and our services.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: "How quickly will you respond to my message?",
                answer: "We respond to all inquiries within 24 hours during business days. For urgent matters, please call our helpline for immediate assistance."
              },
              {
                question: "Can I visit your offices without an appointment?",
                answer: "Yes, our offices are open during business hours for walk-in visits. However, we recommend calling ahead to ensure someone is available to assist you."
              },
              {
                question: "Do you provide services in local languages?",
                answer: "Yes, our staff speaks multiple Ghanaian languages including Twi, Ga, and Ewe, in addition to English. Let us know your preferred language when contacting us."
              },
              {
                question: "Is there a cost for your support services?",
                answer: "All our basic support services, including counseling, information resources, and community programs, are provided free of charge to patients and families."
              },
              {
                question: "How do I report a technical issue with the platform?",
                answer: "Select 'Technical Support' in the contact form category, or email us directly at support@ghanacancerlifeline.org with details about the issue you're experiencing."
              },
              {
                question: "Can family members contact you on behalf of a patient?",
                answer: "Yes, family members and caregivers can contact us for information and support. However, for specific patient information, we may need consent from the patient."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-start mb-3">
                  <HelpCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                  <h3 className="font-semibold text-slate-800">{faq.question}</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed ml-8">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Resources */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-3xl p-8 lg:p-12 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">Additional Resources</h2>
        <p className="text-lg text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Explore other ways to get support and stay connected with our community.
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-3">Join Our Community</h3>
            <p className="text-slate-600 text-sm mb-4">
              Connect with others in our online forums and support groups.
            </p>
            <Button variant="outline" className="w-full">
              <Users className="w-4 h-4 mr-2" />
              Visit Forums
            </Button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-3">Resource Library</h3>
            <p className="text-slate-600 text-sm mb-4">
              Access educational materials, guides, and helpful resources.
            </p>
            <Button variant="outline" className="w-full">
              <FileText className="w-4 h-4 mr-2" />
              Browse Resources
            </Button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-3">Upcoming Events</h3>
            <p className="text-slate-600 text-sm mb-4">
              Join our workshops, support groups, and community events.
            </p>
            <Button variant="outline" className="w-full">
              <Calendar className="w-4 h-4 mr-2" />
              View Events
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
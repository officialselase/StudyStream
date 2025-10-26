import { useState } from "react";
import { Users, Lightbulb, Heart, Globe, BookOpen, Target, Mail, Phone, MapPin, Calendar, Clock, ArrowRight, CheckCircle, Send, MessageSquare, Video, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Collaborate = () => {
  const [collaborationType, setCollaborationType] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    position: '',
    collaborationArea: '',
    projectDescription: '',
    timeline: '',
    resources: '',
    expectedOutcome: '',
    previousExperience: '',
    additionalInfo: ''
  });

  const collaborationTypes = [
    {
      type: "Research Collaboration",
      description: "Joint research projects, studies, and clinical trials",
      icon: BookOpen,
      color: "bg-blue-100 text-blue-600",
      examples: ["Clinical trials", "Population health studies", "Treatment outcome research", "Health technology assessment"]
    },
    {
      type: "Program Development",
      description: "Co-create and implement cancer support programs",
      icon: Target,
      color: "bg-green-100 text-green-600",
      examples: ["Patient support programs", "Community outreach initiatives", "Educational campaigns", "Screening programs"]
    },
    {
      type: "Technology Innovation",
      description: "Develop digital health solutions and platforms",
      icon: Lightbulb,
      color: "bg-purple-100 text-purple-600",
      examples: ["Mobile health apps", "Telemedicine platforms", "AI diagnostic tools", "Patient management systems"]
    },
    {
      type: "Healthcare Delivery",
      description: "Improve cancer care services and patient outcomes",
      icon: Heart,
      color: "bg-red-100 text-red-600",
      examples: ["Care coordination", "Quality improvement", "Service integration", "Patient navigation"]
    },
    {
      type: "Policy & Advocacy",
      description: "Shape healthcare policy and advocate for change",
      icon: Globe,
      color: "bg-orange-100 text-orange-600",
      examples: ["Policy development", "Advocacy campaigns", "Stakeholder engagement", "Legislative initiatives"]
    },
    {
      type: "Community Engagement",
      description: "Reach and support communities across Ghana",
      icon: Users,
      color: "bg-indigo-100 text-indigo-600",
      examples: ["Community health programs", "Awareness campaigns", "Support groups", "Volunteer initiatives"]
    }
  ];

  const contactMethods = [
    {
      method: "Email",
      icon: Mail,
      primary: "collaborate@ghanacancerlifeline.org",
      secondary: "partnerships@ghanacancerlifeline.org",
      description: "Best for detailed proposals and formal collaboration requests",
      responseTime: "Within 2 business days"
    },
    {
      method: "Phone",
      icon: Phone,
      primary: "+233 30 XXX XXXX",
      secondary: "+233 24 XXX XXXX",
      description: "For urgent matters and initial discussions",
      responseTime: "During business hours (9 AM - 5 PM GMT)"
    },
    {
      method: "Video Call",
      icon: Video,
      primary: "Schedule via email",
      secondary: "Zoom, Google Meet, or Teams",
      description: "For detailed project discussions and planning sessions",
      responseTime: "Available by appointment"
    },
    {
      method: "In-Person Meeting",
      icon: MapPin,
      primary: "Accra Office",
      secondary: "East Legon, Accra, Ghana",
      description: "For comprehensive collaboration planning",
      responseTime: "By appointment only"
    }
  ];

  const collaborationProcess = [
    {
      step: 1,
      title: "Initial Contact",
      description: "Reach out with your collaboration idea",
      duration: "Day 1",
      icon: MessageSquare
    },
    {
      step: 2,
      title: "Preliminary Review",
      description: "We review your proposal and assess alignment",
      duration: "Days 2-5",
      icon: FileText
    },
    {
      step: 3,
      title: "Discussion Meeting",
      description: "Detailed discussion of objectives and scope",
      duration: "Week 2",
      icon: Video
    },
    {
      step: 4,
      title: "Proposal Development",
      description: "Joint development of collaboration framework",
      duration: "Weeks 3-4",
      icon: Target
    },
    {
      step: 5,
      title: "Agreement & Launch",
      description: "Finalize terms and begin collaboration",
      duration: "Week 5+",
      icon: CheckCircle
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Collaboration inquiry:', { ...formData, collaborationType });
    alert('Thank you for your collaboration inquiry! We will review it and get back to you within 2 business days.');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
              Collaborate <span className="text-primary-500">With Us</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              Join forces with Ghana Cancer Lifeline to create innovative solutions, advance research, 
              and improve cancer care outcomes. Together, we can make a greater impact for patients 
              and families across Ghana and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Target className="w-4 h-4 mr-2" />
                Multiple Collaboration Areas
              </Badge>
              <Badge variant="outline" className="text-sm px-4 py-2">
                <Clock className="w-4 h-4 mr-2" />
                Fast Response Time
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration Opportunities */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Collaboration Opportunities
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We welcome diverse collaborations that align with our mission to improve cancer care in Ghana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collaborationTypes.map((type, index) => {
              const IconComponent = type.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                      onClick={() => setCollaborationType(type.type)}>
                  <CardHeader>
                    <div className={`w-16 h-16 ${type.color} rounded-2xl flex items-center justify-center mb-4`}>
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-xl">{type.type}</CardTitle>
                    <CardDescription>{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <p className="text-sm font-medium text-slate-700 mb-2">Examples:</p>
                      <ul className="space-y-1">
                        {type.examples.map((example, exampleIndex) => (
                          <li key={exampleIndex} className="flex items-center text-sm text-slate-600">
                            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collaboration Process */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              How We Collaborate
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our structured approach ensures successful partnerships and meaningful outcomes.
            </p>
          </div>

          <div className="relative">
            {/* Process Timeline */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-primary-200 transform -translate-y-1/2"></div>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
              {collaborationProcess.map((process, index) => {
                const IconComponent = process.icon;
                return (
                  <Card key={index} className="relative bg-white shadow-lg">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-sm font-semibold text-primary-600 mb-2">{process.duration}</div>
                      <h3 className="text-lg font-semibold text-slate-800 mb-2">{process.title}</h3>
                      <p className="text-sm text-slate-600">{process.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose the best way to reach us based on your collaboration needs and urgency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((contact, index) => {
              const IconComponent = contact.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary-600" />
                    </div>
                    <CardTitle className="text-lg">{contact.method}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="space-y-2 mb-4">
                      <p className="font-semibold text-slate-800">{contact.primary}</p>
                      <p className="text-sm text-slate-600">{contact.secondary}</p>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{contact.description}</p>
                    <Badge variant="outline" className="text-xs">{contact.responseTime}</Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collaboration Inquiry Form */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Start a Collaboration
            </h2>
            <p className="text-xl text-slate-600">
              Tell us about your collaboration idea and how we can work together.
            </p>
          </div>

          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Collaboration Inquiry Form</CardTitle>
              <CardDescription>
                Complete this form to begin the collaboration process. We'll review your inquiry and respond within 2 business days.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="organization">Organization *</Label>
                      <Input
                        id="organization"
                        value={formData.organization}
                        onChange={(e) => handleInputChange('organization', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+233 XX XXX XXXX"
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <Label htmlFor="position">Position/Title</Label>
                    <Input
                      id="position"
                      value={formData.position}
                      onChange={(e) => handleInputChange('position', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>

                <Separator />

                {/* Collaboration Details */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Collaboration Details</h3>
                  
                  {collaborationType && (
                    <Alert className="mb-4">
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Selected collaboration type: <strong>{collaborationType}</strong>
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="collaborationArea">Collaboration Area *</Label>
                      <Select value={formData.collaborationArea} onValueChange={(value) => handleInputChange('collaborationArea', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select collaboration area" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="research">Research Collaboration</SelectItem>
                          <SelectItem value="program">Program Development</SelectItem>
                          <SelectItem value="technology">Technology Innovation</SelectItem>
                          <SelectItem value="healthcare">Healthcare Delivery</SelectItem>
                          <SelectItem value="policy">Policy & Advocacy</SelectItem>
                          <SelectItem value="community">Community Engagement</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="projectDescription">Project Description *</Label>
                      <Textarea
                        id="projectDescription"
                        value={formData.projectDescription}
                        onChange={(e) => handleInputChange('projectDescription', e.target.value)}
                        placeholder="Describe your collaboration idea, objectives, and expected outcomes..."
                        rows={4}
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="timeline">Proposed Timeline</Label>
                      <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate (within 1 month)</SelectItem>
                          <SelectItem value="short">Short-term (1-3 months)</SelectItem>
                          <SelectItem value="medium">Medium-term (3-6 months)</SelectItem>
                          <SelectItem value="long">Long-term (6+ months)</SelectItem>
                          <SelectItem value="ongoing">Ongoing collaboration</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="resources">Available Resources</Label>
                      <Textarea
                        id="resources"
                        value={formData.resources}
                        onChange={(e) => handleInputChange('resources', e.target.value)}
                        placeholder="What resources can your organization contribute? (funding, expertise, technology, etc.)"
                        rows={3}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="expectedOutcome">Expected Outcomes</Label>
                      <Textarea
                        id="expectedOutcome"
                        value={formData.expectedOutcome}
                        onChange={(e) => handleInputChange('expectedOutcome', e.target.value)}
                        placeholder="What do you hope to achieve through this collaboration?"
                        rows={3}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="previousExperience">Previous Collaboration Experience</Label>
                      <Textarea
                        id="previousExperience"
                        value={formData.previousExperience}
                        onChange={(e) => handleInputChange('previousExperience', e.target.value)}
                        placeholder="Tell us about any relevant collaboration experience..."
                        rows={3}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="additionalInfo">Additional Information</Label>
                      <Textarea
                        id="additionalInfo"
                        value={formData.additionalInfo}
                        onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                        placeholder="Any additional information you'd like to share..."
                        rows={3}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <Button type="submit" size="lg" className="w-full h-14 text-lg">
                    <Send className="w-5 h-5 mr-2" />
                    Submit Collaboration Inquiry
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <p className="text-center text-sm text-slate-600 mt-4">
                    We'll review your inquiry and respond within 2 business days.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Current Collaborations */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Current Collaborations
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              See how we're working with partners to advance cancer care in Ghana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Ghana Cancer Registry Project</h3>
                <p className="text-slate-600 text-sm mb-3">
                  Collaborative research with University of Ghana to establish comprehensive cancer data collection.
                </p>
                <Badge variant="secondary">Research Collaboration</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                  <Target className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Rural Screening Initiative</h3>
                <p className="text-slate-600 text-sm mb-3">
                  Partnership with Ghana Health Service to expand cancer screening in rural communities.
                </p>
                <Badge variant="secondary">Program Development</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-4">
                  <Lightbulb className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">AI Diagnostic Platform</h3>
                <p className="text-slate-600 text-sm mb-3">
                  Technology collaboration to develop AI-powered cancer diagnostic tools for resource-limited settings.
                </p>
                <Badge variant="secondary">Technology Innovation</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Collaborate?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let's work together to create innovative solutions and improve cancer care outcomes in Ghana.
            Your expertise and our mission can make a real difference.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => document.getElementById('name')?.scrollIntoView({ behavior: 'smooth' })}>
              <Send className="w-5 h-5 mr-2" />
              Start Collaboration
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary-600" asChild>
              <a href="mailto:collaborate@ghanacancerlifeline.org">
                <Mail className="w-5 h-5 mr-2" />
                Email Us Directly
              </a>
            </Button>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Contact</h3>
              <div className="space-y-2 text-sm opacity-90">
                <p><Mail className="w-4 h-4 inline mr-2" />collaborate@ghanacancerlifeline.org</p>
                <p><Phone className="w-4 h-4 inline mr-2" />+233 30 XXX XXXX</p>
                <p><MapPin className="w-4 h-4 inline mr-2" />East Legon, Accra, Ghana</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Office Hours</h3>
              <div className="space-y-2 text-sm opacity-90">
                <p><Clock className="w-4 h-4 inline mr-2" />Monday - Friday: 9:00 AM - 5:00 PM</p>
                <p><Calendar className="w-4 h-4 inline mr-2" />Weekend meetings by appointment</p>
                <p><Video className="w-4 h-4 inline mr-2" />Virtual meetings available</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collaborate;
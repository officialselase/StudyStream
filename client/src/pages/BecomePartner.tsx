import { useState } from "react";
import { Building2, Handshake, Target, Users, Star, CheckCircle, ArrowRight, Mail, Phone, Globe, Heart, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";

const BecomePartner = () => {
  const [partnershipType, setPartnershipType] = useState<string>('');
  const [formData, setFormData] = useState({
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    website: '',
    organizationType: '',
    organizationSize: '',
    location: '',
    description: '',
    partnershipGoals: '',
    proposedContribution: '',
    timeline: '',
    previousPartnerships: '',
    additionalInfo: ''
  });

  const partnershipTiers = [
    {
      name: "Community Partner",
      minContribution: "GH₵5,000",
      duration: "1 Year",
      benefits: [
        "Logo on website partner page",
        "Recognition in newsletters",
        "Quarterly impact reports",
        "Community event invitations",
        "Social media mentions"
      ],
      color: "border-blue-200 bg-blue-50",
      icon: Users,
      iconColor: "text-blue-600"
    },
    {
      name: "Healthcare Partner",
      minContribution: "GH₵15,000",
      duration: "1-2 Years",
      benefits: [
        "All Community Partner benefits",
        "Logo on homepage",
        "Annual report recognition",
        "Co-branded educational materials",
        "Healthcare provider directory listing",
        "Joint program development opportunities"
      ],
      color: "border-green-200 bg-green-50",
      icon: Heart,
      iconColor: "text-green-600"
    },
    {
      name: "Strategic Partner",
      minContribution: "GH₵50,000",
      duration: "2-3 Years",
      benefits: [
        "All Healthcare Partner benefits",
        "Prominent logo placement",
        "Dedicated partnership page",
        "Executive advisory board seat",
        "Custom program development",
        "Research collaboration opportunities",
        "Media partnership recognition"
      ],
      color: "border-purple-200 bg-purple-50",
      icon: Award,
      iconColor: "text-purple-600"
    },
    {
      name: "Founding Partner",
      minContribution: "GH₵100,000+",
      duration: "3+ Years",
      benefits: [
        "All Strategic Partner benefits",
        "Naming rights opportunities",
        "Board representation",
        "Exclusive partnership status",
        "Custom impact measurement",
        "Priority access to new initiatives",
        "Legacy recognition program"
      ],
      color: "border-gold-200 bg-gradient-to-br from-yellow-50 to-orange-50",
      icon: Star,
      iconColor: "text-yellow-600"
    }
  ];

  const partnershipTypes = [
    {
      type: "Corporate Sponsorship",
      description: "Financial support for programs and operations",
      icon: Building2
    },
    {
      type: "Healthcare Provider",
      description: "Medical institutions and healthcare professionals",
      icon: Heart
    },
    {
      type: "Technology Partner",
      description: "Tech companies providing platforms and solutions",
      icon: Globe
    },
    {
      type: "Community Organization",
      description: "NGOs, foundations, and community groups",
      icon: Users
    },
    {
      type: "Research Institution",
      description: "Universities and research organizations",
      icon: TrendingUp
    },
    {
      type: "Media Partner",
      description: "Media outlets for awareness and outreach",
      icon: Target
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Partnership application:', { ...formData, partnershipType });
    alert('Thank you for your partnership application! We will review it and get back to you within 5 business days.');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Handshake className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
              Become a <span className="text-primary-500">Partner</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              Join us in transforming cancer care in Ghana. Partner with Ghana Cancer Lifeline to expand our reach, 
              enhance our services, and create lasting impact for cancer patients and families across the country.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                50+ Current Partners
              </Badge>
              <Badge variant="outline" className="text-sm px-4 py-2">
                <Target className="w-4 h-4 mr-2" />
                Measurable Impact
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Partnership Opportunities
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We welcome diverse partnerships that align with our mission to support cancer patients in Ghana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnershipTypes.map((type, index) => {
              const IconComponent = type.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                      onClick={() => setPartnershipType(type.type)}>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{type.type}</h3>
                    <p className="text-slate-600">{type.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partnership Tiers */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Partnership Tiers & Benefits
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose the partnership level that best fits your organization's goals and capacity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnershipTiers.map((tier, index) => {
              const IconComponent = tier.icon;
              return (
                <Card key={index} className={`${tier.color} hover:shadow-xl transition-shadow duration-200`}>
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent className={`w-8 h-8 ${tier.iconColor}`} />
                    </div>
                    <CardTitle className="text-xl">{tier.name}</CardTitle>
                    <CardDescription>
                      <div className="text-lg font-semibold text-slate-800">{tier.minContribution}</div>
                      <div className="text-sm">{tier.duration}</div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tier.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partnership Application Form */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Partnership Application
            </h2>
            <p className="text-xl text-slate-600">
              Tell us about your organization and how you'd like to partner with us.
            </p>
          </div>

          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Apply for Partnership</CardTitle>
              <CardDescription>
                Complete this form to begin the partnership process. We'll review your application and contact you within 5 business days.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Organization Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Organization Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="organizationName">Organization Name *</Label>
                      <Input
                        id="organizationName"
                        value={formData.organizationName}
                        onChange={(e) => handleInputChange('organizationName', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="organizationType">Organization Type *</Label>
                      <Select value={formData.organizationType} onValueChange={(value) => handleInputChange('organizationType', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="corporation">Corporation</SelectItem>
                          <SelectItem value="healthcare">Healthcare Institution</SelectItem>
                          <SelectItem value="ngo">NGO/Non-profit</SelectItem>
                          <SelectItem value="government">Government Agency</SelectItem>
                          <SelectItem value="foundation">Foundation</SelectItem>
                          <SelectItem value="university">University/Research</SelectItem>
                          <SelectItem value="media">Media Organization</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <Label htmlFor="organizationSize">Organization Size</Label>
                      <Select value={formData.organizationSize} onValueChange={(value) => handleInputChange('organizationSize', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="startup">Startup (1-10 employees)</SelectItem>
                          <SelectItem value="small">Small (11-50 employees)</SelectItem>
                          <SelectItem value="medium">Medium (51-200 employees)</SelectItem>
                          <SelectItem value="large">Large (201-1000 employees)</SelectItem>
                          <SelectItem value="enterprise">Enterprise (1000+ employees)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="location">Location *</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        placeholder="City, Region, Country"
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      type="url"
                      value={formData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      placeholder="https://www.example.com"
                      className="mt-1"
                    />
                  </div>

                  <div className="mt-4">
                    <Label htmlFor="description">Organization Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Tell us about your organization, mission, and activities..."
                      rows={4}
                      required
                      className="mt-1"
                    />
                  </div>
                </div>

                <Separator />

                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contactPerson">Contact Person *</Label>
                      <Input
                        id="contactPerson"
                        value={formData.contactPerson}
                        onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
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
                  </div>
                  <div className="mt-4">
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

                <Separator />

                {/* Partnership Details */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Partnership Details</h3>
                  
                  {partnershipType && (
                    <Alert className="mb-4">
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Selected partnership type: <strong>{partnershipType}</strong>
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="partnershipGoals">Partnership Goals *</Label>
                      <Textarea
                        id="partnershipGoals"
                        value={formData.partnershipGoals}
                        onChange={(e) => handleInputChange('partnershipGoals', e.target.value)}
                        placeholder="What do you hope to achieve through this partnership?"
                        rows={3}
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="proposedContribution">Proposed Contribution *</Label>
                      <Textarea
                        id="proposedContribution"
                        value={formData.proposedContribution}
                        onChange={(e) => handleInputChange('proposedContribution', e.target.value)}
                        placeholder="Describe your proposed contribution (financial, in-kind, services, expertise, etc.)"
                        rows={3}
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="timeline">Preferred Timeline</Label>
                      <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate (within 1 month)</SelectItem>
                          <SelectItem value="short">Short-term (1-3 months)</SelectItem>
                          <SelectItem value="medium">Medium-term (3-6 months)</SelectItem>
                          <SelectItem value="long">Long-term (6+ months)</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="previousPartnerships">Previous Healthcare/Non-profit Partnerships</Label>
                      <Textarea
                        id="previousPartnerships"
                        value={formData.previousPartnerships}
                        onChange={(e) => handleInputChange('previousPartnerships', e.target.value)}
                        placeholder="Tell us about any relevant partnership experience..."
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
                    <Mail className="w-5 h-5 mr-2" />
                    Submit Partnership Application
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <p className="text-center text-sm text-slate-600 mt-4">
                    We'll review your application and respond within 5 business days.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Our Current Partners
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We're proud to work with these organizations to advance cancer care in Ghana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Korle-Bu Teaching Hospital</h3>
                <p className="text-slate-600 text-sm">Healthcare Partner</p>
                <Badge variant="secondary" className="mt-2">Strategic Partner</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">MTN Ghana Foundation</h3>
                <p className="text-slate-600 text-sm">Corporate Partner</p>
                <Badge variant="secondary" className="mt-2">Founding Partner</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">University of Ghana Medical School</h3>
                <p className="text-slate-600 text-sm">Research Partner</p>
                <Badge variant="secondary" className="mt-2">Healthcare Partner</Badge>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-slate-600 mb-6">
              Join 50+ organizations making a difference in cancer care across Ghana.
            </p>
            <Button size="lg" onClick={() => document.getElementById('organizationName')?.scrollIntoView({ behavior: 'smooth' })}>
              <Handshake className="w-5 h-5 mr-2" />
              Start Your Partnership Journey
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
            Ready to Partner With Us?
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Have questions about partnership opportunities? Our team is here to help you find the right way to make an impact.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardContent className="p-6">
                <Mail className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                <p className="text-slate-600">partnerships@ghanacancerlifeline.org</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <Phone className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Call Us</h3>
                <p className="text-slate-600">+233 XX XXX XXXX</p>
              </CardContent>
            </Card>
          </div>

          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              All partnership applications are reviewed by our Partnership Committee within 5 business days. 
              We'll contact you to discuss next steps and answer any questions.
            </AlertDescription>
          </Alert>
        </div>
      </section>
    </div>
  );
};

export default BecomePartner;
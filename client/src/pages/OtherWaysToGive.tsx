import { useState } from "react";
import { submitGivingInquiry, type GivingInquiryData } from "@/lib/donations";
import { 
  TrendingUp, 
  FileText, 
  Building2, 
  Heart, 
  Users, 
  Gift, 
  Calendar,
  CreditCard,
  Shield,
  ArrowRight,
  CheckCircle,
  Info,
  Phone,
  Mail,
  Download,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const OtherWaysToGive = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    givingType: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const givingMethods = [
    {
      id: 'stocks',
      title: 'Stock & Securities Gifts',
      icon: TrendingUp,
      description: 'Donate appreciated stocks, bonds, or mutual funds for maximum tax benefits',
      benefits: [
        'Avoid capital gains tax on appreciated securities',
        'Receive full fair market value deduction',
        'Support our mission with potentially larger gifts',
        'Simple electronic transfer process'
      ],
      process: [
        'Contact our development team to initiate the transfer',
        'Provide your broker with our account information',
        'Complete the stock transfer authorization form',
        'Receive confirmation and tax receipt'
      ],
      taxBenefits: 'You can deduct the full fair market value of the stock and avoid paying capital gains tax on the appreciation.',
      minimumGift: 'GH₵1,000 equivalent',
      color: 'primary'
    },
    {
      id: 'planned',
      title: 'Planned Giving & Bequests',
      icon: FileText,
      description: 'Leave a lasting legacy through wills, trusts, and estate planning',
      benefits: [
        'Create a meaningful legacy for cancer patients',
        'Potential estate tax benefits',
        'Flexible giving options to meet your needs',
        'Professional estate planning support'
      ],
      process: [
        'Consult with your estate planning attorney',
        'Include Ghana Cancer Lifeline in your will or trust',
        'Notify us of your planned gift (optional)',
        'Receive recognition as a legacy society member'
      ],
      taxBenefits: 'Bequests to qualified charities are generally exempt from estate taxes.',
      minimumGift: 'No minimum required',
      color: 'secondary'
    },
    {
      id: 'corporate',
      title: 'Corporate Partnerships',
      icon: Building2,
      description: 'Partner with us through corporate sponsorships and employee programs',
      benefits: [
        'Enhance corporate social responsibility',
        'Employee engagement opportunities',
        'Brand visibility and recognition',
        'Customized partnership packages'
      ],
      process: [
        'Schedule a consultation with our partnership team',
        'Develop a customized partnership proposal',
        'Execute partnership agreement',
        'Launch collaborative programs and initiatives'
      ],
      taxBenefits: 'Corporate donations are generally tax-deductible business expenses.',
      minimumGift: 'GH₵5,000 annually',
      color: 'accent'
    },
    {
      id: 'memorial',
      title: 'Memorial & Tribute Gifts',
      icon: Heart,
      description: 'Honor loved ones with meaningful memorial or tribute donations',
      benefits: [
        'Meaningful way to honor someone special',
        'Notification sent to family (if requested)',
        'Permanent recognition options available',
        'Ongoing tribute fund possibilities'
      ],
      process: [
        'Make a donation in honor or memory of someone',
        'Provide tribute information and family contact details',
        'We send acknowledgment to the family',
        'Receive confirmation of your tribute gift'
      ],
      taxBenefits: 'Memorial gifts are tax-deductible charitable contributions.',
      minimumGift: 'GH₵25',
      color: 'primary'
    },
    {
      id: 'workplace',
      title: 'Workplace Giving',
      icon: Users,
      description: 'Set up payroll deductions or organize workplace campaigns',
      benefits: [
        'Convenient automatic payroll deductions',
        'Employer matching opportunities',
        'Team building through shared giving',
        'Simplified tax reporting'
      ],
      process: [
        'Contact your HR department about charitable giving',
        'Set up payroll deduction authorization',
        'Encourage colleagues to participate',
        'Track collective impact throughout the year'
      ],
      taxBenefits: 'Payroll deductions are automatically tracked for tax purposes.',
      minimumGift: 'GH₵10 per payroll period',
      color: 'secondary'
    },
    {
      id: 'fundraising',
      title: 'Peer-to-Peer Fundraising',
      icon: Gift,
      description: 'Organize your own fundraising events and campaigns',
      benefits: [
        'Engage your network for a cause you care about',
        'Flexible event options (virtual or in-person)',
        'Fundraising tools and support provided',
        'Recognition for your fundraising efforts'
      ],
      process: [
        'Register your fundraising event with us',
        'Receive fundraising toolkit and materials',
        'Promote your event to friends and family',
        'Submit collected donations and celebrate impact'
      ],
      taxBenefits: 'Donations collected are tax-deductible for the donors.',
      minimumGift: 'No minimum - every amount helps',
      color: 'accent'
    }
  ];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      // Map giving type to inquiry type
      const inquiryTypeMap: Record<string, GivingInquiryData['inquiry_type']> = {
        'Stock & Securities Gifts': 'stock',
        'Planned Giving & Bequests': 'planned',
        'Corporate Partnerships': 'corporate',
        'Memorial & Tribute Gifts': 'memorial',
        'Workplace Giving': 'workplace',
        'Peer-to-Peer Fundraising': 'fundraising',
        'General Inquiry': 'general'
      };

      const inquiryData: GivingInquiryData = {
        name: contactForm.name,
        email: contactForm.email,
        phone: contactForm.phone || undefined,
        inquiry_type: inquiryTypeMap[contactForm.givingType] || 'general',
        message: contactForm.message
      };

      const response = await submitGivingInquiry(inquiryData);
      setSubmitMessage(response.message);
      
      // Reset form
      setContactForm({
        name: '',
        email: '',
        phone: '',
        givingType: '',
        message: ''
      });
    } catch (error) {
      setSubmitMessage('There was an error submitting your inquiry. Please try again or contact us directly.');
      console.error('Error submitting inquiry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Gift className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
              Other Ways to <span className="text-primary-500">Give</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              Explore alternative giving methods that can maximize your impact while providing potential tax benefits. From stock donations to planned giving, find the option that works best for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                Professional guidance available
              </Badge>
              <Badge variant="outline" className="text-sm px-4 py-2">
                <CheckCircle className="w-4 h-4 mr-2" />
                Tax-advantaged options
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Giving Methods Overview */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Choose Your Giving Method
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Each giving method offers unique benefits and tax advantages. Select the option that aligns with your financial goals and philanthropic vision.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {givingMethods.map((method) => {
              const IconComponent = method.icon;
              return (
                <Card key={method.id} className="hover:shadow-xl transition-shadow duration-300 group">
                  <CardHeader>
                    <div className={`w-16 h-16 bg-${method.color}-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                      <IconComponent className={`w-8 h-8 text-${method.color}-600`} />
                    </div>
                    <CardTitle className="text-xl">{method.title}</CardTitle>
                    <CardDescription className="text-base">
                      {method.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm text-slate-700 mb-2">Key Benefits:</h4>
                        <ul className="space-y-1">
                          {method.benefits.slice(0, 2).map((benefit, index) => (
                            <li key={index} className="text-sm text-slate-600 flex items-start">
                              <CheckCircle className="w-3 h-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500">Minimum:</span>
                        <span className="font-semibold">{method.minimumGift}</span>
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full group-hover:bg-primary-50 group-hover:border-primary-200"
                        onClick={() => {
                          const element = document.getElementById(`details-${method.id}`);
                          element?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Information Sections */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Detailed Information
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Get comprehensive details about each giving method, including processes, benefits, and tax implications.
            </p>
          </div>

          <div className="space-y-16">
            {givingMethods.map((method) => {
              const IconComponent = method.icon;
              return (
                <div key={method.id} id={`details-${method.id}`} className="scroll-mt-24">
                  <Card className="shadow-lg">
                    <CardHeader className={`bg-${method.color}-50 border-b`}>
                      <div className="flex items-center">
                        <div className={`w-12 h-12 bg-${method.color}-100 rounded-xl flex items-center justify-center mr-4`}>
                          <IconComponent className={`w-6 h-6 text-${method.color}-600`} />
                        </div>
                        <div>
                          <CardTitle className="text-2xl">{method.title}</CardTitle>
                          <CardDescription className="text-lg mt-1">
                            {method.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-8">
                      <div className="grid lg:grid-cols-2 gap-8">
                        {/* Benefits & Process */}
                        <div className="space-y-6">
                          <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center">
                              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                              Key Benefits
                            </h3>
                            <ul className="space-y-2">
                              {method.benefits.map((benefit, index) => (
                                <li key={index} className="text-slate-600 flex items-start">
                                  <div className="w-2 h-2 bg-primary-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                                  {benefit}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center">
                              <Calendar className="w-5 h-5 text-blue-500 mr-2" />
                              Process Overview
                            </h3>
                            <ol className="space-y-2">
                              {method.process.map((step, index) => (
                                <li key={index} className="text-slate-600 flex items-start">
                                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5 flex-shrink-0">
                                    {index + 1}
                                  </span>
                                  {step}
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>

                        {/* Tax Benefits & Details */}
                        <div className="space-y-6">
                          <Alert>
                            <Info className="h-4 w-4" />
                            <AlertDescription>
                              <strong>Tax Benefits:</strong> {method.taxBenefits}
                            </AlertDescription>
                          </Alert>

                          <div className="bg-slate-50 p-6 rounded-lg">
                            <h4 className="font-semibold mb-3">Quick Facts</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-slate-600">Minimum Gift:</span>
                                <span className="font-semibold">{method.minimumGift}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-600">Tax Deductible:</span>
                                <span className="font-semibold text-green-600">Yes</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-600">Processing Time:</span>
                                <span className="font-semibold">
                                  {method.id === 'stocks' ? '5-10 business days' :
                                   method.id === 'planned' ? 'Varies by estate' :
                                   method.id === 'corporate' ? '2-4 weeks' :
                                   '1-3 business days'}
                                </span>
                              </div>
                            </div>
                          </div>

                          <Button 
                            size="lg" 
                            className="w-full"
                            onClick={() => {
                              setContactForm(prev => ({ ...prev, givingType: method.title }));
                              const element = document.getElementById('contact-form');
                              element?.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            Get Started with {method.title}
                            <ArrowRight className="w-5 h-5 ml-2" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Get Professional Guidance
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our development team is here to help you choose the best giving method for your situation. Contact us for personalized assistance.
            </p>
          </div>

          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Contact Our Development Team</CardTitle>
              <CardDescription>
                Fill out this form and we'll get back to you within 24 hours to discuss your giving options.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submitMessage && (
                <Alert className="mb-6">
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>{submitMessage}</AlertDescription>
                </Alert>
              )}
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="givingType">Interested Giving Method</Label>
                    <Select 
                      value={contactForm.givingType} 
                      onValueChange={(value) => setContactForm(prev => ({ ...prev, givingType: value }))}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a giving method" />
                      </SelectTrigger>
                      <SelectContent>
                        {givingMethods.map((method) => (
                          <SelectItem key={method.id} value={method.title}>
                            {method.title}
                          </SelectItem>
                        ))}
                        <SelectItem value="general">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={contactForm.message}
                    onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell us about your giving goals and any questions you have..."
                    className="mt-1"
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  <Mail className="w-5 h-5 mr-2" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Additional Resources
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Download helpful guides and access professional resources to support your giving decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <Download className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Stock Donation Guide</h3>
                <p className="text-slate-600 mb-4">
                  Complete guide to donating stocks and securities, including tax implications and transfer procedures.
                </p>
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-secondary-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Estate Planning Toolkit</h3>
                <p className="text-slate-600 mb-4">
                  Resources for including charitable giving in your estate planning and will preparation.
                </p>
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mb-4">
                  <ExternalLink className="w-6 h-6 text-accent-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Tax Professional Directory</h3>
                <p className="text-slate-600 mb-4">
                  Find qualified tax professionals and estate planning attorneys in Ghana who can assist with charitable giving.
                </p>
                <Button variant="outline" className="w-full">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Directory
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-500 to-secondary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-primary-100 mb-8 leading-relaxed">
            Our development team is standing by to help you create a giving plan that maximizes your impact and meets your financial goals.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
              <CardContent className="p-6 text-white">
                <Phone className="w-8 h-8 mb-4 mx-auto" />
                <h3 className="text-lg font-semibold mb-2">Call Us</h3>
                <p className="text-primary-100 mb-2">Development Office</p>
                <p className="text-xl font-semibold">+233 (0) 302 123 456</p>
                <p className="text-sm text-primary-200 mt-2">Monday - Friday, 8:00 AM - 5:00 PM</p>
              </CardContent>
            </Card>

            <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
              <CardContent className="p-6 text-white">
                <Mail className="w-8 h-8 mb-4 mx-auto" />
                <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                <p className="text-primary-100 mb-2">Development Team</p>
                <p className="text-xl font-semibold">giving@ghanacancerlifeline.org</p>
                <p className="text-sm text-primary-200 mt-2">We respond within 24 hours</p>
              </CardContent>
            </Card>
          </div>

          <Button 
            size="lg" 
            variant="secondary" 
            className="bg-white text-primary-600 hover:bg-primary-50"
            onClick={() => {
              const element = document.getElementById('contact-form');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Schedule a Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default OtherWaysToGive;
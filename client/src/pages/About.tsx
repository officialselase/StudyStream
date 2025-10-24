import { Target, Eye, Heart, ShieldCheck, Users, Unlock, BookOpen, Bot, MapPin, Mail, Phone, Calendar, Award, Globe } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "Approaching every interaction with empathy and understanding",
      color: "blue",
    },
    {
      icon: ShieldCheck,
      title: "Trust",
      description: "Providing reliable, medically-reviewed information and maintaining privacy",
      color: "green",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building connections that provide strength and hope",
      color: "purple",
    },
    {
      icon: Unlock,
      title: "Accessibility",
      description: "Ensuring our platform is available to all who need support",
      color: "orange",
    },
  ];

  const milestones = [
    {
      year: "2020",
      title: "Foundation",
      description: "Ghana Cancer Lifeline was founded by a group of healthcare professionals, cancer survivors, and community advocates who recognized the urgent need for comprehensive cancer support in Ghana.",
      icon: Heart,
      color: "primary",
    },
    {
      year: "2021",
      title: "Community Building",
      description: "Launched our first support groups and began building partnerships with major hospitals in Accra, Kumasi, and Tamale to better serve patients across the country.",
      icon: Users,
      color: "secondary",
    },
    {
      year: "2022",
      title: "Digital Innovation",
      description: "Developed our AI-powered support assistant and launched the online community platform, making support accessible 24/7 to anyone with internet access.",
      icon: Bot,
      color: "accent",
    },
    {
      year: "2023",
      title: "National Expansion",
      description: "Expanded our reach to all 16 regions of Ghana, establishing partnerships with over 50 healthcare facilities and training 200+ community health workers.",
      icon: Globe,
      color: "green",
    },
    {
      year: "2024",
      title: "Recognition & Growth",
      description: "Received national recognition from the Ghana Health Service and international partnerships, serving over 15,000 patients and families across Ghana.",
      icon: Award,
      color: "blue",
    },
  ];

  const offerings = [
    {
      icon: Users,
      title: "Specialized Support Forums",
      description: "Connect with others in dedicated spaces for different cancer types, caregivers, survivors, and those seeking emotional support.",
      color: "primary",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Information Hub",
      description: "Access medically-reviewed articles, treatment information, and a directory of Ghanaian healthcare resources and support organizations.",
      color: "secondary",
    },
    {
      icon: Bot,
      title: "AI-Powered Support Assistant",
      description: "Get instant, reliable answers to cancer-related questions from our AI assistant, available 24/7 to provide information and guidance.",
      color: "accent",
    },
    {
      icon: MapPin,
      title: "Local Ghana Focus",
      description: "Tailored content addressing the unique challenges and resources available for cancer care in Ghana.",
      color: "green",
    },
  ];

  const getColorClasses = (color: string, type: "bg" | "text" = "bg") => {
    const bgColors = {
      blue: "bg-blue-100",
      green: "bg-green-100",
      purple: "bg-purple-100",
      orange: "bg-orange-100",
      primary: "bg-primary-100",
      secondary: "bg-secondary-100",
      accent: "bg-accent-100",
    };

    const textColors = {
      blue: "text-blue-600",
      green: "text-green-600",
      purple: "text-purple-600",
      orange: "text-orange-600",
      primary: "text-primary-600",
      secondary: "text-secondary-600",
      accent: "text-accent-600",
    };

    return type === "bg" ? bgColors[color as keyof typeof bgColors] : textColors[color as keyof typeof textColors];
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">Learn About Us</h1>
        <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          Ghana Cancer Lifeline is more than a platform—we're a movement dedicated to transforming cancer care and support across Ghana through community, innovation, and compassionate care.
        </p>
      </div>

      {/* Organization History */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Our Journey</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            From a small group of passionate advocates to a nationwide network of support, discover how Ghana Cancer Lifeline has grown to serve thousands of families across Ghana.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-200 via-secondary-200 to-accent-200 rounded-full"></div>
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const IconComponent = milestone.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div key={index} className={`flex items-center ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`w-5/12 ${isEven ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
                      <div className={`inline-flex items-center mb-3 ${isEven ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 ${getColorClasses(milestone.color)} rounded-lg flex items-center justify-center ${isEven ? 'ml-3' : 'mr-3'}`}>
                          <IconComponent className={`w-5 h-5 ${getColorClasses(milestone.color, "text")}`} />
                        </div>
                        <span className="text-2xl font-bold text-slate-800">{milestone.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 mb-3">{milestone.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="w-2/12 flex justify-center">
                    <div className={`w-6 h-6 ${getColorClasses(milestone.color)} rounded-full border-4 border-white shadow-lg z-10`}></div>
                  </div>
                  
                  {/* Empty space */}
                  <div className="w-5/12"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Our Purpose</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Everything we do is guided by our mission to serve and our vision for the future of cancer care in Ghana.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-200 rounded-full -translate-y-16 translate-x-16 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-300 rounded-full translate-y-12 -translate-x-12 opacity-30"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-6">Our Mission</h3>
              <p className="text-slate-700 leading-relaxed text-lg">
                To provide a compassionate, reliable, and accessible platform where individuals affected by cancer in Ghana can find support, share experiences, access accurate information, and connect with others who understand their journey. We strive to break down barriers to care and create a community where no one faces cancer alone.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-200 rounded-full -translate-y-16 translate-x-16 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary-300 rounded-full translate-y-12 -translate-x-12 opacity-30"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-secondary-500 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-6">Our Vision</h3>
              <p className="text-slate-700 leading-relaxed text-lg">
                To become the leading digital lifeline for cancer support in Ghana, fostering hope, empowerment, and healing through community connection, reliable information, and innovative support tools. We envision a Ghana where every person affected by cancer has access to the support, resources, and community they need to thrive.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Our Values</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            These core values guide every decision we make and every interaction we have with our community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 text-center group">
                <div className={`w-20 h-20 ${getColorClasses(value.color)} rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200`}>
                  <IconComponent className={`w-10 h-10 ${getColorClasses(value.color, "text")}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* What We Offer */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">What We Offer</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Our comprehensive platform provides multiple ways to access support, information, and community connection.
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-50 to-primary-50 rounded-3xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8">
            {offerings.map((offering, index) => {
              const IconComponent = offering.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
                  <div className="flex items-start">
                    <div className={`w-12 h-12 ${getColorClasses(offering.color)} rounded-2xl flex items-center justify-center mr-4 flex-shrink-0`}>
                      <IconComponent className={`w-6 h-6 ${getColorClasses(offering.color, "text")}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 mb-3">{offering.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{offering.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Impact & Statistics */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Our Impact</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Since our founding, we've been privileged to support thousands of individuals and families across Ghana in their cancer journey.
          </p>
        </div>

        <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 lg:p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">15,000+</div>
              <div className="text-primary-100 font-medium">Patients Supported</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">200+</div>
              <div className="text-primary-100 font-medium">Healthcare Partners</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">16</div>
              <div className="text-primary-100 font-medium">Regions Covered</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">24/7</div>
              <div className="text-primary-100 font-medium">Support Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">Get in Touch</h2>
        <p className="text-lg text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Have questions, suggestions, or need support? We're here to help. Reach out to our team and we'll get back to you as soon as possible.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-slate-50 rounded-2xl p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Email</h3>
            <p className="text-slate-600">support@ghanacancerlifeline.org</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Phone</h3>
            <p className="text-slate-600">+233 20 123 4567</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Location</h3>
            <p className="text-slate-600">Accra, Ghana</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200">
            Contact Us
          </button>
          <button className="px-8 py-4 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors duration-200">
            Join Our Community
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;

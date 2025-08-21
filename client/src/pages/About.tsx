import { Target, Eye, Heart, ShieldCheck, Users, Unlock, BookOpen, Bot, MapPin, Mail, Phone } from "lucide-react";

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">About Ghana Cancer Lifeline</h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
          We're dedicated to creating a supportive online community for cancer patients, survivors, and caregivers in Ghana.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
            <Target className="w-6 h-6 text-primary-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h2>
          <p className="text-slate-600 leading-relaxed">
            To provide a compassionate, reliable, and accessible platform where individuals affected by cancer in Ghana can find support, share experiences, access accurate information, and connect with others who understand their journey.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mb-6">
            <Eye className="w-6 h-6 text-secondary-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Our Vision</h2>
          <p className="text-slate-600 leading-relaxed">
            To become the leading digital lifeline for cancer support in Ghana, fostering hope, empowerment, and healing through community connection, reliable information, and innovative support tools.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="bg-white rounded-2xl p-8 shadow-lg mb-16">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Our Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 ${getColorClasses(value.color)} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className={`w-8 h-8 ${getColorClasses(value.color, "text")}`} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{value.title}</h3>
                <p className="text-slate-600 text-sm">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* What We Offer */}
      <div className="bg-slate-50 rounded-2xl p-8 mb-16">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">What We Offer</h2>
        <div className="space-y-6">
          {offerings.map((offering, index) => {
            const IconComponent = offering.icon;
            return (
              <div key={index} className="flex items-start">
                <div className={`w-8 h-8 ${getColorClasses(offering.color)} rounded-xl flex items-center justify-center mr-4 flex-shrink-0 mt-1`}>
                  <IconComponent className={`w-5 h-5 ${getColorClasses(offering.color, "text")}`} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{offering.title}</h3>
                  <p className="text-slate-600">{offering.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">Get in Touch</h2>
        <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
          Have questions, suggestions, or need support? We're here to help. Reach out to our team and we'll get back to you as soon as possible.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Email</h3>
            <p className="text-slate-600">support@ghanacancerlifeline.org</p>
          </div>

          <div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Phone</h3>
            <p className="text-slate-600">+233 20 123 4567</p>
          </div>

          <div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Location</h3>
            <p className="text-slate-600">Accra, Ghana</p>
          </div>
        </div>

        <button className="px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200">
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default About;

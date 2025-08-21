import { Search, Brain, Activity, Zap, Heart, MapPin, Shield, AlertTriangle, Phone, Globe, Mail } from "lucide-react";
import { useState } from "react";

const Information = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    {
      icon: Brain,
      title: "Understanding Cancer",
      description: "Learn about cancer basics, how it develops, and general treatment approaches.",
      articles: 12,
      color: "blue",
    },
    {
      icon: Activity,
      title: "Common Cancer Types",
      description: "Detailed information about breast, cervical, prostate, and other common cancers.",
      articles: 18,
      color: "pink",
    },
    {
      icon: Zap,
      title: "Treatment Options",
      description: "Comprehensive guides on surgery, chemotherapy, radiation, and other treatments.",
      articles: 15,
      color: "green",
    },
    {
      icon: Heart,
      title: "Coping & Wellness",
      description: "Mental health support, nutrition guidance, and lifestyle recommendations.",
      articles: 22,
      color: "purple",
    },
    {
      icon: MapPin,
      title: "Local Ghanaian Resources",
      description: "Healthcare facilities, support groups, and financial assistance in Ghana.",
      articles: 8,
      color: "orange",
    },
    {
      icon: Shield,
      title: "Prevention & Screening",
      description: "Early detection methods, screening guidelines, and prevention strategies.",
      articles: 14,
      color: "teal",
    },
  ];

  const resources = [
    {
      name: "Korle-Bu Teaching Hospital - National Cancer Center",
      description: "Ghana's premier cancer treatment facility offering comprehensive oncology services.",
      location: "Accra, Ghana",
      phone: "+233 30 202 3820",
      color: "primary",
    },
    {
      name: "Peace and Love Hospital",
      description: "Specialized cancer care with modern radiotherapy and chemotherapy facilities.",
      location: "Kumasi, Ghana",
      phone: "+233 32 202 4567",
      color: "secondary",
    },
    {
      name: "Ghana Cancer Society",
      description: "Non-profit organization providing support, advocacy, and awareness programs.",
      website: "www.ghanacancersociety.org",
      email: "info@ghanacancersociety.org",
      color: "accent",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600",
      pink: "bg-pink-100 text-pink-600",
      green: "bg-green-100 text-green-600",
      purple: "bg-purple-100 text-purple-600",
      orange: "bg-orange-100 text-orange-600",
      teal: "bg-teal-100 text-teal-600",
      primary: "border-primary-500",
      secondary: "border-secondary-500",
      accent: "border-accent-500",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Information Hub</h1>
        <p className="text-xl text-slate-600 mb-8">
          Access reliable, medically-reviewed information about cancer, treatments, and local resources in Ghana.
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search for information..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Information Categories */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {categories.map((category, index) => {
          const IconComponent = category.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${getColorClasses(category.color)}`}>
                <IconComponent className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">{category.title}</h3>
              <p className="text-slate-600 mb-4">{category.description}</p>
              <span className={`font-semibold text-sm ${category.color === 'blue' ? 'text-blue-600' : 
                category.color === 'pink' ? 'text-pink-600' :
                category.color === 'green' ? 'text-green-600' :
                category.color === 'purple' ? 'text-purple-600' :
                category.color === 'orange' ? 'text-orange-600' :
                'text-teal-600'}`}>
                {category.articles} Articles
              </span>
            </div>
          );
        })}
      </div>

      {/* Resource Directory */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Resource Directory</h2>
        <div className="space-y-6">
          {resources.map((resource, index) => (
            <div key={index} className={`border-l-4 pl-6 ${getColorClasses(resource.color)}`}>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{resource.name}</h3>
              <p className="text-slate-600 mb-2">{resource.description}</p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                {resource.location && (
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {resource.location}
                  </span>
                )}
                {resource.phone && (
                  <span className="flex items-center">
                    <Phone className="w-4 h-4 mr-1" />
                    {resource.phone}
                  </span>
                )}
                {resource.website && (
                  <span className="flex items-center">
                    <Globe className="w-4 h-4 mr-1" />
                    {resource.website}
                  </span>
                )}
                {resource.email && (
                  <span className="flex items-center">
                    <Mail className="w-4 h-4 mr-1" />
                    {resource.email}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-12 bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-xl">
        <div className="flex">
          <div className="flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
          </div>
          <div className="ml-4">
            <p className="text-amber-700">
              All information provided is for general knowledge and educational purposes only. This content is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Information;

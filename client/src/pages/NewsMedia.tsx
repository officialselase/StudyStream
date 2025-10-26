import { Newspaper, Calendar, ExternalLink, Download, Award, Users, Heart, Globe } from "lucide-react";

const NewsMedia = () => {
  const pressReleases = [
    {
      id: 1,
      title: "Ghana Cancer Lifeline Launches AI-Powered Support Assistant",
      date: "2024-03-15",
      excerpt: "Revolutionary AI technology now provides 24/7 cancer support and information to patients across Ghana, breaking down barriers to care access.",
      category: "Technology",
      featured: true,
    },
    {
      id: 2,
      title: "Partnership with Ghana Health Service Expands Cancer Support Nationwide",
      date: "2024-02-28",
      excerpt: "New collaboration brings comprehensive cancer support services to all 16 regions of Ghana through integrated healthcare delivery.",
      category: "Partnership",
      featured: true,
    },
    {
      id: 3,
      title: "15,000 Patients Milestone: Ghana Cancer Lifeline Celebrates Major Impact",
      date: "2024-01-20",
      excerpt: "Platform reaches significant milestone in serving cancer patients and families across Ghana with community support and resources.",
      category: "Milestone",
      featured: false,
    },
    {
      id: 4,
      title: "New Mental Health Support Forums Launch for Cancer Patients",
      date: "2023-12-10",
      excerpt: "Specialized mental health support spaces now available to address the psychological aspects of cancer care in Ghana.",
      category: "Community",
      featured: false,
    },
    {
      id: 5,
      title: "Ghana Cancer Lifeline Receives National Healthcare Innovation Award",
      date: "2023-11-05",
      excerpt: "Platform recognized for outstanding contribution to digital healthcare innovation and community support in Ghana.",
      category: "Recognition",
      featured: false,
    },
  ];

  const mediaCoverage = [
    {
      id: 1,
      outlet: "Ghana Broadcasting Corporation",
      title: "Digital Revolution in Cancer Care: How Technology is Transforming Support",
      date: "2024-03-20",
      type: "TV Interview",
      link: "#",
    },
    {
      id: 2,
      outlet: "Daily Graphic",
      title: "Breaking Barriers: Online Platform Connects Cancer Patients Nationwide",
      date: "2024-03-10",
      type: "Feature Article",
      link: "#",
    },
    {
      id: 3,
      outlet: "Joy FM",
      title: "Ghana Cancer Lifeline: Providing Hope Through Community Connection",
      date: "2024-02-25",
      type: "Radio Interview",
      link: "#",
    },
    {
      id: 4,
      outlet: "Graphic Online",
      title: "AI Assistant Revolutionizes Cancer Support in Ghana",
      date: "2024-02-15",
      type: "News Article",
      link: "#",
    },
    {
      id: 5,
      outlet: "Citi FM",
      title: "Mental Health Support for Cancer Patients: A New Approach",
      date: "2024-01-30",
      type: "Radio Feature",
      link: "#",
    },
  ];

  const publications = [
    {
      id: 1,
      title: "Digital Health Platforms and Cancer Support: The Ghana Experience",
      authors: "Dr. Kwame Asante, Dr. Ama Osei, Prof. John Mensah",
      journal: "African Journal of Digital Health",
      date: "2024-02-01",
      type: "Research Paper",
      downloadLink: "#",
    },
    {
      id: 2,
      title: "Community-Driven Cancer Support: Lessons from Ghana Cancer Lifeline",
      authors: "Dr. Ama Osei, Sarah Adjei, Dr. Kwame Asante",
      journal: "Global Health Innovation Review",
      date: "2023-12-15",
      type: "Case Study",
      downloadLink: "#",
    },
    {
      id: 3,
      title: "AI in Healthcare: Transforming Cancer Support in Sub-Saharan Africa",
      authors: "Prof. John Mensah, Dr. Kwame Asante",
      journal: "International Journal of Medical Informatics",
      date: "2023-11-20",
      type: "Research Paper",
      downloadLink: "#",
    },
    {
      id: 4,
      title: "Annual Impact Report 2023: Ghana Cancer Lifeline",
      authors: "Ghana Cancer Lifeline Team",
      journal: "Internal Publication",
      date: "2023-12-31",
      type: "Annual Report",
      downloadLink: "#",
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      Technology: "bg-blue-100 text-blue-800",
      Partnership: "bg-green-100 text-green-800",
      Milestone: "bg-purple-100 text-purple-800",
      Community: "bg-orange-100 text-orange-800",
      Recognition: "bg-yellow-100 text-yellow-800",
    };
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const getTypeColor = (type: string) => {
    const colors = {
      "TV Interview": "bg-red-100 text-red-800",
      "Feature Article": "bg-blue-100 text-blue-800",
      "Radio Interview": "bg-green-100 text-green-800",
      "News Article": "bg-purple-100 text-purple-800",
      "Radio Feature": "bg-orange-100 text-orange-800",
      "Research Paper": "bg-indigo-100 text-indigo-800",
      "Case Study": "bg-teal-100 text-teal-800",
      "Annual Report": "bg-pink-100 text-pink-800",
    };
    return colors[type as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">News and Media</h1>
        <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          Stay updated with the latest news, press releases, media coverage, and publications from Ghana Cancer Lifeline. 
          Discover our impact, innovations, and ongoing commitment to transforming cancer care in Ghana.
        </p>
      </div>

      {/* Featured Press Releases */}
      <div className="mb-20">
        <div className="flex items-center mb-8">
          <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center mr-4">
            <Newspaper className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Featured Press Releases</h2>
            <p className="text-slate-600">Latest announcements and major updates</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {pressReleases.filter(release => release.featured).map((release) => (
            <div key={release.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200 border border-slate-100">
              <div className="flex items-start justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(release.category)}`}>
                  {release.category}
                </span>
                <div className="flex items-center text-slate-500 text-sm">
                  <Calendar className="w-4 h-4 mr-1" />
                  {formatDate(release.date)}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4 leading-tight">{release.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">{release.excerpt}</p>
              <button className="flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-200">
                Read Full Release
                <ExternalLink className="w-4 h-4 ml-2" />
              </button>
            </div>
          ))}
        </div>

        {/* All Press Releases */}
        <div className="bg-slate-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">All Press Releases</h3>
          <div className="space-y-4">
            {pressReleases.filter(release => !release.featured).map((release) => (
              <div key={release.id} className="bg-white rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium mr-3 ${getCategoryColor(release.category)}`}>
                        {release.category}
                      </span>
                      <span className="text-slate-500 text-sm">{formatDate(release.date)}</span>
                    </div>
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">{release.title}</h4>
                    <p className="text-slate-600 text-sm">{release.excerpt}</p>
                  </div>
                  <button className="ml-4 text-primary-600 hover:text-primary-700 transition-colors duration-200">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Media Coverage */}
      <div className="mb-20">
        <div className="flex items-center mb-8">
          <div className="w-12 h-12 bg-secondary-100 rounded-2xl flex items-center justify-center mr-4">
            <Globe className="w-6 h-6 text-secondary-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Media Coverage</h2>
            <p className="text-slate-600">How the media is covering our work and impact</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="space-y-6">
            {mediaCoverage.map((coverage) => (
              <div key={coverage.id} className="border-b border-slate-100 last:border-b-0 pb-6 last:pb-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium mr-3 ${getTypeColor(coverage.type)}`}>
                        {coverage.type}
                      </span>
                      <span className="text-slate-500 text-sm">{formatDate(coverage.date)}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">{coverage.title}</h3>
                    <p className="text-slate-600 font-medium">{coverage.outlet}</p>
                  </div>
                  <a 
                    href={coverage.link}
                    className="ml-4 flex items-center text-primary-600 hover:text-primary-700 transition-colors duration-200"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Publications */}
      <div className="mb-20">
        <div className="flex items-center mb-8">
          <div className="w-12 h-12 bg-accent-100 rounded-2xl flex items-center justify-center mr-4">
            <Award className="w-6 h-6 text-accent-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Publications</h2>
            <p className="text-slate-600">Research papers, reports, and academic publications</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {publications.map((publication) => (
            <div key={publication.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(publication.type)}`}>
                  {publication.type}
                </span>
                <span className="text-slate-500 text-sm">{formatDate(publication.date)}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3 leading-tight">{publication.title}</h3>
              <p className="text-slate-600 text-sm mb-2">
                <strong>Authors:</strong> {publication.authors}
              </p>
              <p className="text-slate-600 text-sm mb-4">
                <strong>Published in:</strong> {publication.journal}
              </p>
              <a 
                href={publication.downloadLink}
                className="flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-200"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Media Kit & Contact */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-3xl p-8 lg:p-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Media Kit & Press Contact</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Need high-resolution images, logos, or want to schedule an interview? 
            Download our media kit or contact our press team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl p-6 text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Download className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Media Kit</h3>
            <p className="text-slate-600 mb-4">
              Download logos, images, fact sheets, and brand guidelines
            </p>
            <button className="px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200">
              Download Media Kit
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 text-center">
            <div className="w-16 h-16 bg-secondary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-secondary-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Press Contact</h3>
            <p className="text-slate-600 mb-4">
              Get in touch with our media relations team for interviews and inquiries
            </p>
            <div className="space-y-2 text-sm text-slate-600 mb-4">
              <p><strong>Email:</strong> press@ghanacancerlifeline.org</p>
              <p><strong>Phone:</strong> +233 20 123 4567</p>
            </div>
            <button className="px-6 py-3 bg-secondary-500 text-white rounded-xl font-semibold hover:bg-secondary-600 transition-colors duration-200">
              Contact Press Team
            </button>
          </div>
        </div>

        <div className="text-center">
          <div className="bg-white rounded-2xl p-6 inline-block">
            <div className="flex items-center justify-center mb-3">
              <Heart className="w-6 h-6 text-red-500 mr-2" />
              <span className="text-lg font-semibold text-slate-800">Follow Our Story</span>
            </div>
            <p className="text-slate-600 mb-4">
              Stay connected with our latest updates and impact stories
            </p>
            <div className="flex justify-center space-x-4">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200">
                Facebook
              </button>
              <button className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors duration-200">
                Twitter
              </button>
              <button className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors duration-200">
                LinkedIn
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsMedia;
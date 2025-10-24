import { Target, Users, Heart, TrendingUp, Award, MapPin, BookOpen, Stethoscope, Shield, Globe, Calendar, CheckCircle } from "lucide-react";

const HealthEquity = () => {
  const programs = [
    {
      icon: Users,
      title: "Community Health Worker Program",
      description: "Training local health workers to provide cancer education and support in rural communities across Ghana.",
      impact: "200+ trained workers",
      color: "blue",
      status: "Active",
    },
    {
      icon: Stethoscope,
      title: "Early Detection Initiative",
      description: "Mobile screening units providing free cancer screenings in underserved areas.",
      impact: "15,000+ screenings",
      color: "green",
      status: "Expanding",
    },
    {
      icon: BookOpen,
      title: "Health Literacy Campaign",
      description: "Educational programs in local languages to improve cancer awareness and prevention knowledge.",
      impact: "50,000+ reached",
      color: "purple",
      status: "Active",
    },
    {
      icon: Heart,
      title: "Patient Navigation Services",
      description: "Dedicated navigators helping patients access care and navigate the healthcare system.",
      impact: "5,000+ patients guided",
      color: "red",
      status: "Active",
    },
    {
      icon: Shield,
      title: "Financial Assistance Program",
      description: "Providing financial support for treatment costs and transportation to healthcare facilities.",
      impact: "₵2M+ distributed",
      color: "orange",
      status: "Active",
    },
    {
      icon: Globe,
      title: "Telemedicine Network",
      description: "Connecting rural patients with oncology specialists through digital health platforms.",
      impact: "1,000+ consultations",
      color: "teal",
      status: "Pilot",
    },
  ];

  const initiatives = [
    {
      title: "Ghana Cancer Registry Enhancement",
      description: "Partnering with the Ghana Health Service to improve cancer data collection and reporting nationwide.",
      timeline: "2023-2025",
      partners: ["Ghana Health Service", "WHO Ghana", "University of Ghana"],
      outcomes: [
        "Standardized data collection protocols",
        "Real-time reporting system",
        "Improved treatment planning"
      ]
    },
    {
      title: "Rural Cancer Care Access Project",
      description: "Establishing satellite cancer care centers in underserved regions to reduce travel barriers.",
      timeline: "2024-2026",
      partners: ["Ministry of Health", "Regional Hospitals", "International Partners"],
      outcomes: [
        "5 new satellite centers",
        "Reduced travel time by 60%",
        "Increased treatment completion rates"
      ]
    },
    {
      title: "Cancer Prevention in Schools",
      description: "Comprehensive cancer prevention education program for secondary schools across Ghana.",
      timeline: "2024-2027",
      partners: ["Ghana Education Service", "UNICEF Ghana", "Local Schools"],
      outcomes: [
        "500+ schools reached",
        "100,000+ students educated",
        "Teacher training programs"
      ]
    }
  ];

  const getColorClasses = (color: string, type: "bg" | "text" | "border" = "bg") => {
    const colorMap = {
      blue: { bg: "bg-blue-100", text: "text-blue-600", border: "border-blue-200" },
      green: { bg: "bg-green-100", text: "text-green-600", border: "border-green-200" },
      purple: { bg: "bg-purple-100", text: "text-purple-600", border: "border-purple-200" },
      red: { bg: "bg-red-100", text: "text-red-600", border: "border-red-200" },
      orange: { bg: "bg-orange-100", text: "text-orange-600", border: "border-orange-200" },
      teal: { bg: "bg-teal-100", text: "text-teal-600", border: "border-teal-200" },
    };
    return colorMap[color as keyof typeof colorMap]?.[type] || colorMap.blue[type];
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">Health Equity in Action</h1>
        <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          Transforming cancer care in Ghana through innovative programs, strategic initiatives, and measurable impact. 
          We're working to ensure every Ghanaian has access to quality cancer prevention, treatment, and support services.
        </p>
      </div>      {/* Im
pact Statistics */}
      <div className="mb-20">
        <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 lg:p-12 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Impact by the Numbers</h2>
            <p className="text-primary-100 text-lg max-w-3xl mx-auto">
              Measurable progress toward health equity in cancer care across Ghana
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-4xl lg:text-5xl font-bold mb-2">71,000+</div>
              <div className="text-primary-100 font-medium">Lives Impacted</div>
              <div className="text-sm text-primary-200 mt-1">Through all programs</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-4xl lg:text-5xl font-bold mb-2">16</div>
              <div className="text-primary-100 font-medium">Regions Served</div>
              <div className="text-sm text-primary-200 mt-1">Nationwide coverage</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-4xl lg:text-5xl font-bold mb-2">85%</div>
              <div className="text-primary-100 font-medium">Early Detection Rate</div>
              <div className="text-sm text-primary-200 mt-1">In program areas</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-4xl lg:text-5xl font-bold mb-2">₵5.2M</div>
              <div className="text-primary-100 font-medium">Support Provided</div>
              <div className="text-sm text-primary-200 mt-1">Financial assistance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Programs */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Our Core Programs</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Comprehensive programs addressing the full spectrum of cancer care needs across Ghana
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const IconComponent = program.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 border border-slate-100">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${getColorClasses(program.color)} rounded-2xl flex items-center justify-center`}>
                    <IconComponent className={`w-6 h-6 ${getColorClasses(program.color, "text")}`} />
                  </div>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    program.status === 'Active' ? 'bg-green-100 text-green-700' :
                    program.status === 'Expanding' ? 'bg-blue-100 text-blue-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {program.status}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-3">{program.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-4">{program.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">Impact:</div>
                  <div className={`font-semibold ${getColorClasses(program.color, "text")}`}>
                    {program.impact}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Strategic Initiatives */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Strategic Initiatives</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Long-term initiatives designed to create systemic change in Ghana's cancer care landscape
          </p>
        </div>

        <div className="space-y-8">
          {initiatives.map((initiative, index) => (
            <div key={index} className="bg-gradient-to-br from-slate-50 to-primary-50 rounded-3xl p-8 lg:p-12">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center mr-3">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
                      {initiative.timeline}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-4">{initiative.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-lg mb-6">{initiative.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-slate-800 mb-3">Key Partners</h4>
                    <div className="flex flex-wrap gap-2">
                      {initiative.partners.map((partner, partnerIndex) => (
                        <span key={partnerIndex} className="bg-white px-3 py-1 rounded-full text-sm text-slate-600 border border-slate-200">
                          {partner}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2 text-primary-500" />
                    Expected Outcomes
                  </h4>
                  <div className="space-y-3">
                    {initiative.outcomes.map((outcome, outcomeIndex) => (
                      <div key={outcomeIndex} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-600">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>   
   {/* Regional Impact Map */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Regional Impact</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Our programs are making a difference across all regions of Ghana, with targeted interventions based on local needs
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Greater Accra</h3>
              <p className="text-sm text-slate-600 mb-2">Urban cancer care hub</p>
              <div className="text-2xl font-bold text-blue-600">18,500+</div>
              <div className="text-xs text-slate-500">patients served</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Ashanti</h3>
              <p className="text-sm text-slate-600 mb-2">Regional treatment center</p>
              <div className="text-2xl font-bold text-green-600">12,300+</div>
              <div className="text-xs text-slate-500">patients served</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Northern</h3>
              <p className="text-sm text-slate-600 mb-2">Mobile screening focus</p>
              <div className="text-2xl font-bold text-purple-600">8,700+</div>
              <div className="text-xs text-slate-500">screenings conducted</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Other Regions</h3>
              <p className="text-sm text-slate-600 mb-2">Community outreach</p>
              <div className="text-2xl font-bold text-orange-600">31,500+</div>
              <div className="text-xs text-slate-500">people reached</div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-6">
            <div className="flex items-center justify-center">
              <Globe className="w-6 h-6 text-primary-600 mr-3" />
              <span className="text-lg font-semibold text-slate-800">
                Nationwide Coverage: All 16 regions of Ghana actively served
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Success Stories</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Real stories of how our programs are changing lives and communities across Ghana
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 lg:p-10">
            <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Community Health Worker Impact</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              "Through our Community Health Worker program in the Upper East Region, we've seen a 300% increase in early-stage cancer diagnoses. 
              Local health workers like Akosua have become trusted voices in their communities, helping people understand cancer symptoms and 
              encouraging timely medical care."
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center mr-4">
                <span className="text-blue-700 font-semibold">AK</span>
              </div>
              <div>
                <div className="font-semibold text-slate-800">Akosua Mensah</div>
                <div className="text-sm text-slate-600">Community Health Worker, Bolgatanga</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8 lg:p-10">
            <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-6">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Patient Navigation Success</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              "Our Patient Navigation Services helped reduce treatment abandonment rates by 65% in rural areas. 
              Patients like Kwame now have dedicated support throughout their cancer journey, from diagnosis through treatment completion, 
              ensuring they never feel lost in the healthcare system."
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center mr-4">
                <span className="text-green-700 font-semibold">KA</span>
              </div>
              <div>
                <div className="font-semibold text-slate-800">Kwame Asante</div>
                <div className="text-sm text-slate-600">Cancer Survivor, Tamale</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Future Goals */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Looking Ahead</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Our vision for the next phase of health equity advancement in Ghana
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 lg:p-12 text-white">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">2025 Goals</h3>
              <ul className="space-y-2 text-slate-300">
                <li>• 100,000+ lives impacted</li>
                <li>• 10 new satellite centers</li>
                <li>• 95% early detection rate</li>
                <li>• ₵10M support distributed</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">2030 Vision</h3>
              <ul className="space-y-2 text-slate-300">
                <li>• Universal cancer screening</li>
                <li>• AI-powered diagnostics</li>
                <li>• Precision medicine access</li>
                <li>• Regional research centers</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Global Impact</h3>
              <ul className="space-y-2 text-slate-300">
                <li>• West Africa model</li>
                <li>• International partnerships</li>
                <li>• Research collaborations</li>
                <li>• Knowledge sharing</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 lg:p-12 text-white text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-6">Join Our Mission</h2>
        <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto leading-relaxed">
          Health equity in cancer care is achievable, but it requires collective action. 
          Partner with us to expand these life-saving programs and create lasting change in Ghana's healthcare landscape.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-primary-50 transition-colors duration-200">
            Become a Partner
          </button>
          <button className="px-8 py-4 bg-accent-500 text-white rounded-xl font-semibold hover:bg-accent-600 transition-colors duration-200">
            Support Our Programs
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors duration-200">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default HealthEquity;
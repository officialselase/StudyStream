import { DollarSign, TrendingUp, PieChart, FileText, Download, Eye, Shield, Award, Users, Heart, Building, Target, Calendar, CheckCircle } from "lucide-react";

const Financials = () => {
  const financialHighlights = [
    {
      metric: "Total Revenue 2023",
      value: "GH₵ 2.4M",
      change: "+18%",
      trend: "up",
      description: "Increased funding from grants and donations"
    },
    {
      metric: "Program Expenses",
      value: "87%",
      change: "+2%",
      trend: "up",
      description: "Direct investment in patient support programs"
    },
    {
      metric: "Administrative Costs",
      value: "8%",
      change: "-1%",
      trend: "down",
      description: "Efficient operations and cost management"
    },
    {
      metric: "Fundraising Costs",
      value: "5%",
      change: "0%",
      trend: "stable",
      description: "Sustainable fundraising efficiency"
    }
  ];

  const annualReports = [
    {
      year: "2023",
      title: "Annual Report 2023: Expanding Hope Across Ghana",
      description: "Our most comprehensive year yet, reaching 15,000+ patients and families across all 16 regions of Ghana.",
      highlights: [
        "Launched AI-powered support assistant",
        "Expanded to 200+ healthcare partnerships",
        "Achieved 87% program expense ratio",
        "Served patients in all 16 regions"
      ],
      fileSize: "4.2 MB",
      pages: 48,
      isAvailable: true
    },
    {
      year: "2022",
      title: "Annual Report 2022: Building Stronger Communities",
      description: "A year of growth and innovation, establishing our digital platform and expanding community partnerships.",
      highlights: [
        "Launched online community platform",
        "Established 150+ healthcare partnerships",
        "Trained 200+ community health workers",
        "Achieved 85% program expense ratio"
      ],
      fileSize: "3.8 MB",
      pages: 42,
      isAvailable: true
    },
    {
      year: "2021",
      title: "Annual Report 2021: Resilience Through Innovation",
      description: "Adapting to challenges while maintaining essential support services during unprecedented times.",
      highlights: [
        "Maintained services during COVID-19",
        "Launched virtual support groups",
        "Reached 8,000+ patients and families",
        "Achieved 83% program expense ratio"
      ],
      fileSize: "3.5 MB",
      pages: 38,
      isAvailable: true
    },
    {
      year: "2020",
      title: "Annual Report 2020: Foundation Year",
      description: "Our founding year, establishing the organization and beginning our mission to support cancer patients in Ghana.",
      highlights: [
        "Founded Ghana Cancer Lifeline",
        "Established first support groups",
        "Built partnerships with major hospitals",
        "Served 3,000+ patients and families"
      ],
      fileSize: "2.9 MB",
      pages: 32,
      isAvailable: true
    }
  ];

  const impactMetrics = [
    {
      category: "Patient Support",
      metrics: [
        { label: "Patients Served", value: "15,247", period: "2023" },
        { label: "Support Sessions", value: "45,680", period: "2023" },
        { label: "AI Interactions", value: "128,500", period: "2023" },
        { label: "Forum Posts", value: "23,400", period: "2023" }
      ],
      icon: Heart,
      color: "primary"
    },
    {
      category: "Community Reach",
      metrics: [
        { label: "Regions Covered", value: "16", period: "All Ghana" },
        { label: "Healthcare Partners", value: "203", period: "2023" },
        { label: "Community Workers Trained", value: "287", period: "2023" },
        { label: "Support Groups", value: "45", period: "Active" }
      ],
      icon: Users,
      color: "secondary"
    },
    {
      category: "Digital Innovation",
      metrics: [
        { label: "Platform Users", value: "28,500", period: "Active" },
        { label: "Mobile App Downloads", value: "12,300", period: "2023" },
        { label: "Website Visits", value: "156,000", period: "2023" },
        { label: "Resource Downloads", value: "89,200", period: "2023" }
      ],
      icon: TrendingUp,
      color: "accent"
    },
    {
      category: "Healthcare Impact",
      metrics: [
        { label: "Early Detection Referrals", value: "2,340", period: "2023" },
        { label: "Treatment Navigation", value: "8,900", period: "Cases" },
        { label: "Palliative Care Support", value: "1,850", period: "Families" },
        { label: "Survivor Network", value: "4,200", period: "Members" }
      ],
      icon: Shield,
      color: "green"
    }
  ];

  const fundingSources = [
    { source: "International Grants", percentage: 45, amount: "GH₵ 1,080,000", color: "primary" },
    { source: "Individual Donations", percentage: 28, amount: "GH₵ 672,000", color: "secondary" },
    { source: "Corporate Partnerships", percentage: 15, amount: "GH₵ 360,000", color: "accent" },
    { source: "Government Support", percentage: 8, amount: "GH₵ 192,000", color: "green" },
    { source: "Fundraising Events", percentage: 4, amount: "GH₵ 96,000", color: "blue" }
  ];

  const expenseBreakdown = [
    { category: "Patient Support Programs", percentage: 65, amount: "GH₵ 1,560,000", color: "primary" },
    { category: "Community Outreach", percentage: 12, amount: "GH₵ 288,000", color: "secondary" },
    { category: "Technology & Innovation", percentage: 10, amount: "GH₵ 240,000", color: "accent" },
    { category: "Administrative Costs", percentage: 8, amount: "GH₵ 192,000", color: "orange" },
    { category: "Fundraising Expenses", percentage: 5, amount: "GH₵ 120,000", color: "blue" }
  ];

  const transparencyPrinciples = [
    {
      title: "Open Financial Reporting",
      description: "We publish detailed financial statements and annual reports, making our financial information accessible to all stakeholders.",
      icon: Eye
    },
    {
      title: "Independent Auditing",
      description: "Our finances are audited annually by independent certified public accountants to ensure accuracy and compliance.",
      icon: Shield
    },
    {
      title: "Donor Stewardship",
      description: "We provide regular updates to donors on how their contributions are being used to support our mission.",
      icon: Heart
    },
    {
      title: "Regulatory Compliance",
      description: "We maintain full compliance with Ghana's non-profit regulations and international funding requirements.",
      icon: CheckCircle
    }
  ];

  const getColorClasses = (color: string, type: "bg" | "text" = "bg") => {
    const bgColors = {
      primary: "bg-primary-100",
      secondary: "bg-secondary-100",
      accent: "bg-accent-100",
      green: "bg-green-100",
      blue: "bg-blue-100",
      orange: "bg-orange-100"
    };

    const textColors = {
      primary: "text-primary-600",
      secondary: "text-secondary-600",
      accent: "text-accent-600",
      green: "text-green-600",
      blue: "text-blue-600",
      orange: "text-orange-600"
    };

    return type === "bg" ? bgColors[color as keyof typeof bgColors] : textColors[color as keyof typeof textColors];
  };

  const getTrendIcon = (trend: string) => {
    if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-500" />;
    if (trend === "down") return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />;
    return <div className="w-4 h-4 bg-slate-400 rounded-full"></div>;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">Financial Transparency</h1>
        <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          Ghana Cancer Lifeline is committed to complete financial transparency. We believe our donors, partners, 
          and the communities we serve deserve to know exactly how their support is being used to advance our mission 
          of providing comprehensive cancer support across Ghana.
        </p>
      </div>

      {/* Financial Highlights */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">2023 Financial Highlights</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Our financial performance demonstrates our commitment to maximizing impact while maintaining fiscal responsibility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {financialHighlights.map((highlight, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="flex items-center justify-between mb-4">
                <DollarSign className="w-8 h-8 text-primary-500" />
                {getTrendIcon(highlight.trend)}
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-2">{highlight.value}</div>
              <div className="text-sm font-medium text-slate-600 mb-2">{highlight.metric}</div>
              <div className="flex items-center text-sm text-slate-500">
                <span className={`mr-2 ${highlight.trend === 'up' ? 'text-green-600' : highlight.trend === 'down' ? 'text-red-600' : 'text-slate-600'}`}>
                  {highlight.change}
                </span>
                <span>{highlight.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Annual Reports */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Annual Reports</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Our annual reports provide comprehensive insights into our programs, impact, and financial performance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {annualReports.map((report, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-200 overflow-hidden">
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
                      <FileText className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-slate-800">{report.year}</div>
                      <div className="text-sm text-slate-500">{report.pages} pages • {report.fileSize}</div>
                    </div>
                  </div>
                  <Calendar className="w-6 h-6 text-slate-400" />
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-3">{report.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{report.description}</p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-slate-800 mb-3">Key Highlights</h4>
                  <ul className="space-y-2">
                    {report.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 text-sm">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <button className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </button>
                  <button className="flex items-center px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors duration-200">
                    <Eye className="w-4 h-4 mr-2" />
                    View Online
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Impact Metrics */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Impact Metrics</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Measuring our impact across patient support, community engagement, and healthcare outcomes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {impactMetrics.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 ${getColorClasses(category.color)} rounded-xl flex items-center justify-center mr-4`}>
                    <IconComponent className={`w-6 h-6 ${getColorClasses(category.color, "text")}`} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{category.category}</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {category.metrics.map((metric, mIndex) => (
                    <div key={mIndex} className="text-center">
                      <div className="text-2xl font-bold text-slate-800 mb-1">{metric.value}</div>
                      <div className="text-sm font-medium text-slate-600 mb-1">{metric.label}</div>
                      <div className="text-xs text-slate-500">{metric.period}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Financial Breakdown */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Financial Breakdown</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Transparent breakdown of our revenue sources and how we allocate resources to maximize impact.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Revenue Sources */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <PieChart className="w-8 h-8 text-primary-500 mr-3" />
              <h3 className="text-2xl font-bold text-slate-800">Revenue Sources 2023</h3>
            </div>
            
            <div className="space-y-4">
              {fundingSources.map((source, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center flex-1">
                    <div className={`w-4 h-4 ${getColorClasses(source.color)} rounded mr-3`}></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-slate-800">{source.source}</div>
                      <div className="text-xs text-slate-500">{source.amount}</div>
                    </div>
                  </div>
                  <div className="text-lg font-bold text-slate-800">{source.percentage}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Expense Allocation */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Target className="w-8 h-8 text-secondary-500 mr-3" />
              <h3 className="text-2xl font-bold text-slate-800">Expense Allocation 2023</h3>
            </div>
            
            <div className="space-y-4">
              {expenseBreakdown.map((expense, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center flex-1">
                    <div className={`w-4 h-4 ${getColorClasses(expense.color)} rounded mr-3`}></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-slate-800">{expense.category}</div>
                      <div className="text-xs text-slate-500">{expense.amount}</div>
                    </div>
                  </div>
                  <div className="text-lg font-bold text-slate-800">{expense.percentage}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Transparency Principles */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Our Commitment to Transparency</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            We believe transparency builds trust and accountability, essential foundations for effective cancer support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {transparencyPrinciples.map((principle, index) => {
            const IconComponent = principle.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-200">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-3">{principle.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{principle.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Financial Documents & Resources */}
      <div className="bg-gradient-to-br from-slate-50 to-primary-50 rounded-3xl p-8 lg:p-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Financial Documents & Resources</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Access our complete financial documentation, audit reports, and transparency resources.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Audit Reports</h3>
            <p className="text-slate-600 mb-4">Independent financial audits and compliance reports</p>
            <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200">
              View Reports
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Tax Documents</h3>
            <p className="text-slate-600 mb-4">Non-profit registration and tax-exempt status documentation</p>
            <button className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200">
              Download Forms
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">Certifications</h3>
            <p className="text-slate-600 mb-4">Organizational certifications and accreditations</p>
            <button className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors duration-200">
              View Credentials
            </button>
          </div>
        </div>

        <div className="text-center">
          <p className="text-slate-600 mb-6">
            Have questions about our finances or need additional documentation? We're committed to complete transparency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200">
              Contact Finance Team
            </button>
            <button className="px-8 py-4 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors duration-200">
              Request Information
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Financials;
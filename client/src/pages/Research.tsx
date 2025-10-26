import React, { useState } from 'react'
import { Search, Download, ExternalLink, Calendar, Users, BookOpen, Presentation, MapPin, Play, BarChart3, TrendingUp, Target, UserCheck, Award, Building2, Mail, Phone, Linkedin, Globe } from 'lucide-react'

interface Publication {
  id: string
  title: string
  authors: string[]
  journal: string
  year: number
  abstract: string
  doi?: string
  pdfUrl?: string
  tags: string[]
  citationCount: number
  type: 'research-paper' | 'review' | 'case-study' | 'clinical-trial'
}

interface ConferencePresentation {
  id: string
  title: string
  presenters: string[]
  conference: string
  location: string
  date: string
  year: number
  abstract: string
  slidesUrl?: string
  videoUrl?: string
  tags: string[]
  type: 'oral' | 'poster' | 'keynote' | 'workshop'
}

interface ResearchMethodology {
  id: string
  title: string
  description: string
  methodology: string
  sampleSize?: number
  duration?: string
  keyFindings: string[]
  implications: string[]
  limitations?: string[]
  futureResearch?: string[]
  tags: string[]
  relatedPublications: string[]
}

interface ResearchTeamMember {
  id: string
  name: string
  title: string
  position: string
  department: string
  institution: string
  expertise: string[]
  bio: string
  education: string[]
  publications: number
  yearsExperience: number
  email?: string
  phone?: string
  linkedin?: string
  website?: string
  image?: string
  achievements: string[]
  currentProjects: string[]
}

interface AdvisoryBoardMember {
  id: string
  name: string
  title: string
  organization: string
  role: string
  expertise: string[]
  bio: string
  achievements: string[]
  yearsInRole: number
  email?: string
  linkedin?: string
  website?: string
  image?: string
  contributions: string[]
}

interface ResearchPartnership {
  id: string
  organizationName: string
  partnershipType: 'academic' | 'clinical' | 'industry' | 'government' | 'ngo'
  description: string
  collaborationAreas: string[]
  startDate: string
  status: 'active' | 'completed' | 'planned'
  keyProjects: string[]
  outcomes: string[]
  contactPerson?: string
  website?: string
  logo?: string
  location: string
}

const mockResearchTeam: ResearchTeamMember[] = [
  {
    id: '1',
    name: 'Prof. Kwame Asante',
    title: 'Professor of Oncology',
    position: 'Principal Investigator & Research Director',
    department: 'Department of Oncology',
    institution: 'University of Ghana Medical School',
    expertise: ['Cancer Epidemiology', 'Clinical Oncology', 'Health Policy', 'Cancer Prevention'],
    bio: 'Prof. Kwame Asante is a leading oncologist and researcher with over 20 years of experience in cancer care and research.',
    education: ['MBChB University of Ghana', 'MD Anderson Fellowship', 'PhD Epidemiology'],
    publications: 45,
    yearsExperience: 20,
    email: 'k.asante@ug.edu.gh',
    achievements: ['Ghana Medical Association Award', 'WHO Cancer Research Excellence Award'],
    currentProjects: ['Multi-Regional Cancer Study', 'Breast Cancer Screening Initiative']
  }
];

const mockMethodologies: ResearchMethodology[] = [
  {
    id: '1',
    title: 'Multi-Regional Cancer Incidence Study in Ghana',
    description: 'Comprehensive epidemiological study examining cancer incidence patterns across all 16 regions of Ghana over a 5-year period.',
    methodology: 'Retrospective cohort study using hospital-based cancer registries, population-based surveys, and national health insurance data. Data collection involved standardized case report forms and quality assurance protocols.',
    sampleSize: 15420,
    duration: '2018-2022 (5 years)',
    keyFindings: [
      'Breast cancer is the most common cancer among women (28.3% of all female cancers)',
      'Cervical cancer incidence varies significantly by region (2.1-fold difference)',
      'Prostate cancer accounts for 35.7% of all male cancers',
      'Late-stage diagnosis occurs in 73% of all cancer cases',
      'Rural areas show 40% lower screening uptake compared to urban areas'
    ],
    implications: [
      'Need for targeted screening programs in high-incidence regions',
      'Early detection campaigns should focus on rural communities',
      'Resource allocation should prioritize breast, cervical, and prostate cancer services',
      'Regional disparities require tailored intervention strategies'
    ],
    limitations: [
      'Hospital-based data may underrepresent rural populations',
      'Some regions had incomplete data collection periods',
      'Socioeconomic factors not fully captured in all datasets'
    ],
    futureResearch: [
      'Population-based cancer registry establishment',
      'Genetic susceptibility studies in Ghanaian populations',
      'Cost-effectiveness analysis of screening programs'
    ],
    tags: ['epidemiology', 'incidence', 'regional-analysis', 'cancer-registry'],
    relatedPublications: ['1', '4']
  },
  {
    id: '2',
    title: 'Breast Cancer Screening Awareness and Barriers Study',
    description: 'Cross-sectional study investigating awareness levels, screening practices, and barriers to breast cancer screening among Ghanaian women.',
    methodology: 'Mixed-methods approach combining structured questionnaires (n=2,847) and focus group discussions (n=24 groups) across urban and rural settings. Stratified random sampling ensured regional representation.',
    sampleSize: 2847,
    duration: '2022-2023 (18 months)',
    keyFindings: [
      'Overall awareness of breast cancer screening: 67.2%',
      'Only 23.4% of eligible women had ever been screened',
      'Main barriers: cost (45.6%), distance to facilities (38.2%), fear (29.1%)',
      'Healthcare provider recommendation increased screening uptake by 3.2x',
      'Educational interventions improved awareness by 34% in intervention communities'
    ],
    implications: [
      'Healthcare provider training on screening recommendations is crucial',
      'Mobile screening units needed for rural areas',
      'Cost subsidies or insurance coverage expansion required',
      'Community education programs show significant impact'
    ],
    limitations: [
      'Self-reported screening history may have recall bias',
      'Some remote communities were inaccessible during rainy season',
      'Cultural sensitivity of screening discussions varied by region'
    ],
    futureResearch: [
      'Longitudinal follow-up of screening behavior changes',
      'Cost-effectiveness of mobile screening programs',
      'Cultural adaptation of screening messages'
    ],
    tags: ['breast-cancer', 'screening', 'awareness', 'barriers', 'mixed-methods'],
    relatedPublications: ['2']
  },
  {
    id: '3',
    title: 'Traditional Medicine Integration in Cancer Care',
    description: 'Qualitative study exploring patient experiences and clinical outcomes when integrating traditional Ghanaian medicine with conventional cancer treatment.',
    methodology: 'Ethnographic approach with in-depth interviews (n=89 patients), healthcare provider interviews (n=34), and traditional healer consultations (n=18). Clinical outcome tracking over 12 months.',
    sampleSize: 89,
    duration: '2021-2022 (24 months)',
    keyFindings: [
      '78% of cancer patients use some form of traditional medicine',
      'Integrated care patients showed 15% better treatment adherence',
      'Reduced anxiety and improved quality of life scores in 67% of cases',
      'No significant adverse interactions when properly coordinated',
      'Traditional healers willing to collaborate with medical teams in 83% of cases'
    ],
    implications: [
      'Formal integration protocols needed between traditional and modern medicine',
      'Training programs for healthcare providers on traditional practices',
      'Patient communication about complementary therapies should be encouraged',
      'Quality standards for traditional medicine practices required'
    ],
    limitations: [
      'Small sample size limits generalizability',
      'Difficulty standardizing traditional medicine practices',
      'Long-term outcomes require extended follow-up'
    ],
    futureResearch: [
      'Randomized controlled trials of specific traditional remedies',
      'Pharmacological analysis of commonly used traditional medicines',
      'Development of integration guidelines and protocols'
    ],
    tags: ['traditional-medicine', 'integration', 'qualitative', 'patient-experience'],
    relatedPublications: ['3']
  }
]

const mockPresentations: ConferencePresentation[] = [
  {
    id: '1',
    title: 'Innovative Approaches to Cancer Care in Resource-Limited Settings: The Ghana Experience',
    presenters: ['Dr. Kwame Asante', 'Prof. Ama Osei'],
    conference: 'African Organization for Research and Training in Cancer (AORTIC) Conference',
    location: 'Cape Town, South Africa',
    date: 'November 15, 2023',
    year: 2023,
    abstract: 'This presentation highlights innovative strategies implemented in Ghana to improve cancer care delivery in resource-constrained environments, including telemedicine initiatives and community-based screening programs.',
    slidesUrl: '/presentations/aortic-2023-ghana-experience.pdf',
    videoUrl: '/presentations/aortic-2023-ghana-experience-video.mp4',
    tags: ['resource-limited', 'innovation', 'telemedicine', 'community-screening'],
    type: 'oral'
  },
  {
    id: '2',
    title: 'Breast Cancer Awareness Campaign Impact: A Multi-Regional Analysis in Ghana',
    presenters: ['Dr. Akosua Frimpong', 'Dr. Efua Commey'],
    conference: 'International Conference on Cancer Prevention',
    location: 'Accra, Ghana',
    date: 'September 8, 2023',
    year: 2023,
    abstract: 'Comprehensive analysis of breast cancer awareness campaigns conducted across Ghana, measuring impact on screening uptake and early detection rates in different regions.',
    slidesUrl: '/presentations/iccp-2023-breast-cancer-awareness.pdf',
    tags: ['breast-cancer', 'awareness', 'prevention', 'screening'],
    type: 'poster'
  },
  {
    id: '3',
    title: 'Digital Health Solutions for Cancer Support: Lessons from Ghana Cancer Lifeline',
    presenters: ['Prof. John Mensah', 'Dr. Yaw Boateng'],
    conference: 'Global Health Innovation Summit',
    location: 'London, United Kingdom',
    date: 'June 22, 2023',
    year: 2023,
    abstract: 'Presentation of digital health innovations developed for cancer support in Ghana, including online community platforms and AI-assisted patient guidance systems.',
    slidesUrl: '/presentations/ghis-2023-digital-health-solutions.pdf',
    videoUrl: '/presentations/ghis-2023-digital-health-solutions-video.mp4',
    tags: ['digital-health', 'innovation', 'ai-assistance', 'community-platform'],
    type: 'keynote'
  },
  {
    id: '4',
    title: 'Traditional Medicine Integration Workshop: Building Bridges in Cancer Care',
    presenters: ['Prof. Nana Agyeman', 'Dr. Kofi Asare'],
    conference: 'West African Cancer Research Network Annual Meeting',
    location: 'Lagos, Nigeria',
    date: 'March 14, 2023',
    year: 2023,
    abstract: 'Interactive workshop on integrating traditional Ghanaian medicine practices with conventional cancer treatment, sharing best practices and patient case studies.',
    slidesUrl: '/presentations/wacrn-2023-traditional-medicine-workshop.pdf',
    tags: ['traditional-medicine', 'integration', 'workshop', 'best-practices'],
    type: 'workshop'
  },
  {
    id: '5',
    title: 'Cervical Cancer Screening in Rural Communities: Mobile Clinic Outcomes',
    presenters: ['Dr. Mercy Dankwa', 'Dr. Samuel Oppong'],
    conference: 'African Society of Gynecologic Oncology Conference',
    location: 'Nairobi, Kenya',
    date: 'October 5, 2022',
    year: 2022,
    abstract: 'Results from mobile cervical cancer screening clinics deployed in rural Ghanaian communities, including screening rates, follow-up compliance, and treatment outcomes.',
    slidesUrl: '/presentations/asgo-2022-mobile-screening.pdf',
    tags: ['cervical-cancer', 'mobile-clinics', 'rural-health', 'screening'],
    type: 'oral'
  }
]

const mockPublications: Publication[] = [
  {
    id: '1',
    title: 'Cancer Incidence and Mortality Patterns in Ghana: A Comprehensive Analysis',
    authors: ['Dr. Kwame Asante', 'Dr. Ama Osei', 'Prof. John Mensah'],
    journal: 'Ghana Medical Journal',
    year: 2023,
    abstract: 'This study presents a comprehensive analysis of cancer incidence and mortality patterns across Ghana from 2018-2022, highlighting regional disparities and the most prevalent cancer types affecting the Ghanaian population.',
    doi: '10.4314/gmj.v57i2.8',
    pdfUrl: '/publications/cancer-incidence-ghana-2023.pdf',
    tags: ['epidemiology', 'ghana', 'cancer-statistics', 'mortality'],
    citationCount: 15,
    type: 'research-paper'
  },
  {
    id: '2',
    title: 'Breast Cancer Screening Awareness Among Ghanaian Women: A Multi-Regional Study',
    authors: ['Dr. Akosua Frimpong', 'Dr. Yaw Boateng', 'Dr. Efua Commey'],
    journal: 'African Journal of Cancer Research',
    year: 2023,
    abstract: 'An extensive study examining breast cancer screening awareness, practices, and barriers among women across different regions of Ghana, with recommendations for improving early detection programs.',
    doi: '10.1186/s12885-023-10234-x',
    pdfUrl: '/publications/breast-cancer-screening-ghana-2023.pdf',
    tags: ['breast-cancer', 'screening', 'awareness', 'women-health'],
    citationCount: 8,
    type: 'research-paper'
  },
  {
    id: '3',
    title: 'Traditional Medicine Integration in Cancer Care: Ghana Case Studies',
    authors: ['Prof. Nana Agyeman', 'Dr. Kofi Asare', 'Dr. Abena Osei'],
    journal: 'Complementary Medicine Research',
    year: 2022,
    abstract: 'This research explores the integration of traditional Ghanaian medicine practices with conventional cancer treatment, documenting patient experiences and clinical outcomes.',
    doi: '10.1159/000521456',
    tags: ['traditional-medicine', 'integrative-care', 'patient-experience'],
    citationCount: 22,
    type: 'case-study'
  },
  {
    id: '4',
    title: 'Cervical Cancer Prevention Programs in Rural Ghana: Implementation and Outcomes',
    authors: ['Dr. Mercy Dankwa', 'Dr. Samuel Oppong', 'Prof. Grace Addai'],
    journal: 'Global Health Action',
    year: 2022,
    abstract: 'Evaluation of cervical cancer prevention programs implemented in rural Ghanaian communities, analyzing screening uptake, treatment outcomes, and community engagement strategies.',
    doi: '10.1080/16549716.2022.2045123',
    pdfUrl: '/publications/cervical-cancer-prevention-rural-ghana-2022.pdf',
    tags: ['cervical-cancer', 'prevention', 'rural-health', 'community-programs'],
    citationCount: 12,
    type: 'research-paper'
  }
]

export default function Research() {
  const [activeTab, setActiveTab] = useState<'publications' | 'presentations' | 'methodology'>('publications')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState<string>('all')
  const [selectedYear, setSelectedYear] = useState<string>('all')

  const filteredPublications = mockPublications.filter(pub => {
    const matchesSearch = pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pub.authors.some(author => author.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         pub.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesType = selectedType === 'all' || pub.type === selectedType
    const matchesYear = selectedYear === 'all' || pub.year.toString() === selectedYear
    
    return matchesSearch && matchesType && matchesYear
  })

  const filteredPresentations = mockPresentations.filter(pres => {
    const matchesSearch = pres.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pres.presenters.some(presenter => presenter.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         pres.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         pres.conference.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = selectedType === 'all' || pres.type === selectedType
    const matchesYear = selectedYear === 'all' || pres.year.toString() === selectedYear
    
    return matchesSearch && matchesType && matchesYear
  })

  const filteredMethodologies = mockMethodologies.filter(method => {
    const matchesSearch = method.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         method.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         method.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         method.keyFindings.some(finding => finding.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return matchesSearch
  })

  const publicationTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'research-paper', label: 'Research Papers' },
    { value: 'review', label: 'Reviews' },
    { value: 'case-study', label: 'Case Studies' },
    { value: 'clinical-trial', label: 'Clinical Trials' }
  ]

  const presentationTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'oral', label: 'Oral Presentations' },
    { value: 'poster', label: 'Poster Presentations' },
    { value: 'keynote', label: 'Keynote Speeches' },
    { value: 'workshop', label: 'Workshops' }
  ]

  const years = ['all', '2023', '2022', '2021', '2020']

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Research & Publications
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our comprehensive library of cancer research publications, conference presentations, 
              and findings focused on improving cancer care and outcomes in Ghana and across Africa.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('publications')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'publications'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <BookOpen className="h-5 w-5 inline mr-2" />
                Publications
              </button>
              <button
                onClick={() => setActiveTab('presentations')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'presentations'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Presentation className="h-5 w-5 inline mr-2" />
                Conference Presentations
              </button>
              <button
                onClick={() => setActiveTab('methodology')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'methodology'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <BarChart3 className="h-5 w-5 inline mr-2" />
                Research Methodology & Findings
              </button>
            </nav>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder={
                  activeTab === 'publications' 
                    ? "Search publications by title, author, or keywords..." 
                    : activeTab === 'presentations'
                    ? "Search presentations by title, presenter, conference, or keywords..."
                    : "Search research by title, methodology, findings, or keywords..."
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {/* Type Filter - Only show for publications and presentations */}
            {activeTab !== 'methodology' && (
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {(activeTab === 'publications' ? publicationTypes : presentationTypes).map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            )}
            
            {/* Year Filter - Only show for publications and presentations */}
            {activeTab !== 'methodology' && (
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Years</option>
                {years.slice(1).map(year => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-gray-600">
            {activeTab === 'publications' 
              ? `Showing ${filteredPublications.length} of ${mockPublications.length} publications`
              : activeTab === 'presentations'
              ? `Showing ${filteredPresentations.length} of ${mockPresentations.length} presentations`
              : `Showing ${filteredMethodologies.length} of ${mockMethodologies.length} research studies`
            }
          </p>
        </div>

        {/* Content Grid */}
        <div className="space-y-6">
          {activeTab === 'publications' && filteredPublications.map((publication) => (
            <div key={publication.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                <div className="flex-1">
                  {/* Publication Type Badge */}
                  <div className="mb-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      publication.type === 'research-paper' ? 'bg-blue-100 text-blue-800' :
                      publication.type === 'review' ? 'bg-green-100 text-green-800' :
                      publication.type === 'case-study' ? 'bg-purple-100 text-purple-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      <BookOpen className="h-3 w-3 mr-1" />
                      {publication.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {publication.title}
                  </h3>

                  {/* Authors and Journal */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {publication.authors.join(', ')}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {publication.journal} • {publication.year}
                    </div>
                  </div>

                  {/* Abstract */}
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {publication.abstract}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {publication.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Citation Count */}
                  <div className="text-sm text-gray-500">
                    Cited by {publication.citationCount} publications
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 lg:ml-6">
                  {publication.pdfUrl && (
                    <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </button>
                  )}
                  
                  {publication.doi && (
                    <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View DOI
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {activeTab === 'presentations' && filteredPresentations.map((presentation) => (
            <div key={presentation.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                <div className="flex-1">
                  {/* Presentation Type Badge */}
                  <div className="mb-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      presentation.type === 'oral' ? 'bg-blue-100 text-blue-800' :
                      presentation.type === 'poster' ? 'bg-green-100 text-green-800' :
                      presentation.type === 'keynote' ? 'bg-purple-100 text-purple-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      <Presentation className="h-3 w-3 mr-1" />
                      {presentation.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {presentation.title}
                  </h3>

                  {/* Presenters and Conference */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {presentation.presenters.join(', ')}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {presentation.date}
                    </div>
                  </div>

                  {/* Conference and Location */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="font-medium">
                      {presentation.conference}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {presentation.location}
                    </div>
                  </div>

                  {/* Abstract */}
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {presentation.abstract}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {presentation.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 lg:ml-6">
                  {presentation.slidesUrl && (
                    <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <Download className="h-4 w-4 mr-2" />
                      Download Slides
                    </button>
                  )}
                  
                  {presentation.videoUrl && (
                    <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <Play className="h-4 w-4 mr-2" />
                      Watch Video
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {activeTab === 'methodology' && filteredMethodologies.map((methodology) => (
            <div key={methodology.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="space-y-6">
                {/* Title and Description */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {methodology.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {methodology.description}
                  </p>
                </div>

                {/* Study Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                  {methodology.sampleSize && (
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{methodology.sampleSize.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Sample Size</div>
                    </div>
                  )}
                  {methodology.duration && (
                    <div className="text-center">
                      <div className="text-lg font-semibold text-green-600">{methodology.duration}</div>
                      <div className="text-sm text-gray-600">Study Duration</div>
                    </div>
                  )}
                  <div className="text-center">
                    <div className="text-lg font-semibold text-purple-600">{methodology.keyFindings.length}</div>
                    <div className="text-sm text-gray-600">Key Findings</div>
                  </div>
                </div>

                {/* Methodology */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-blue-600" />
                    Methodology
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {methodology.methodology}
                  </p>
                </div>

                {/* Key Findings */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                    Key Findings
                  </h4>
                  <ul className="space-y-2">
                    {methodology.keyFindings.map((finding, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                        <span className="text-gray-700">{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Implications */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Clinical & Policy Implications
                  </h4>
                  <ul className="space-y-2">
                    {methodology.implications.map((implication, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                        <span className="text-gray-700">{implication}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Limitations */}
                {methodology.limitations && methodology.limitations.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Study Limitations
                    </h4>
                    <ul className="space-y-2">
                      {methodology.limitations.map((limitation, index) => (
                        <li key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3"></div>
                          <span className="text-gray-700">{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Future Research */}
                {methodology.futureResearch && methodology.futureResearch.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Future Research Directions
                    </h4>
                    <ul className="space-y-2">
                      {methodology.futureResearch.map((research, index) => (
                        <li key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                          <span className="text-gray-700">{research}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tags and Related Publications */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {methodology.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {methodology.relatedPublications.length > 0 && (
                      <div className="text-sm text-gray-600">
                        Related to publications: {methodology.relatedPublications.join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {((activeTab === 'publications' && filteredPublications.length === 0) || 
          (activeTab === 'presentations' && filteredPresentations.length === 0) ||
          (activeTab === 'methodology' && filteredMethodologies.length === 0)) && (
          <div className="text-center py-12">
            {activeTab === 'publications' ? (
              <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
            ) : activeTab === 'presentations' ? (
              <Presentation className="mx-auto h-12 w-12 text-gray-400" />
            ) : (
              <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
            )}
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              No {activeTab === 'methodology' ? 'research studies' : activeTab} found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search criteria or filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
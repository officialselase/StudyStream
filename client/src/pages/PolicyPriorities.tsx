import React, { useState } from 'react'
import { Search, FileText, Scale, Users, Target, ChevronRight, Calendar, ExternalLink, Download, AlertCircle, CheckCircle, Clock, ArrowRight, Building2, Gavel, Heart, Shield, Globe } from 'lucide-react'

interface PolicyInitiative {
  id: string
  title: string
  description: string
  status: 'active' | 'completed' | 'planned' | 'under-review'
  priority: 'critical' | 'high' | 'medium' | 'low'
  category: 'healthcare-access' | 'insurance-coverage' | 'research-funding' | 'prevention' | 'treatment-standards' | 'patient-rights'
  startDate: string
  expectedCompletion?: string
  keyStakeholders: string[]
  objectives: string[]
  progress: number
  outcomes?: string[]
  relatedLegislation?: string[]
  tags: string[]
}

interface LegislativePriority {
  id: string
  title: string
  description: string
  billNumber?: string
  status: 'proposed' | 'under-review' | 'committee' | 'passed' | 'enacted' | 'stalled'
  priority: 'critical' | 'high' | 'medium'
  category: 'healthcare-reform' | 'insurance' | 'research-funding' | 'patient-protection' | 'prevention' | 'treatment-access'
  introducedDate?: string
  expectedVote?: string
  sponsor?: string
  keyProvisions: string[]
  impact: string
  supportingOrganizations: string[]
  opposingConcerns?: string[]
  actionItems: string[]
  tags: string[]
}

interface PositionStatement {
  id: string
  title: string
  summary: string
  fullStatement: string
  category: 'treatment-access' | 'prevention' | 'research' | 'patient-rights' | 'healthcare-equity' | 'insurance-coverage'
  adoptedDate: string
  lastUpdated: string
  keyPrinciples: string[]
  recommendations: string[]
  evidenceBase: string[]
  relatedPolicies: string[]
  documentUrl?: string
  tags: string[]
}

const mockPolicyInitiatives: PolicyInitiative[] = [
  {
    id: '1',
    title: 'Universal Cancer Screening Program Implementation',
    description: 'Comprehensive initiative to establish nationwide cancer screening programs for breast, cervical, and colorectal cancers, with focus on rural and underserved communities.',
    status: 'active',
    priority: 'high',
    category: 'prevention',
    startDate: '2023-01-15',
    expectedCompletion: '2025-12-31',
    keyStakeholders: ['Ministry of Health', 'Ghana Health Service', 'District Health Directorates', 'Community Health Workers'],
    objectives: [
      'Establish screening centers in all 16 regions of Ghana',
      'Train 500+ healthcare workers in cancer screening protocols',
      'Achieve 70% screening coverage for eligible populations',
      'Integrate screening into routine primary healthcare services',
      'Develop sustainable financing mechanisms for long-term program sustainability'
    ],
    progress: 65,
    outcomes: [
      'Established 45 screening centers across 12 regions',
      'Trained 312 healthcare workers in screening protocols',
      'Screened over 25,000 individuals in first 18 months',
      'Detected 156 early-stage cancers through screening program'
    ],
    relatedLegislation: ['National Health Insurance Amendment Bill 2023'],
    tags: ['screening', 'prevention', 'rural-health', 'capacity-building']
  },
  {
    id: '2',
    title: 'Cancer Treatment Cost Reduction Initiative',
    description: 'Policy initiative aimed at reducing the financial burden of cancer treatment through insurance coverage expansion, drug price negotiations, and treatment subsidies.',
    status: 'active',
    priority: 'critical',
    category: 'healthcare-access',
    startDate: '2022-09-01',
    expectedCompletion: '2024-08-31',
    keyStakeholders: ['National Health Insurance Authority', 'Ministry of Health', 'Pharmaceutical Companies', 'Patient Advocacy Groups'],
    objectives: [
      'Expand NHIS coverage to include all essential cancer treatments',
      'Negotiate reduced prices for cancer medications',
      'Establish emergency treatment fund for uninsured patients',
      'Create transparent pricing mechanisms for cancer care services'
    ],
    progress: 78,
    outcomes: [
      'NHIS coverage expanded to include 15 additional cancer treatments',
      'Negotiated 30-40% price reductions for 8 essential cancer drugs',
      'Emergency fund has supported 1,200+ patients with treatment costs',
      'Established standardized pricing for cancer care across public facilities'
    ],
    tags: ['cost-reduction', 'insurance', 'accessibility', 'medication-access']
  },
  {
    id: '3',
    title: 'National Cancer Research Funding Enhancement',
    description: 'Initiative to increase government funding for cancer research and establish partnerships with international research institutions to advance cancer care in Ghana.',
    status: 'under-review',
    priority: 'high',
    category: 'research-funding',
    startDate: '2024-01-01',
    expectedCompletion: '2026-12-31',
    keyStakeholders: ['Ministry of Education', 'Council for Scientific and Industrial Research', 'Universities', 'International Partners'],
    objectives: [
      'Increase national cancer research budget by 200%',
      'Establish 3 centers of excellence for cancer research',
      'Create 50 research fellowships for Ghanaian scientists',
      'Develop partnerships with 10 international research institutions'
    ],
    progress: 25,
    tags: ['research-funding', 'capacity-building', 'international-partnerships', 'innovation']
  },
  {
    id: '4',
    title: 'Cancer Patient Rights and Protection Act',
    description: 'Comprehensive legislation to protect cancer patients from discrimination, ensure informed consent, and guarantee access to palliative care services.',
    status: 'planned',
    priority: 'high',
    category: 'patient-rights',
    startDate: '2024-06-01',
    expectedCompletion: '2025-12-31',
    keyStakeholders: ['Parliament of Ghana', 'Ministry of Justice', 'Patient Advocacy Groups', 'Healthcare Providers'],
    objectives: [
      'Establish legal framework for cancer patient rights',
      'Prohibit discrimination based on cancer diagnosis',
      'Mandate informed consent for all cancer treatments',
      'Ensure access to palliative care as a fundamental right',
      'Create enforcement mechanisms for patient protection'
    ],
    progress: 10,
    tags: ['patient-rights', 'legislation', 'discrimination-protection', 'palliative-care']
  }
]

const mockLegislativePriorities: LegislativePriority[] = [
  {
    id: '1',
    title: 'National Health Insurance Amendment Bill 2023',
    description: 'Comprehensive amendment to expand NHIS coverage for cancer treatments, reduce co-payments, and improve access to specialized cancer care services.',
    billNumber: 'Bill No. 2023/HC-45',
    status: 'committee',
    priority: 'critical',
    category: 'insurance',
    introducedDate: '2023-03-15',
    expectedVote: '2024-02-28',
    sponsor: 'Hon. Dr. Kwame Anyimadu, Minister of Health',
    keyProvisions: [
      'Expand NHIS coverage to include all WHO-recommended cancer treatments',
      'Eliminate co-payments for cancer screening and early detection services',
      'Establish dedicated cancer treatment fund within NHIS',
      'Mandate coverage for palliative care and psychosocial support services',
      'Create fast-track approval process for new cancer treatments'
    ],
    impact: 'This bill would provide comprehensive cancer care coverage for all NHIS members, potentially benefiting over 12 million Ghanaians and reducing out-of-pocket cancer treatment costs by an estimated 70%.',
    supportingOrganizations: [
      'Ghana Cancer Society',
      'Ghana Medical Association',
      'Patient Advocacy Coalition',
      'Ghana Nurses and Midwives Council'
    ],
    opposingConcerns: [
      'Concerns about fiscal sustainability and increased NHIS premiums',
      'Questions about healthcare system capacity to handle increased demand',
      'Pharmaceutical industry concerns about price controls'
    ],
    actionItems: [
      'Submit detailed cost-benefit analysis to Parliament Health Committee',
      'Conduct public hearings in all 16 regions',
      'Engage with insurance industry stakeholders',
      'Develop implementation timeline and budget requirements'
    ],
    tags: ['nhis', 'insurance-coverage', 'cancer-treatment', 'accessibility']
  },
  {
    id: '2',
    title: 'Cancer Prevention and Early Detection Act',
    description: 'Legislation to mandate cancer prevention education, establish screening programs, and create public awareness campaigns to reduce cancer incidence in Ghana.',
    billNumber: 'Bill No. 2023/HC-67',
    status: 'under-review',
    priority: 'high',
    category: 'prevention',
    introducedDate: '2023-07-20',
    expectedVote: '2024-06-30',
    sponsor: 'Hon. Akosua Frema Osei-Opare, Deputy Chief of Staff',
    keyProvisions: [
      'Mandate cancer prevention education in schools and workplaces',
      'Establish minimum standards for cancer screening programs',
      'Create national cancer prevention awareness campaigns',
      'Require employers to provide cancer screening benefits',
      'Establish penalties for non-compliance with prevention mandates'
    ],
    impact: 'Expected to increase cancer screening rates by 40% and improve early detection, potentially saving thousands of lives and reducing treatment costs by detecting cancers at earlier, more treatable stages.',
    supportingOrganizations: [
      'Ghana Education Service',
      'Trades Union Congress',
      'Ghana Employers Association',
      'Public Health Advocacy Groups'
    ],
    actionItems: [
      'Finalize screening program standards and protocols',
      'Develop employer compliance guidelines',
      'Create public awareness campaign materials',
      'Establish monitoring and evaluation framework'
    ],
    tags: ['prevention', 'early-detection', 'education', 'workplace-health']
  },
  {
    id: '3',
    title: 'Cancer Research and Innovation Promotion Act',
    description: 'Legislation to increase funding for cancer research, establish research incentives, and promote innovation in cancer treatment and prevention.',
    status: 'proposed',
    priority: 'high',
    category: 'research-funding',
    introducedDate: '2024-01-10',
    sponsor: 'Hon. Prof. Naana Jane Opoku-Agyemang, Former Minister of Education',
    keyProvisions: [
      'Allocate 2% of health budget specifically for cancer research',
      'Establish tax incentives for private cancer research investments',
      'Create national cancer research coordination center',
      'Mandate data sharing between research institutions',
      'Establish intellectual property protections for local innovations'
    ],
    impact: 'Would triple current cancer research funding and position Ghana as a leader in African cancer research, potentially leading to breakthrough treatments tailored for African populations.',
    supportingOrganizations: [
      'University of Ghana Medical School',
      'Kwame Nkrumah University of Science and Technology',
      'Council for Scientific and Industrial Research',
      'Ghana Academy of Arts and Sciences'
    ],
    actionItems: [
      'Conduct feasibility study on funding mechanisms',
      'Engage with private sector research partners',
      'Develop research priority areas and objectives',
      'Create framework for international research collaborations'
    ],
    tags: ['research-funding', 'innovation', 'tax-incentives', 'data-sharing']
  },
  {
    id: '4',
    title: 'Palliative Care Access and Quality Assurance Act',
    description: 'Comprehensive legislation to ensure access to quality palliative care services for all cancer patients and establish standards for end-of-life care.',
    status: 'proposed',
    priority: 'medium',
    category: 'patient-protection',
    sponsor: 'Hon. Dr. Bernard Okoe-Boye, Former Deputy Minister of Health',
    keyProvisions: [
      'Guarantee right to palliative care for all terminal cancer patients',
      'Establish minimum standards for palliative care facilities',
      'Mandate palliative care training for healthcare providers',
      'Create specialized palliative care units in regional hospitals',
      'Ensure access to pain management medications'
    ],
    impact: 'Would improve quality of life for thousands of cancer patients and their families, ensuring dignified end-of-life care and reducing suffering through comprehensive palliative care services.',
    supportingOrganizations: [
      'Ghana Palliative Care Association',
      'Christian Health Association of Ghana',
      'Ghana Medical Association',
      'Hospice and Palliative Care Organizations'
    ],
    actionItems: [
      'Develop palliative care service standards',
      'Create training curricula for healthcare providers',
      'Establish medication access protocols',
      'Design facility certification requirements'
    ],
    tags: ['palliative-care', 'end-of-life', 'quality-standards', 'pain-management']
  }
]

const mockPositionStatements: PositionStatement[] = [
  {
    id: '1',
    title: 'Universal Access to Cancer Treatment',
    summary: 'Ghana Cancer Lifeline advocates for universal access to comprehensive cancer treatment services, regardless of economic status, geographic location, or social circumstances.',
    fullStatement: 'Ghana Cancer Lifeline firmly believes that access to quality cancer treatment is a fundamental human right. We advocate for policies that ensure all Ghanaians, regardless of their economic status, geographic location, or social circumstances, have access to comprehensive cancer care services. This includes prevention, early detection, treatment, palliative care, and survivorship support. We call upon the government, healthcare institutions, and international partners to work together to eliminate barriers to cancer care and create a healthcare system that serves all citizens equitably.',
    category: 'treatment-access',
    adoptedDate: '2022-05-15',
    lastUpdated: '2023-11-20',
    keyPrinciples: [
      'Cancer treatment is a fundamental human right',
      'Geographic location should not determine access to care',
      'Economic status should not be a barrier to treatment',
      'Quality of care should be consistent across all facilities',
      'Cultural and linguistic needs must be respected in care delivery'
    ],
    recommendations: [
      'Expand National Health Insurance coverage for all cancer treatments',
      'Establish cancer treatment centers in all regions',
      'Implement telemedicine programs for remote consultations',
      'Create transportation assistance programs for patients',
      'Develop culturally appropriate care protocols'
    ],
    evidenceBase: [
      'WHO Global Cancer Observatory data on Ghana cancer burden',
      'National Health Insurance Authority coverage analysis',
      'Patient access surveys conducted in 2022-2023',
      'International best practices from similar healthcare systems'
    ],
    relatedPolicies: ['Universal Health Coverage Policy', 'National Cancer Control Strategy'],
    documentUrl: '/documents/position-universal-access-treatment.pdf',
    tags: ['universal-access', 'human-rights', 'equity', 'healthcare-policy']
  },
  {
    id: '2',
    title: 'Cancer Prevention Through Health Promotion',
    summary: 'Comprehensive cancer prevention requires multi-sectoral approaches addressing lifestyle factors, environmental risks, and social determinants of health.',
    fullStatement: 'Ghana Cancer Lifeline recognizes that prevention is the most cost-effective approach to reducing cancer burden. We advocate for comprehensive prevention strategies that address lifestyle factors, environmental risks, and social determinants of health. This includes tobacco control, healthy diet promotion, physical activity encouragement, vaccination programs, and environmental protection measures. We believe that prevention efforts must be culturally appropriate, community-driven, and supported by evidence-based policies that create environments conducive to healthy living.',
    category: 'prevention',
    adoptedDate: '2021-09-10',
    lastUpdated: '2023-08-15',
    keyPrinciples: [
      'Prevention is more cost-effective than treatment',
      'Multi-sectoral approaches are essential for effective prevention',
      'Community engagement is crucial for prevention success',
      'Environmental factors significantly impact cancer risk',
      'Health promotion must be culturally appropriate and accessible'
    ],
    recommendations: [
      'Implement comprehensive tobacco control policies',
      'Promote healthy diet and physical activity programs',
      'Expand HPV and Hepatitis B vaccination coverage',
      'Strengthen environmental protection regulations',
      'Integrate cancer prevention into school curricula'
    ],
    evidenceBase: [
      'Global Cancer Research Fund prevention recommendations',
      'WHO Framework Convention on Tobacco Control',
      'Ghana Demographic and Health Survey data',
      'Environmental health assessment reports'
    ],
    relatedPolicies: ['National Tobacco Control Policy', 'School Health Policy'],
    documentUrl: '/documents/position-cancer-prevention.pdf',
    tags: ['prevention', 'health-promotion', 'lifestyle-factors', 'environmental-health']
  },
  {
    id: '3',
    title: 'Research and Innovation in Cancer Care',
    summary: 'Ghana must invest in cancer research and innovation to develop locally relevant solutions and contribute to global cancer knowledge.',
    fullStatement: 'Ghana Cancer Lifeline strongly advocates for increased investment in cancer research and innovation. We believe that Ghana has the potential to become a leader in African cancer research and contribute significantly to global cancer knowledge. Our position emphasizes the need for locally relevant research that addresses the unique cancer patterns, genetic factors, and healthcare challenges faced by Ghanaian and African populations. We call for increased government funding, international partnerships, and private sector engagement to build robust research infrastructure and capacity.',
    category: 'research',
    adoptedDate: '2022-11-30',
    lastUpdated: '2023-12-05',
    keyPrinciples: [
      'Research is essential for improving cancer outcomes',
      'Local research addresses unique population needs',
      'International collaboration enhances research capacity',
      'Innovation drives progress in cancer care',
      'Research findings must be translated into practice'
    ],
    recommendations: [
      'Increase government funding for cancer research by 200%',
      'Establish centers of excellence for cancer research',
      'Create research fellowship programs for young scientists',
      'Develop partnerships with international research institutions',
      'Implement policies to facilitate research data sharing'
    ],
    evidenceBase: [
      'Analysis of current research funding levels',
      'Assessment of research infrastructure capacity',
      'International benchmarking of research investments',
      'Stakeholder consultations with research institutions'
    ],
    relatedPolicies: ['National Science, Technology and Innovation Policy'],
    documentUrl: '/documents/position-research-innovation.pdf',
    tags: ['research', 'innovation', 'funding', 'capacity-building']
  },
  {
    id: '4',
    title: 'Patient Rights and Dignity in Cancer Care',
    summary: 'All cancer patients deserve to be treated with dignity, respect, and have their rights protected throughout their care journey.',
    fullStatement: 'Ghana Cancer Lifeline is committed to protecting and promoting the rights of all cancer patients. We believe that every person diagnosed with cancer deserves to be treated with dignity, respect, and compassion. This includes the right to informed consent, privacy and confidentiality, access to information, participation in treatment decisions, and freedom from discrimination. We advocate for policies and practices that ensure cancer patients are empowered partners in their care and that their voices are heard in all aspects of cancer care delivery and policy development.',
    category: 'patient-rights',
    adoptedDate: '2021-03-20',
    lastUpdated: '2023-09-10',
    keyPrinciples: [
      'Patients have the right to informed consent for all treatments',
      'Privacy and confidentiality must be protected',
      'Patients should be active partners in their care decisions',
      'Discrimination based on cancer diagnosis is unacceptable',
      'Cultural and religious beliefs must be respected'
    ],
    recommendations: [
      'Develop comprehensive patient rights charter',
      'Implement patient advocacy programs in all cancer centers',
      'Create mechanisms for patient feedback and complaints',
      'Train healthcare providers on patient rights and communication',
      'Establish legal protections against cancer-related discrimination'
    ],
    evidenceBase: [
      'International patient rights declarations',
      'Patient experience surveys and feedback',
      'Healthcare provider training needs assessments',
      'Legal analysis of current patient protection laws'
    ],
    relatedPolicies: ['Patients Charter of Rights and Responsibilities'],
    documentUrl: '/documents/position-patient-rights.pdf',
    tags: ['patient-rights', 'dignity', 'informed-consent', 'discrimination-protection']
  }
]

export default function PolicyPriorities() {
  const [activeTab, setActiveTab] = useState<'initiatives' | 'legislation' | 'positions'>('initiatives')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')

  const filteredInitiatives = mockPolicyInitiatives.filter(initiative => {
    const matchesSearch = initiative.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         initiative.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         initiative.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || initiative.category === selectedCategory
    const matchesStatus = selectedStatus === 'all' || initiative.status === selectedStatus
    
    return matchesSearch && matchesCategory && matchesStatus
  })

  const filteredLegislation = mockLegislativePriorities.filter(legislation => {
    const matchesSearch = legislation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         legislation.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         legislation.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || legislation.category === selectedCategory
    const matchesStatus = selectedStatus === 'all' || legislation.status === selectedStatus
    
    return matchesSearch && matchesCategory && matchesStatus
  })

  const filteredPositions = mockPositionStatements.filter(position => {
    const matchesSearch = position.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         position.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         position.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || position.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
      case 'enacted':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'completed':
      case 'passed':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      case 'under-review':
      case 'committee':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'planned':
      case 'proposed':
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      case 'stalled':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'enacted':
        return 'bg-green-100 text-green-800'
      case 'completed':
      case 'passed':
        return 'bg-blue-100 text-blue-800'
      case 'under-review':
      case 'committee':
        return 'bg-yellow-100 text-yellow-800'
      case 'planned':
      case 'proposed':
        return 'bg-orange-100 text-orange-800'
      case 'stalled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Policy Priorities & Advocacy
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive approach to cancer policy advocacy focuses on improving access to care, 
              advancing research, and protecting patient rights through strategic policy initiatives and legislative action.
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
                onClick={() => setActiveTab('initiatives')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'initiatives'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Target className="h-5 w-5 inline mr-2" />
                Current Policy Initiatives
              </button>
              <button
                onClick={() => setActiveTab('legislation')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'legislation'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Scale className="h-5 w-5 inline mr-2" />
                Legislative Priorities
              </button>
              <button
                onClick={() => setActiveTab('positions')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'positions'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <FileText className="h-5 w-5 inline mr-2" />
                Position Statements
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
                  activeTab === 'initiatives' 
                    ? "Search policy initiatives by title, description, or keywords..." 
                    : activeTab === 'legislation'
                    ? "Search legislation by title, bill number, or keywords..."
                    : "Search position statements by title, summary, or keywords..."
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              {activeTab === 'initiatives' && (
                <>
                  <option value="healthcare-access">Healthcare Access</option>
                  <option value="insurance-coverage">Insurance Coverage</option>
                  <option value="research-funding">Research Funding</option>
                  <option value="prevention">Prevention</option>
                  <option value="treatment-standards">Treatment Standards</option>
                  <option value="patient-rights">Patient Rights</option>
                </>
              )}
              {activeTab === 'legislation' && (
                <>
                  <option value="healthcare-reform">Healthcare Reform</option>
                  <option value="insurance">Insurance</option>
                  <option value="research-funding">Research Funding</option>
                  <option value="patient-protection">Patient Protection</option>
                  <option value="prevention">Prevention</option>
                  <option value="treatment-access">Treatment Access</option>
                </>
              )}
              {activeTab === 'positions' && (
                <>
                  <option value="treatment-access">Treatment Access</option>
                  <option value="prevention">Prevention</option>
                  <option value="research">Research</option>
                  <option value="patient-rights">Patient Rights</option>
                  <option value="healthcare-equity">Healthcare Equity</option>
                  <option value="insurance-coverage">Insurance Coverage</option>
                </>
              )}
            </select>
            
            {/* Status Filter - Only show for initiatives and legislation */}
            {activeTab !== 'positions' && (
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                {activeTab === 'initiatives' && (
                  <>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="planned">Planned</option>
                    <option value="under-review">Under Review</option>
                  </>
                )}
                {activeTab === 'legislation' && (
                  <>
                    <option value="proposed">Proposed</option>
                    <option value="under-review">Under Review</option>
                    <option value="committee">In Committee</option>
                    <option value="passed">Passed</option>
                    <option value="enacted">Enacted</option>
                    <option value="stalled">Stalled</option>
                  </>
                )}
              </select>
            )}
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-gray-600">
            {activeTab === 'initiatives' 
              ? `Showing ${filteredInitiatives.length} of ${mockPolicyInitiatives.length} policy initiatives`
              : activeTab === 'legislation'
              ? `Showing ${filteredLegislation.length} of ${mockLegislativePriorities.length} legislative priorities`
              : `Showing ${filteredPositions.length} of ${mockPositionStatements.length} position statements`
            }
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Policy Initiatives Tab */}
          {activeTab === 'initiatives' && filteredInitiatives.map((initiative) => (
            <div key={initiative.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {initiative.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(initiative.status)}
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(initiative.status)}`}>
                          {initiative.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(initiative.priority)}`}>
                          {initiative.priority.toUpperCase()} PRIORITY
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      {initiative.description}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm text-gray-600">{initiative.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${initiative.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">Started: {new Date(initiative.startDate).toLocaleDateString()}</span>
                  </div>
                  {initiative.expectedCompletion && (
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-600">Expected Completion: {new Date(initiative.expectedCompletion).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>

                {/* Key Stakeholders */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                    <Users className="h-5 w-5 mr-2 text-blue-600" />
                    Key Stakeholders
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {initiative.keyStakeholders.map((stakeholder, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                      >
                        <Building2 className="h-3 w-3 mr-1" />
                        {stakeholder}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Objectives */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-green-600" />
                    Key Objectives
                  </h4>
                  <ul className="space-y-2">
                    {initiative.objectives.map((objective, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                        <span className="text-gray-700">{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Outcomes */}
                {initiative.outcomes && initiative.outcomes.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2 text-blue-600" />
                      Key Outcomes Achieved
                    </h4>
                    <ul className="space-y-2">
                      {initiative.outcomes.map((outcome, index) => (
                        <li key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                          <span className="text-gray-700">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tags and Related Legislation */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {initiative.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {initiative.relatedLegislation && initiative.relatedLegislation.length > 0 && (
                      <div className="text-sm text-gray-600">
                        Related Legislation: {initiative.relatedLegislation.join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Legislative Priorities Tab */}
          {activeTab === 'legislation' && filteredLegislation.map((legislation) => (
            <div key={legislation.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {legislation.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(legislation.status)}
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(legislation.status)}`}>
                          {legislation.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(legislation.priority)}`}>
                          {legislation.priority.toUpperCase()} PRIORITY
                        </span>
                      </div>
                    </div>
                    {legislation.billNumber && (
                      <div className="flex items-center mb-2">
                        <Gavel className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm font-medium text-gray-700">{legislation.billNumber}</span>
                      </div>
                    )}
                    <p className="text-gray-700 leading-relaxed">
                      {legislation.description}
                    </p>
                  </div>
                </div>

                {/* Timeline and Sponsor */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                  {legislation.introducedDate && (
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-600">Introduced: {new Date(legislation.introducedDate).toLocaleDateString()}</span>
                    </div>
                  )}
                  {legislation.expectedVote && (
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-600">Expected Vote: {new Date(legislation.expectedVote).toLocaleDateString()}</span>
                    </div>
                  )}
                  {legislation.sponsor && (
                    <div className="flex items-center md:col-span-2">
                      <Users className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-600">Sponsor: {legislation.sponsor}</span>
                    </div>
                  )}
                </div>

                {/* Key Provisions */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <Scale className="h-5 w-5 mr-2 text-blue-600" />
                    Key Provisions
                  </h4>
                  <ul className="space-y-2">
                    {legislation.keyProvisions.map((provision, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                        <span className="text-gray-700">{provision}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Impact */}
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="text-lg font-semibold text-blue-900 mb-2">Expected Impact</h4>
                  <p className="text-blue-800 leading-relaxed">{legislation.impact}</p>
                </div>

                {/* Supporting Organizations */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                    <Heart className="h-5 w-5 mr-2 text-green-600" />
                    Supporting Organizations
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {legislation.supportingOrganizations.map((org, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
                      >
                        <Building2 className="h-3 w-3 mr-1" />
                        {org}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Opposing Concerns */}
                {legislation.opposingConcerns && legislation.opposingConcerns.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <AlertCircle className="h-5 w-5 mr-2 text-orange-600" />
                      Opposing Concerns
                    </h4>
                    <ul className="space-y-2">
                      {legislation.opposingConcerns.map((concern, index) => (
                        <li key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3"></div>
                          <span className="text-gray-700">{concern}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Action Items */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <ArrowRight className="h-5 w-5 mr-2 text-purple-600" />
                    Current Action Items
                  </h4>
                  <ul className="space-y-2">
                    {legislation.actionItems.map((action, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                        <span className="text-gray-700">{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {legislation.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Position Statements Tab */}
          {activeTab === 'positions' && filteredPositions.map((position) => (
            <div key={position.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {position.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      {position.summary}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Adopted: {new Date(position.adoptedDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Last Updated: {new Date(position.lastUpdated).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  {position.documentUrl && (
                    <div className="flex flex-col gap-2">
                      <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        <Download className="h-4 w-4 mr-2" />
                        Download Full Statement
                      </button>
                    </div>
                  )}
                </div>

                {/* Full Statement */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Full Position Statement</h4>
                  <p className="text-gray-700 leading-relaxed">{position.fullStatement}</p>
                </div>

                {/* Key Principles */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-blue-600" />
                    Key Principles
                  </h4>
                  <ul className="space-y-2">
                    {position.keyPrinciples.map((principle, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                        <span className="text-gray-700">{principle}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-green-600" />
                    Policy Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {position.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                        <span className="text-gray-700">{recommendation}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Evidence Base */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-purple-600" />
                    Evidence Base
                  </h4>
                  <ul className="space-y-2">
                    {position.evidenceBase.map((evidence, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                        <span className="text-gray-700">{evidence}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags and Related Policies */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {position.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {position.relatedPolicies.length > 0 && (
                      <div className="text-sm text-gray-600">
                        Related Policies: {position.relatedPolicies.join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {((activeTab === 'initiatives' && filteredInitiatives.length === 0) || 
          (activeTab === 'legislation' && filteredLegislation.length === 0) ||
          (activeTab === 'positions' && filteredPositions.length === 0)) && (
          <div className="text-center py-12">
            {activeTab === 'initiatives' ? (
              <Target className="mx-auto h-12 w-12 text-gray-400" />
            ) : activeTab === 'legislation' ? (
              <Scale className="mx-auto h-12 w-12 text-gray-400" />
            ) : (
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
            )}
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              No {activeTab === 'initiatives' ? 'policy initiatives' : activeTab === 'legislation' ? 'legislative priorities' : 'position statements'} found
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
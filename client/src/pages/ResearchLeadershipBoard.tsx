import React, { useState } from 'react'
import { Mail, Phone, Linkedin, Globe, Award, BookOpen, Users, Building2, GraduationCap, Target, Calendar, MapPin } from 'lucide-react'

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
    bio: 'Prof. Kwame Asante is a leading oncologist and researcher with over 20 years of experience in cancer care and research in Ghana. He has led numerous groundbreaking studies on cancer patterns in West Africa and has been instrumental in developing culturally appropriate cancer care protocols for Ghanaian patients.',
    education: [
      'MD - University of Ghana Medical School (1998)',
      'PhD in Oncology - University of Cape Town (2005)',
      'Fellowship in Medical Oncology - Johns Hopkins University (2007)'
    ],
    publications: 87,
    yearsExperience: 20,
    email: 'k.asante@ugms.edu.gh',
    linkedin: 'https://linkedin.com/in/kwame-asante',
    achievements: [
      'Ghana Medical Association Research Excellence Award (2022)',
      'African Organization for Research and Training in Cancer (AORTIC) Leadership Award (2021)',
      'Principal Investigator on 15+ international research grants totaling $2.3M',
      'Established Ghana\'s first population-based cancer registry'
    ],
    currentProjects: [
      'Multi-Regional Cancer Incidence Study in Ghana',
      'Traditional Medicine Integration in Cancer Care',
      'AI-Powered Cancer Screening Initiative'
    ]
  },
  {
    id: '2',
    name: 'Dr. Ama Osei',
    title: 'Senior Research Scientist',
    position: 'Lead Epidemiologist',
    department: 'Department of Public Health',
    institution: 'Ghana Health Service',
    expertise: ['Cancer Epidemiology', 'Biostatistics', 'Population Health', 'Data Analytics'],
    bio: 'Dr. Ama Osei specializes in cancer epidemiology with a focus on understanding cancer patterns and risk factors in Ghanaian populations. Her work has been crucial in identifying regional disparities in cancer incidence and developing targeted prevention strategies.',
    education: [
      'MBChB - Kwame Nkrumah University of Science and Technology (2010)',
      'MPH in Epidemiology - University of Ghana (2014)',
      'PhD in Cancer Epidemiology - London School of Hygiene & Tropical Medicine (2018)'
    ],
    publications: 42,
    yearsExperience: 12,
    email: 'a.osei@ghs.gov.gh',
    linkedin: 'https://linkedin.com/in/ama-osei-epidemiologist',
    achievements: [
      'Young Investigator Award - International Association of Cancer Registries (2020)',
      'Lead author on Ghana Cancer Atlas publication',
      'Developed standardized cancer data collection protocols for Ghana',
      'WHO Consultant on Cancer Surveillance in West Africa'
    ],
    currentProjects: [
      'Ghana Cancer Atlas Development',
      'Cervical Cancer Screening Program Evaluation',
      'Cancer Risk Factor Analysis in Rural Communities'
    ]
  },
  {
    id: '3',
    name: 'Prof. John Mensah',
    title: 'Professor of Biomedical Engineering',
    position: 'Director of Digital Health Innovation',
    department: 'Department of Biomedical Engineering',
    institution: 'University of Ghana',
    expertise: ['Digital Health', 'AI in Healthcare', 'Medical Devices', 'Health Technology'],
    bio: 'Prof. John Mensah leads the digital health innovation initiatives, focusing on developing AI-powered tools and digital platforms to improve cancer care delivery in resource-limited settings. His work bridges technology and healthcare to create practical solutions for Ghanaian healthcare challenges.',
    education: [
      'BSc in Electrical Engineering - University of Ghana (2005)',
      'MSc in Biomedical Engineering - Imperial College London (2008)',
      'PhD in Medical Informatics - Stanford University (2013)'
    ],
    publications: 56,
    yearsExperience: 15,
    email: 'j.mensah@ug.edu.gh',
    website: 'https://digitalhealthghana.org',
    linkedin: 'https://linkedin.com/in/john-mensah-bioeng',
    achievements: [
      'IEEE Engineering in Medicine and Biology Society Early Career Award (2019)',
      'Developed Ghana\'s first AI-powered cancer screening app',
      'Founded Digital Health Ghana Initiative',
      'Patent holder for 3 medical device innovations'
    ],
    currentProjects: [
      'AI-Powered Cancer Screening Platform',
      'Telemedicine Infrastructure for Rural Cancer Care',
      'Digital Patient Navigation System'
    ]
  },
  {
    id: '4',
    name: 'Dr. Akosua Frimpong',
    title: 'Clinical Research Coordinator',
    position: 'Lead Clinical Researcher',
    department: 'Department of Surgery',
    institution: 'Korle-Bu Teaching Hospital',
    expertise: ['Breast Cancer', 'Surgical Oncology', 'Clinical Trials', 'Patient Care'],
    bio: 'Dr. Akosua Frimpong is a surgical oncologist with extensive experience in breast cancer research and treatment. She leads clinical trials and has been instrumental in improving breast cancer outcomes through early detection programs and surgical innovations.',
    education: [
      'MBChB - University of Ghana Medical School (2012)',
      'Fellowship in Surgical Oncology - University of Cape Town (2017)',
      'Certificate in Clinical Research - Harvard T.H. Chan School of Public Health (2019)'
    ],
    publications: 28,
    yearsExperience: 10,
    email: 'a.frimpong@kbth.gov.gh',
    linkedin: 'https://linkedin.com/in/akosua-frimpong-surgeon',
    achievements: [
      'Ghana Surgical Society Excellence in Research Award (2021)',
      'Principal Investigator on 5 international breast cancer clinical trials',
      'Established first breast cancer support group at Korle-Bu',
      'Trained over 50 healthcare providers in breast cancer screening'
    ],
    currentProjects: [
      'Breast Cancer Screening Awareness Campaign',
      'Minimally Invasive Breast Surgery Techniques Study',
      'Patient Navigation Program for Breast Cancer Care'
    ]
  },
  {
    id: '5',
    name: 'Dr. Yaw Boateng',
    title: 'Research Fellow',
    position: 'Behavioral Health Researcher',
    department: 'Department of Psychology',
    institution: 'University of Ghana',
    expertise: ['Health Psychology', 'Behavioral Interventions', 'Mental Health', 'Patient Support'],
    bio: 'Dr. Yaw Boateng focuses on the psychological and behavioral aspects of cancer care, developing culturally appropriate interventions to support cancer patients and their families throughout their journey.',
    education: [
      'BA in Psychology - University of Ghana (2014)',
      'MA in Clinical Psychology - University of Ghana (2017)',
      'PhD in Health Psychology - University of Edinburgh (2021)'
    ],
    publications: 19,
    yearsExperience: 6,
    email: 'y.boateng@ug.edu.gh',
    linkedin: 'https://linkedin.com/in/yaw-boateng-psychologist',
    achievements: [
      'Ghana Psychological Association Young Researcher Award (2022)',
      'Developed culturally adapted cancer coping interventions',
      'Published first comprehensive study on cancer stigma in Ghana',
      'Created mental health screening tools for cancer patients'
    ],
    currentProjects: [
      'Cancer Stigma Reduction Program',
      'Digital Mental Health Support Platform',
      'Family Caregiver Support Intervention Study'
    ]
  }
]

const mockAdvisoryBoard: AdvisoryBoardMember[] = [
  {
    id: '1',
    name: 'Prof. Sarah Johnson',
    title: 'Professor of Global Health',
    organization: 'Harvard T.H. Chan School of Public Health',
    role: 'Senior Research Advisor',
    expertise: ['Global Health Policy', 'Cancer Control', 'Health Systems', 'Implementation Science'],
    bio: 'Prof. Sarah Johnson is an internationally recognized expert in global health with over 25 years of experience in cancer control programs in low- and middle-income countries. She provides strategic guidance on research priorities and methodology.',
    achievements: [
      'Author of over 200 peer-reviewed publications',
      'Former WHO Director of Cancer Control',
      'Recipient of the American Cancer Society Medal of Honor',
      'Editor-in-Chief of Global Cancer Control Journal'
    ],
    yearsInRole: 3,
    linkedin: 'https://linkedin.com/in/sarah-johnson-globalhealth',
    website: 'https://hsph.harvard.edu/sarah-johnson',
    contributions: [
      'Strategic research planning and priority setting',
      'Grant writing and funding strategy development',
      'International collaboration facilitation',
      'Methodology review and quality assurance'
    ]
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    title: 'Director of Cancer Informatics',
    organization: 'National Cancer Institute, USA',
    role: 'Technology and Data Science Advisor',
    expertise: ['Cancer Informatics', 'Big Data Analytics', 'AI in Healthcare', 'Digital Health'],
    bio: 'Dr. Michael Chen leads cancer informatics initiatives at the National Cancer Institute and advises on the integration of advanced data analytics and AI technologies in cancer research and care delivery.',
    achievements: [
      'Pioneer in cancer genomics data analysis',
      'Developer of 5 widely-used cancer research software tools',
      'Holder of 12 patents in medical informatics',
      'NIH Director\'s Award for Innovation'
    ],
    yearsInRole: 2,
    email: 'm.chen@nci.nih.gov',
    linkedin: 'https://linkedin.com/in/michael-chen-informatics',
    contributions: [
      'AI and machine learning strategy development',
      'Data infrastructure and analytics platform design',
      'Technology transfer and implementation guidance',
      'Digital health innovation mentorship'
    ]
  },
  {
    id: '3',
    name: 'Prof. Fatima Al-Rashid',
    title: 'Professor of Oncology',
    organization: 'American University of Beirut',
    role: 'Regional Collaboration Advisor',
    expertise: ['Medical Oncology', 'Cancer Care in LMIC', 'Regional Health Networks', 'Capacity Building'],
    bio: 'Prof. Fatima Al-Rashid has extensive experience in developing cancer care programs in resource-limited settings across Africa and the Middle East. She advises on regional collaboration strategies and capacity building initiatives.',
    achievements: [
      'Established cancer care programs in 8 African countries',
      'UICC Fellowship Program Director',
      'Author of "Cancer Care in Resource-Limited Settings" textbook',
      'Recipient of the AORTIC Lifetime Achievement Award'
    ],
    yearsInRole: 4,
    linkedin: 'https://linkedin.com/in/fatima-al-rashid-oncology',
    contributions: [
      'Regional partnership development',
      'Capacity building program design',
      'Clinical protocol development and standardization',
      'Healthcare provider training curriculum development'
    ]
  }
]

const mockPartnerships: ResearchPartnership[] = [
  {
    id: '1',
    organizationName: 'National Cancer Institute (NCI), USA',
    partnershipType: 'government',
    description: 'Strategic partnership focused on cancer research capacity building, technology transfer, and collaborative research initiatives in Ghana.',
    collaborationAreas: ['Research Training', 'Technology Transfer', 'Grant Funding', 'Data Sharing'],
    startDate: '2020-01-15',
    status: 'active',
    keyProjects: [
      'Ghana Cancer Research Training Program',
      'AI-Powered Screening Technology Development',
      'Cancer Registry Standardization Initiative'
    ],
    outcomes: [
      'Trained 25 Ghanaian researchers in advanced cancer research methods',
      'Secured $1.2M in collaborative research funding',
      'Established standardized cancer data collection protocols'
    ],
    contactPerson: 'Dr. Robert Martinez, International Programs Director',
    website: 'https://www.cancer.gov/about-nci/organization/cgh',
    location: 'Bethesda, Maryland, USA'
  },
  {
    id: '2',
    organizationName: 'University of Cape Town, South Africa',
    partnershipType: 'academic',
    description: 'Academic collaboration focusing on cancer epidemiology research, student exchange programs, and joint research publications.',
    collaborationAreas: ['Student Exchange', 'Joint Research', 'Faculty Development', 'Resource Sharing'],
    startDate: '2019-09-01',
    status: 'active',
    keyProjects: [
      'African Cancer Epidemiology Network',
      'PhD Student Exchange Program',
      'Comparative Cancer Incidence Study'
    ],
    outcomes: [
      '15 joint research publications',
      '8 PhD students completed exchange programs',
      'Established African Cancer Research Consortium'
    ],
    contactPerson: 'Prof. David Williams, Head of Oncology Department',
    website: 'https://www.uct.ac.za/departments/oncology',
    location: 'Cape Town, South Africa'
  },
  {
    id: '3',
    organizationName: 'World Health Organization (WHO)',
    partnershipType: 'government',
    description: 'Collaboration on cancer control policy development, surveillance systems, and implementation of WHO cancer control guidelines in Ghana.',
    collaborationAreas: ['Policy Development', 'Surveillance Systems', 'Guidelines Implementation', 'Capacity Building'],
    startDate: '2021-03-10',
    status: 'active',
    keyProjects: [
      'Ghana National Cancer Control Plan Development',
      'Cancer Surveillance System Enhancement',
      'Healthcare Provider Training Program'
    ],
    outcomes: [
      'Developed comprehensive national cancer control strategy',
      'Improved cancer surveillance coverage by 40%',
      'Trained 200+ healthcare providers in cancer care protocols'
    ],
    contactPerson: 'Dr. Maria Santos, Regional Cancer Control Coordinator',
    website: 'https://www.who.int/cancer',
    location: 'Geneva, Switzerland'
  },
  {
    id: '4',
    organizationName: 'Pfizer Global Health',
    partnershipType: 'industry',
    description: 'Public-private partnership focused on improving access to cancer medications, clinical trial participation, and healthcare infrastructure development.',
    collaborationAreas: ['Drug Access Programs', 'Clinical Trials', 'Infrastructure Development', 'Training'],
    startDate: '2022-06-01',
    status: 'active',
    keyProjects: [
      'Cancer Medication Access Program',
      'Clinical Trial Site Development',
      'Oncology Training Fellowship Program'
    ],
    outcomes: [
      'Improved access to cancer medications for 500+ patients',
      'Established 3 clinical trial sites in Ghana',
      'Trained 15 oncology fellows'
    ],
    contactPerson: 'Dr. Jennifer Liu, Global Health Partnerships Director',
    website: 'https://www.pfizer.com/purpose/global-health',
    location: 'New York, USA'
  }
]

export default function ResearchLeadershipBoard() {
  const [activeTab, setActiveTab] = useState<'team' | 'advisory' | 'partnerships'>('team')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Research Leadership Board
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet our distinguished research team, advisory board members, and strategic partners 
              who drive innovation in cancer research and care in Ghana.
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
                onClick={() => setActiveTab('team')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'team'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Users className="h-5 w-5 inline mr-2" />
                Research Team
              </button>
              <button
                onClick={() => setActiveTab('advisory')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'advisory'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Award className="h-5 w-5 inline mr-2" />
                Advisory Board
              </button>
              <button
                onClick={() => setActiveTab('partnerships')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'partnerships'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Building2 className="h-5 w-5 inline mr-2" />
                Research Partnerships
              </button>
            </nav>
          </div>
        </div>

        {/* Research Team Tab */}
        {activeTab === 'team' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Research Team</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our multidisciplinary research team brings together expertise in oncology, epidemiology, 
                digital health, psychology, and clinical research to advance cancer care in Ghana.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {mockResearchTeam.map((member) => (
                <div key={member.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex flex-col space-y-4">
                    {/* Header */}
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-xl font-semibold text-blue-600">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                        <p className="text-blue-600 font-medium">{member.title}</p>
                        <p className="text-gray-600">{member.position}</p>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <Building2 className="h-4 w-4 mr-1" />
                          {member.institution}
                        </div>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-gray-700 leading-relaxed">{member.bio}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{member.publications}</div>
                        <div className="text-sm text-gray-600">Publications</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{member.yearsExperience}</div>
                        <div className="text-sm text-gray-600">Years Experience</div>
                      </div>
                    </div>

                    {/* Expertise */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Areas of Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {member.expertise.map((area) => (
                          <span
                            key={area}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Education */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <GraduationCap className="h-4 w-4 mr-1" />
                        Education
                      </h4>
                      <ul className="space-y-1">
                        {member.education.map((edu, index) => (
                          <li key={index} className="text-sm text-gray-700">{edu}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Current Projects */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Target className="h-4 w-4 mr-1" />
                        Current Projects
                      </h4>
                      <ul className="space-y-1">
                        {member.currentProjects.map((project, index) => (
                          <li key={index} className="text-sm text-gray-700 flex items-start">
                            <div className="flex-shrink-0 w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2"></div>
                            {project}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Award className="h-4 w-4 mr-1" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-1">
                        {member.achievements.map((achievement, index) => (
                          <li key={index} className="text-sm text-gray-700 flex items-start">
                            <div className="flex-shrink-0 w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-200">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                        >
                          <Mail className="h-4 w-4 mr-1" />
                          Email
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                        >
                          <Linkedin className="h-4 w-4 mr-1" />
                          LinkedIn
                        </a>
                      )}
                      {member.website && (
                        <a
                          href={member.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                        >
                          <Globe className="h-4 w-4 mr-1" />
                          Website
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Advisory Board Tab */}
        {activeTab === 'advisory' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Advisory Board Members</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our advisory board consists of internationally recognized experts who provide strategic 
                guidance, mentorship, and oversight for our research initiatives.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {mockAdvisoryBoard.map((member) => (
                <div key={member.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex flex-col space-y-4">
                    {/* Header */}
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-xl font-semibold text-purple-600">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                        <p className="text-purple-600 font-medium">{member.title}</p>
                        <p className="text-gray-600">{member.role}</p>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <Building2 className="h-4 w-4 mr-1" />
                          {member.organization}
                        </div>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-gray-700 leading-relaxed">{member.bio}</p>

                    {/* Years in Role */}
                    <div className="p-4 bg-gray-50 rounded-lg text-center">
                      <div className="text-2xl font-bold text-purple-600">{member.yearsInRole}</div>
                      <div className="text-sm text-gray-600">Years as Advisor</div>
                    </div>

                    {/* Expertise */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Areas of Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {member.expertise.map((area) => (
                          <span
                            key={area}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Contributions */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Target className="h-4 w-4 mr-1" />
                        Key Contributions
                      </h4>
                      <ul className="space-y-1">
                        {member.contributions.map((contribution, index) => (
                          <li key={index} className="text-sm text-gray-700 flex items-start">
                            <div className="flex-shrink-0 w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 mr-2"></div>
                            {contribution}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Award className="h-4 w-4 mr-1" />
                        Notable Achievements
                      </h4>
                      <ul className="space-y-1">
                        {member.achievements.map((achievement, index) => (
                          <li key={index} className="text-sm text-gray-700 flex items-start">
                            <div className="flex-shrink-0 w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-200">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center text-sm text-purple-600 hover:text-purple-800"
                        >
                          <Mail className="h-4 w-4 mr-1" />
                          Email
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm text-purple-600 hover:text-purple-800"
                        >
                          <Linkedin className="h-4 w-4 mr-1" />
                          LinkedIn
                        </a>
                      )}
                      {member.website && (
                        <a
                          href={member.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm text-purple-600 hover:text-purple-800"
                        >
                          <Globe className="h-4 w-4 mr-1" />
                          Website
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Research Partnerships Tab */}
        {activeTab === 'partnerships' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Research Partnerships</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our strategic partnerships with leading institutions worldwide enable collaborative 
                research, knowledge sharing, and capacity building in cancer research and care.
              </p>
            </div>

            <div className="space-y-6">
              {mockPartnerships.map((partnership) => (
                <div key={partnership.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
                    <div className="flex-1 space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {partnership.organizationName}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              partnership.partnershipType === 'academic' ? 'bg-blue-100 text-blue-800' :
                              partnership.partnershipType === 'clinical' ? 'bg-green-100 text-green-800' :
                              partnership.partnershipType === 'industry' ? 'bg-purple-100 text-purple-800' :
                              partnership.partnershipType === 'government' ? 'bg-orange-100 text-orange-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {partnership.partnershipType.charAt(0).toUpperCase() + partnership.partnershipType.slice(1)}
                            </span>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              {partnership.location}
                            </div>
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              Since {new Date(partnership.startDate).getFullYear()}
                            </div>
                          </div>
                        </div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          partnership.status === 'active' ? 'bg-green-100 text-green-800' :
                          partnership.status === 'completed' ? 'bg-gray-100 text-gray-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {partnership.status.charAt(0).toUpperCase() + partnership.status.slice(1)}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-gray-700 leading-relaxed">
                        {partnership.description}
                      </p>

                      {/* Collaboration Areas */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Collaboration Areas</h4>
                        <div className="flex flex-wrap gap-2">
                          {partnership.collaborationAreas.map((area) => (
                            <span
                              key={area}
                              className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Key Projects */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                          <Target className="h-4 w-4 mr-1" />
                          Key Projects
                        </h4>
                        <ul className="space-y-1">
                          {partnership.keyProjects.map((project, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start">
                              <div className="flex-shrink-0 w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2"></div>
                              {project}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Outcomes */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                          <Award className="h-4 w-4 mr-1" />
                          Key Outcomes
                        </h4>
                        <ul className="space-y-1">
                          {partnership.outcomes.map((outcome, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start">
                              <div className="flex-shrink-0 w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2"></div>
                              {outcome}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Contact */}
                      <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-200">
                        {partnership.contactPerson && (
                          <div className="text-sm text-gray-600">
                            <strong>Contact:</strong> {partnership.contactPerson}
                          </div>
                        )}
                        {partnership.website && (
                          <a
                            href={partnership.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                          >
                            <Globe className="h-4 w-4 mr-1" />
                            Visit Website
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
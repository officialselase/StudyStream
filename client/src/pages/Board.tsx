import { User, Mail, Linkedin, Award, BookOpen, Heart, Stethoscope, Users, Brain, Shield, Globe, Building, Scale, TrendingUp, Target } from "lucide-react";

const Board = () => {
  const boardSections = [
    {
      name: "Board of Directors",
      description: "Our distinguished board members provide strategic oversight and governance to ensure Ghana Cancer Lifeline fulfills its mission effectively and sustainably.",
      members: [
        {
          name: "Prof. Nana Akoto Osei",
          title: "Board Chairperson",
          image: "/api/placeholder/300/300",
          bio: "Prof. Osei is a distinguished oncologist and former Dean of the University of Ghana Medical School. With over 25 years in academic medicine and healthcare leadership, he brings invaluable expertise in medical education, research, and healthcare policy. His vision guides our strategic direction and ensures medical excellence.",
          expertise: ["Healthcare Leadership", "Medical Education", "Oncology Research", "Healthcare Policy"],
          background: "Former Dean, University of Ghana Medical School; Professor of Oncology; Ghana Medical Association Past President",
          currentRole: "Professor Emeritus, University of Ghana Medical School",
          boardTenure: "2019 - Present (5 years)",
          committees: ["Executive Committee (Chair)", "Medical Advisory Committee"],
          achievements: [
            "Established Ghana's first comprehensive cancer research program",
            "Led development of national cancer treatment protocols",
            "Published 100+ peer-reviewed articles on cancer care in Africa",
            "Ghana National Order of Merit recipient"
          ]
        },
        {
          name: "Mrs. Akosua Frimpong",
          title: "Vice Chairperson & Governance Lead",
          image: "/api/placeholder/300/300",
          bio: "Mrs. Frimpong is a seasoned corporate executive and governance expert with extensive experience in non-profit leadership. As former CEO of Ghana Commercial Bank, she brings financial acumen and strategic planning expertise to ensure organizational sustainability and growth.",
          expertise: ["Corporate Governance", "Financial Management", "Strategic Planning", "Non-profit Leadership"],
          background: "Former CEO, Ghana Commercial Bank; Board Chair, Ghana Stock Exchange; Chartered Accountant",
          currentRole: "Independent Corporate Governance Consultant",
          boardTenure: "2020 - Present (4 years)",
          committees: ["Executive Committee", "Finance & Audit Committee (Chair)", "Governance Committee (Chair)"],
          achievements: [
            "Led digital transformation at Ghana Commercial Bank",
            "Established governance frameworks for 15+ organizations",
            "Ghana Institute of Directors Excellence Award 2022",
            "Certified in International Corporate Governance"
          ]
        },
        {
          name: "Dr. Kwame Asiedu",
          title: "Secretary & Medical Ethics Chair",
          image: "/api/placeholder/300/300",
          bio: "Dr. Asiedu is a bioethicist and public health expert who ensures our programs maintain the highest ethical standards. His expertise in medical ethics and patient rights helps guide our policies and ensures we serve our community with integrity and respect.",
          expertise: ["Medical Ethics", "Public Health", "Patient Rights", "Research Ethics"],
          background: "Director, Ghana Health Service Ethics Committee; Professor of Bioethics, University of Ghana",
          currentRole: "Director, National Bioethics Committee",
          boardTenure: "2019 - Present (5 years)",
          committees: ["Medical Advisory Committee", "Ethics & Compliance Committee (Chair)"],
          achievements: [
            "Developed Ghana's national medical ethics guidelines",
            "International Association of Bioethics Board Member",
            "WHO Ethics Advisory Panel Member",
            "Published leading textbook on African medical ethics"
          ]
        }
      ]
    },
    {
      name: "Independent Directors",
      description: "Our independent directors bring diverse expertise from various sectors, ensuring balanced governance and strategic oversight.",
      members: [
        {
          name: "Hon. Justice Georgina Mensah (Ret.)",
          title: "Independent Director - Legal Affairs",
          image: "/api/placeholder/300/300",
          bio: "Justice Mensah is a retired High Court Judge with extensive experience in healthcare law and human rights. She ensures our legal compliance and advocates for patient rights and healthcare access. Her judicial experience provides crucial oversight for our governance practices.",
          expertise: ["Healthcare Law", "Human Rights", "Legal Compliance", "Judicial Oversight"],
          background: "Retired High Court Judge; Former Attorney General's Department; Human Rights Advocate",
          currentRole: "Legal Consultant & Human Rights Advocate",
          boardTenure: "2021 - Present (3 years)",
          committees: ["Governance Committee", "Ethics & Compliance Committee"],
          achievements: [
            "Landmark rulings on healthcare access rights",
            "Ghana Bar Association Distinguished Service Award",
            "International Commission of Jurists Member",
            "Authored healthcare rights legislation"
          ]
        },
        {
          name: "Mr. Yaw Osafo-Maafo",
          title: "Independent Director - Technology & Innovation",
          image: "/api/placeholder/300/300",
          bio: "Mr. Osafo-Maafo is a technology entrepreneur and innovation expert who guides our digital strategy. As founder of multiple successful tech companies, he ensures our platform remains cutting-edge and accessible to all Ghanaians, regardless of their technological background.",
          expertise: ["Technology Strategy", "Digital Innovation", "Entrepreneurship", "Digital Inclusion"],
          background: "Founder & CEO, Ghana Tech Solutions; Former Microsoft Africa Director; Tech Entrepreneur",
          currentRole: "Managing Partner, West Africa Venture Capital",
          boardTenure: "2020 - Present (4 years)",
          committees: ["Technology Committee (Chair)", "Strategic Planning Committee"],
          achievements: [
            "Built 5 successful technology companies",
            "Ghana Technology Excellence Award 2023",
            "Mentor to 100+ African tech entrepreneurs",
            "Led $50M+ in technology investments across Africa"
          ]
        },
        {
          name: "Dr. Ama Pokuaa Fenny",
          title: "Independent Director - Community Health",
          image: "/api/placeholder/300/300",
          bio: "Dr. Fenny is a community health expert and social epidemiologist who ensures our programs effectively reach underserved communities. Her research on health disparities and community engagement strategies helps us design inclusive and culturally appropriate interventions.",
          expertise: ["Community Health", "Health Disparities", "Social Epidemiology", "Community Engagement"],
          background: "Professor of Community Health, University of Ghana School of Public Health; WHO Consultant",
          currentRole: "Director, Ghana Health Equity Research Institute",
          boardTenure: "2021 - Present (3 years)",
          committees: ["Community Impact Committee (Chair)", "Medical Advisory Committee"],
          achievements: [
            "Led community health programs reaching 500,000+ people",
            "Published 50+ research papers on health equity",
            "Ghana Public Health Association Leadership Award",
            "WHO Global Health Equity Advisory Panel Member"
          ]
        }
      ]
    },
    {
      name: "Advisory Board",
      description: "Our advisory board consists of subject matter experts who provide specialized guidance and support our mission through their expertise and networks.",
      members: [
        {
          name: "Prof. Jane Addai-Mensah",
          title: "Medical Advisory Chair",
          image: "/api/placeholder/300/300",
          bio: "Prof. Addai-Mensah is an internationally recognized oncologist and researcher who chairs our Medical Advisory Board. Her clinical expertise and research contributions ensure our medical information and programs meet international standards while remaining culturally relevant.",
          expertise: ["Clinical Oncology", "Cancer Research", "Medical Standards", "International Healthcare"],
          background: "Professor of Oncology, Harvard Medical School; Former Chief of Oncology, Massachusetts General Hospital",
          currentRole: "Visiting Professor, University of Ghana Medical School",
          boardTenure: "2019 - Present (5 years)",
          committees: ["Medical Advisory Committee (Chair)"],
          achievements: [
            "Pioneered cancer treatment protocols used globally",
            "American Society of Clinical Oncology Distinguished Achievement Award",
            "Published 200+ peer-reviewed articles",
            "Established cancer research collaborations across 20 countries"
          ]
        },
        {
          name: "Mr. Kofi Antwi",
          title: "Fundraising & Development Advisor",
          image: "/api/placeholder/300/300",
          bio: "Mr. Antwi is a philanthropic strategist and fundraising expert who helps secure resources for our programs. His experience with international development organizations and donor relations ensures sustainable funding for our mission.",
          expertise: ["Fundraising Strategy", "Donor Relations", "Grant Writing", "International Development"],
          background: "Former Director of Development, United Nations Foundation; Philanthropy Consultant",
          currentRole: "Principal, African Development Partners",
          boardTenure: "2020 - Present (4 years)",
          committees: ["Development Committee (Chair)"],
          achievements: [
            "Raised $100M+ for African health initiatives",
            "Association of Fundraising Professionals Lifetime Achievement Award",
            "Established partnerships with 50+ international donors",
            "Developed innovative funding models for African NGOs"
          ]
        },
        {
          name: "Mrs. Efua Dorkenoo",
          title: "Patient Advocacy Advisor",
          image: "/api/placeholder/300/300",
          bio: "Mrs. Dorkenoo is a cancer survivor and patient advocacy expert who ensures our programs truly serve patient needs. Her lived experience and advocacy work help us maintain a patient-centered approach in all our initiatives.",
          expertise: ["Patient Advocacy", "Survivor Support", "Patient Rights", "Community Organizing"],
          background: "Founder, Ghana Cancer Survivors Network; International Cancer Patient Advocate",
          currentRole: "Executive Director, African Cancer Patient Alliance",
          boardTenure: "2019 - Present (5 years)",
          committees: ["Community Impact Committee", "Patient Advisory Panel (Chair)"],
          achievements: [
            "Established patient advocacy programs in 15 African countries",
            "International Cancer Patient Coalition Leadership Award",
            "Advocated for policy changes benefiting 1M+ cancer patients",
            "Authored patient rights charter adopted by 10 countries"
          ]
        }
      ]
    }
  ];

  const governanceStructure = {
    committees: [
      {
        name: "Executive Committee",
        purpose: "Provides strategic oversight and makes urgent decisions between board meetings",
        members: ["Board Chairperson", "Vice Chairperson", "Secretary", "Executive Director"],
        meetingFrequency: "Monthly"
      },
      {
        name: "Finance & Audit Committee",
        purpose: "Oversees financial management, budgeting, and ensures fiscal responsibility",
        members: ["Vice Chairperson (Chair)", "Independent Directors", "Finance Officer"],
        meetingFrequency: "Quarterly"
      },
      {
        name: "Medical Advisory Committee",
        purpose: "Ensures medical accuracy and appropriateness of all health-related content and programs",
        members: ["Medical Advisory Chair", "Board Secretary", "Chief Medical Officer", "Clinical Staff"],
        meetingFrequency: "Bi-monthly"
      },
      {
        name: "Governance Committee",
        purpose: "Oversees board composition, policies, and ensures good governance practices",
        members: ["Vice Chairperson (Chair)", "Independent Director - Legal", "Board Secretary"],
        meetingFrequency: "Quarterly"
      },
      {
        name: "Community Impact Committee",
        purpose: "Monitors program effectiveness and community engagement strategies",
        members: ["Independent Director - Community Health (Chair)", "Patient Advocacy Advisor", "Community Engagement Director"],
        meetingFrequency: "Quarterly"
      }
    ],
    policies: [
      {
        title: "Conflict of Interest Policy",
        description: "Ensures board members act in the organization's best interest and disclose any potential conflicts"
      },
      {
        title: "Code of Ethics",
        description: "Establishes ethical standards for board members and staff in all organizational activities"
      },
      {
        title: "Financial Oversight Policy",
        description: "Defines financial controls, approval processes, and transparency requirements"
      },
      {
        title: "Patient Privacy Policy",
        description: "Ensures protection of patient information and compliance with privacy regulations"
      }
    ]
  };

  const getIconForExpertise = (expertise: string) => {
    const iconMap: { [key: string]: any } = {
      "Healthcare Leadership": Users,
      "Medical Education": BookOpen,
      "Oncology Research": Stethoscope,
      "Healthcare Policy": Scale,
      "Corporate Governance": Building,
      "Financial Management": TrendingUp,
      "Strategic Planning": Target,
      "Non-profit Leadership": Users,
      "Medical Ethics": Scale,
      "Public Health": Heart,
      "Patient Rights": Shield,
      "Research Ethics": BookOpen,
      "Healthcare Law": Scale,
      "Human Rights": Shield,
      "Legal Compliance": Building,
      "Judicial Oversight": Scale,
      "Technology Strategy": Brain,
      "Digital Innovation": Brain,
      "Entrepreneurship": TrendingUp,
      "Digital Inclusion": Globe,
      "Community Health": Heart,
      "Health Disparities": Users,
      "Social Epidemiology": Brain,
      "Community Engagement": Users,
      "Clinical Oncology": Stethoscope,
      "Cancer Research": BookOpen,
      "Medical Standards": Shield,
      "International Healthcare": Globe,
      "Fundraising Strategy": TrendingUp,
      "Donor Relations": Users,
      "Grant Writing": BookOpen,
      "International Development": Globe,
      "Patient Advocacy": Heart,
      "Survivor Support": Heart,
      "Community Organizing": Users
    };
    
    return iconMap[expertise] || Award;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">Our Board of Directors</h1>
        <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          Ghana Cancer Lifeline is governed by a distinguished board of directors who bring diverse expertise in healthcare, 
          governance, technology, and community development. Our board ensures strategic oversight, ethical leadership, 
          and sustainable growth while maintaining our commitment to serving cancer patients and families across Ghana.
        </p>
      </div>

      {/* Governance Overview */}
      <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 lg:p-12 text-white mb-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Governance at a Glance</h2>
          <p className="text-primary-100 text-lg max-w-3xl mx-auto">
            Our governance structure ensures accountability, transparency, and effective oversight of all organizational activities.
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">12</div>
            <div className="text-primary-100 font-medium">Board Members</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">5</div>
            <div className="text-primary-100 font-medium">Board Committees</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">100+</div>
            <div className="text-primary-100 font-medium">Years Combined Experience</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">4</div>
            <div className="text-primary-100 font-medium">Board Meetings Annually</div>
          </div>
        </div>
      </div>

      {/* Board Sections */}
      {boardSections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">{section.name}</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {section.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-1 gap-12">
            {section.members.map((member, memberIndex) => (
              <div key={memberIndex} className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="lg:flex">
                  {/* Profile Image */}
                  <div className="lg:w-1/3 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center p-8">
                    <div className="w-64 h-64 bg-slate-200 rounded-2xl flex items-center justify-center">
                      <User className="w-24 h-24 text-slate-400" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:w-2/3 p-8 lg:p-12">
                    <div className="mb-6">
                      <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-2">{member.name}</h3>
                      <p className="text-lg text-primary-600 font-semibold mb-4">{member.title}</p>
                      <p className="text-slate-600 leading-relaxed mb-6">{member.bio}</p>
                    </div>

                    {/* Expertise */}
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-slate-800 mb-3">Areas of Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {member.expertise.map((skill, skillIndex) => {
                          const IconComponent = getIconForExpertise(skill);
                          return (
                            <div key={skillIndex} className="flex items-center bg-primary-50 text-primary-700 px-3 py-2 rounded-lg text-sm font-medium">
                              <IconComponent className="w-4 h-4 mr-2" />
                              {skill}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Background & Current Role */}
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-lg font-semibold text-slate-800 mb-2">Background</h4>
                        <p className="text-slate-600 text-sm">{member.background}</p>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-slate-800 mb-2">Current Role</h4>
                        <p className="text-slate-600 text-sm">{member.currentRole}</p>
                      </div>
                    </div>

                    {/* Board Service */}
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-lg font-semibold text-slate-800 mb-2">Board Tenure</h4>
                        <p className="text-slate-600 text-sm">{member.boardTenure}</p>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-slate-800 mb-2">Committee Service</h4>
                        <ul className="text-slate-600 text-sm space-y-1">
                          {member.committees.map((committee, commIndex) => (
                            <li key={commIndex}>• {committee}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Achievements */}
                    {member.achievements && (
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-slate-800 mb-3">Key Achievements</h4>
                        <ul className="space-y-2">
                          {member.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="flex items-start">
                              <Award className="w-4 h-4 text-accent-500 mr-2 mt-1 flex-shrink-0" />
                              <span className="text-slate-600 text-sm">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Governance Structure */}
      <div className="bg-gradient-to-br from-slate-50 to-primary-50 rounded-3xl p-8 lg:p-12 mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Governance Structure</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Our governance framework ensures effective oversight, accountability, and strategic direction through 
            specialized committees and comprehensive policies.
          </p>
        </div>

        {/* Board Committees */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">Board Committees</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {governanceStructure.committees.map((committee, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="text-lg font-semibold text-slate-800 mb-3">{committee.name}</h4>
                <p className="text-slate-600 text-sm mb-4">{committee.purpose}</p>
                <div className="space-y-2">
                  <div>
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Members</span>
                    <p className="text-sm text-slate-600">{committee.members.join(", ")}</p>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Meetings</span>
                    <p className="text-sm text-slate-600">{committee.meetingFrequency}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Governance Policies */}
        <div>
          <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">Governance Policies</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {governanceStructure.policies.map((policy, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-start">
                  <Scale className="w-6 h-6 text-primary-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">{policy.title}</h4>
                    <p className="text-slate-600 text-sm">{policy.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Board Service Information */}
      <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 lg:p-12 text-white text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-6">Board Service & Commitment</h2>
        <p className="text-lg text-primary-100 mb-8 max-w-3xl mx-auto leading-relaxed">
          Our board members serve three-year terms with the possibility of renewal. They commit to attending quarterly 
          board meetings, participating in committee work, and supporting our fundraising and advocacy efforts. 
          Board service is voluntary, reflecting our members' dedication to improving cancer care in Ghana.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-primary-50 transition-colors duration-200">
            Board Meeting Minutes
          </button>
          <button className="px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-colors duration-200 border border-primary-400">
            Annual Reports
          </button>
        </div>
      </div>
    </div>
  );
};

export default Board;
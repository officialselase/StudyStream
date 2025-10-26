import { User, Mail, Linkedin, Award, BookOpen, Heart, Stethoscope, Users, Brain, Shield, Globe, Phone } from "lucide-react";

const Staff = () => {
  const departments = [
    {
      name: "Leadership Team",
      description: "Our executive leadership guiding Ghana Cancer Lifeline's mission and strategic direction.",
      members: [
        {
          name: "Dr. Akosua Mensah",
          title: "Executive Director & Founder",
          image: "/api/placeholder/300/300",
          bio: "Dr. Mensah is a renowned oncologist with over 15 years of experience in cancer care across Ghana. She founded Ghana Cancer Lifeline after witnessing the gaps in support services for cancer patients and their families. She holds an MD from the University of Ghana Medical School and completed her oncology fellowship at Korle-Bu Teaching Hospital.",
          expertise: ["Oncology", "Healthcare Leadership", "Community Health", "Medical Education"],
          education: "MD, University of Ghana Medical School; Fellowship in Oncology, Korle-Bu Teaching Hospital",
          email: "akosua.mensah@ghanacancerlifeline.org",
          linkedin: "https://linkedin.com/in/akosua-mensah",
          achievements: [
            "Ghana Medical Association Excellence Award 2022",
            "WHO Community Health Leadership Recognition 2021",
            "Published 25+ research papers on cancer care in West Africa"
          ]
        },
        {
          name: "Kwame Asante",
          title: "Chief Operating Officer",
          image: "/api/placeholder/300/300",
          bio: "Kwame brings over 12 years of experience in healthcare administration and non-profit management. He previously served as Operations Director at the Ghana Health Service and has been instrumental in scaling healthcare initiatives across rural Ghana. His expertise in organizational development has been crucial to our expansion.",
          expertise: ["Healthcare Operations", "Non-profit Management", "Strategic Planning", "Rural Healthcare"],
          education: "MBA, University of Ghana Business School; BSc Public Administration, University of Cape Coast",
          email: "kwame.asante@ghanacancerlifeline.org",
          linkedin: "https://linkedin.com/in/kwame-asante",
          achievements: [
            "Led implementation of telemedicine programs in 50+ rural clinics",
            "Certified Project Management Professional (PMP)",
            "Ghana Healthcare Excellence Award 2020"
          ]
        },
        {
          name: "Dr. Fatima Al-Hassan",
          title: "Chief Medical Officer",
          image: "/api/placeholder/300/300",
          bio: "Dr. Al-Hassan is a board-certified oncologist and palliative care specialist with extensive experience in both clinical practice and medical research. She leads our medical advisory board and ensures all health information on our platform meets the highest standards of accuracy and cultural sensitivity.",
          expertise: ["Clinical Oncology", "Palliative Care", "Medical Research", "Cultural Competency"],
          education: "MD, Kwame Nkrumah University of Science and Technology; Residency in Internal Medicine, Komfo Anokye Teaching Hospital; Fellowship in Oncology, University of Cape Town",
          email: "fatima.alhassan@ghanacancerlifeline.org",
          linkedin: "https://linkedin.com/in/fatima-alhassan",
          achievements: [
            "Lead researcher on 15+ clinical trials",
            "Board certification in Medical Oncology and Palliative Medicine",
            "African Cancer Research Network Leadership Award 2023"
          ]
        }
      ]
    },
    {
      name: "Medical & Clinical Team",
      description: "Our healthcare professionals providing medical oversight and clinical expertise.",
      members: [
        {
          name: "Dr. Emmanuel Osei",
          title: "Senior Medical Advisor",
          image: "/api/placeholder/300/300",
          bio: "Dr. Osei is a practicing oncologist at Korle-Bu Teaching Hospital with a special interest in breast and cervical cancers. He provides medical oversight for our educational content and leads our clinical advisory committee. His research focuses on improving cancer screening programs in Ghana.",
          expertise: ["Breast Cancer", "Cervical Cancer", "Cancer Screening", "Medical Education"],
          education: "MD, University of Ghana Medical School; Fellowship in Surgical Oncology, National Cancer Institute, USA",
          email: "emmanuel.osei@ghanacancerlifeline.org",
          achievements: [
            "Established Ghana's first mobile mammography program",
            "Published 30+ peer-reviewed articles on cancer screening",
            "Ghana Cancer Society Research Excellence Award 2022"
          ]
        },
        {
          name: "Nurse Abena Owusu",
          title: "Clinical Coordinator",
          image: "/api/placeholder/300/300",
          bio: "Nurse Owusu is a certified oncology nurse with 10 years of experience in cancer care. She coordinates our clinical programs and leads training for community health workers. Her compassionate approach and clinical expertise make her invaluable to our patient support initiatives.",
          expertise: ["Oncology Nursing", "Patient Education", "Community Health", "Palliative Care"],
          education: "BSc Nursing, University of Ghana; Oncology Nursing Certification, Ghana Nurses and Midwifery Council",
          email: "abena.owusu@ghanacancerlifeline.org",
          achievements: [
            "Trained over 200 community health workers in cancer care",
            "Ghana Nursing Excellence Award 2021",
            "Certified in Oncology Nursing and Palliative Care"
          ]
        },
        {
          name: "Dr. Yaw Boateng",
          title: "Pediatric Oncology Specialist",
          image: "/api/placeholder/300/300",
          bio: "Dr. Boateng specializes in childhood cancers and has been working to improve pediatric cancer outcomes in Ghana. He leads our initiatives focused on supporting families with children facing cancer and advocates for better pediatric cancer care infrastructure.",
          expertise: ["Pediatric Oncology", "Childhood Cancer", "Family Support", "Medical Advocacy"],
          education: "MD, Kwame Nkrumah University of Science and Technology; Pediatric Residency, Komfo Anokye Teaching Hospital; Fellowship in Pediatric Oncology, Hospital for Sick Children, Canada",
          email: "yaw.boateng@ghanacancerlifeline.org",
          achievements: [
            "Established Ghana's first dedicated pediatric oncology unit",
            "International Society of Pediatric Oncology Member",
            "Childhood Cancer International Recognition Award 2023"
          ]
        }
      ]
    },
    {
      name: "Technology & Innovation",
      description: "Our technical team developing and maintaining our digital platform and AI systems.",
      members: [
        {
          name: "Nana Ama Sarpong",
          title: "Chief Technology Officer",
          image: "/api/placeholder/300/300",
          bio: "Nana Ama is a software engineer and AI specialist who leads our technology initiatives. She has extensive experience in healthcare technology and machine learning, with a passion for using technology to improve healthcare access in Africa. She oversees the development of our AI assistant and platform infrastructure.",
          expertise: ["Software Engineering", "Artificial Intelligence", "Healthcare Technology", "Machine Learning"],
          education: "MSc Computer Science, University of Ghana; BSc Information Technology, Ashesi University",
          email: "nanaama.sarpong@ghanacancerlifeline.org",
          linkedin: "https://linkedin.com/in/nanaama-sarpong",
          achievements: [
            "Led development of award-winning healthcare AI systems",
            "Google AI for Social Good Fellow 2022",
            "Published research on AI applications in African healthcare"
          ]
        },
        {
          name: "Kofi Adjei",
          title: "Senior Software Developer",
          image: "/api/placeholder/300/300",
          bio: "Kofi is a full-stack developer with expertise in web applications and mobile development. He focuses on creating user-friendly interfaces and ensuring our platform is accessible across different devices and internet connections. His work ensures our platform reaches users in both urban and rural areas.",
          expertise: ["Full-Stack Development", "Mobile Applications", "User Experience", "Accessibility"],
          education: "BSc Computer Science, Kwame Nkrumah University of Science and Technology; Certified in React and Node.js Development",
          email: "kofi.adjei@ghanacancerlifeline.org",
          achievements: [
            "Developed mobile-first applications used by 50,000+ users",
            "AWS Certified Solutions Architect",
            "Ghana Tech Excellence Award 2022"
          ]
        },
        {
          name: "Adwoa Asiedu",
          title: "Data Scientist & AI Researcher",
          image: "/api/placeholder/300/300",
          bio: "Adwoa specializes in machine learning and natural language processing, focusing on developing AI systems that understand local languages and cultural contexts. She leads the development of our AI assistant's capabilities and ensures it provides culturally appropriate responses.",
          expertise: ["Data Science", "Natural Language Processing", "Machine Learning", "Cultural AI"],
          education: "PhD Data Science, University of Ghana; MSc Statistics, University of Cape Coast",
          email: "adwoa.asiedu@ghanacancerlifeline.org",
          achievements: [
            "Developed multilingual AI models for Ghanaian languages",
            "Published 15+ papers on AI and cultural competency",
            "African AI Research Excellence Award 2023"
          ]
        }
      ]
    },
    {
      name: "Community & Support",
      description: "Our team dedicated to community engagement, patient support, and program coordination.",
      members: [
        {
          name: "Esi Ankrah",
          title: "Community Engagement Director",
          image: "/api/placeholder/300/300",
          bio: "Esi leads our community outreach and engagement initiatives. With a background in social work and community development, she ensures our programs reach those who need them most. She coordinates with local organizations and healthcare facilities to expand our impact across Ghana.",
          expertise: ["Community Outreach", "Social Work", "Program Development", "Partnership Building"],
          education: "MSW Social Work, University of Ghana; BSc Psychology, University of Cape Coast",
          email: "esi.ankrah@ghanacancerlifeline.org",
          achievements: [
            "Established partnerships with 100+ community organizations",
            "Ghana Social Work Association Leadership Award 2021",
            "Trained 500+ community volunteers in cancer support"
          ]
        },
        {
          name: "Samuel Ofosu",
          title: "Patient Support Coordinator",
          image: "/api/placeholder/300/300",
          bio: "Samuel is a cancer survivor who brings personal experience and professional training to his role supporting patients and families. He coordinates our peer support programs and leads training for support group facilitators. His empathetic approach helps create safe spaces for sharing and healing.",
          expertise: ["Peer Support", "Group Facilitation", "Crisis Intervention", "Patient Advocacy"],
          education: "Certificate in Counseling, Ghana Institute of Social Work; Training in Peer Support and Crisis Intervention",
          email: "samuel.ofosu@ghanacancerlifeline.org",
          achievements: [
            "Facilitated 200+ support group sessions",
            "Trained 150+ peer support volunteers",
            "Ghana Cancer Survivor Advocacy Award 2022"
          ]
        },
        {
          name: "Akua Donkor",
          title: "Mental Health Specialist",
          image: "/api/placeholder/300/300",
          bio: "Akua is a licensed clinical psychologist specializing in health psychology and trauma-informed care. She develops our mental health resources and provides clinical oversight for our emotional support programs. Her expertise ensures our platform addresses the psychological aspects of cancer care.",
          expertise: ["Clinical Psychology", "Health Psychology", "Trauma-Informed Care", "Group Therapy"],
          education: "PhD Clinical Psychology, University of Ghana; MSc Psychology, University of Cape Coast; Licensed Clinical Psychologist",
          email: "akua.donkor@ghanacancerlifeline.org",
          achievements: [
            "Developed evidence-based mental health protocols for cancer care",
            "Ghana Psychological Association Excellence Award 2023",
            "Published research on cancer-related psychological support"
          ]
        }
      ]
    },
    {
      name: "Operations & Administration",
      description: "Our administrative team ensuring smooth operations and organizational excellence.",
      members: [
        {
          name: "Grace Mensah",
          title: "Operations Manager",
          image: "/api/placeholder/300/300",
          bio: "Grace oversees daily operations and ensures our programs run smoothly. With extensive experience in healthcare administration, she manages our partnerships with healthcare facilities and coordinates logistics for our community programs. Her attention to detail keeps our organization running efficiently.",
          expertise: ["Operations Management", "Healthcare Administration", "Project Coordination", "Quality Assurance"],
          education: "MBA Operations Management, University of Ghana Business School; BSc Administration, University of Professional Studies",
          email: "grace.mensah@ghanacancerlifeline.org",
          achievements: [
            "Streamlined operations reducing costs by 25%",
            "Certified Project Management Professional (PMP)",
            "Ghana Operations Excellence Award 2022"
          ]
        },
        {
          name: "Joseph Amponsah",
          title: "Finance & Administration Officer",
          image: "/api/placeholder/300/300",
          bio: "Joseph manages our financial operations and ensures fiscal responsibility. He has extensive experience in non-profit financial management and works to maximize the impact of every cedi donated to our organization. His transparency and accountability help maintain donor trust.",
          expertise: ["Financial Management", "Non-profit Accounting", "Budget Planning", "Compliance"],
          education: "ACCA Certified Accountant; BSc Accounting, University of Professional Studies",
          email: "joseph.amponsah@ghanacancerlifeline.org",
          achievements: [
            "Maintained 95%+ program expense ratio for 5 consecutive years",
            "Certified Public Accountant (CPA)",
            "Ghana Non-profit Financial Excellence Award 2021"
          ]
        }
      ]
    }
  ];

  const getIconForExpertise = (expertise: string) => {
    const iconMap: { [key: string]: any } = {
      "Oncology": Stethoscope,
      "Healthcare Leadership": Users,
      "Community Health": Heart,
      "Medical Education": BookOpen,
      "Healthcare Operations": Shield,
      "Non-profit Management": Users,
      "Strategic Planning": Brain,
      "Rural Healthcare": Globe,
      "Clinical Oncology": Stethoscope,
      "Palliative Care": Heart,
      "Medical Research": BookOpen,
      "Cultural Competency": Globe,
      "Breast Cancer": Stethoscope,
      "Cervical Cancer": Stethoscope,
      "Cancer Screening": Shield,
      "Oncology Nursing": Heart,
      "Patient Education": BookOpen,
      "Pediatric Oncology": Heart,
      "Childhood Cancer": Heart,
      "Family Support": Users,
      "Medical Advocacy": Shield,
      "Software Engineering": Brain,
      "Artificial Intelligence": Brain,
      "Healthcare Technology": Shield,
      "Machine Learning": Brain,
      "Full-Stack Development": Brain,
      "Mobile Applications": Brain,
      "User Experience": Users,
      "Accessibility": Heart,
      "Data Science": Brain,
      "Natural Language Processing": Brain,
      "Cultural AI": Globe,
      "Community Outreach": Users,
      "Social Work": Heart,
      "Program Development": Shield,
      "Partnership Building": Users,
      "Peer Support": Heart,
      "Group Facilitation": Users,
      "Crisis Intervention": Shield,
      "Patient Advocacy": Heart,
      "Clinical Psychology": Brain,
      "Health Psychology": Brain,
      "Trauma-Informed Care": Heart,
      "Group Therapy": Users,
      "Operations Management": Shield,
      "Healthcare Administration": Shield,
      "Project Coordination": Brain,
      "Quality Assurance": Shield,
      "Financial Management": Shield,
      "Non-profit Accounting": Shield,
      "Budget Planning": Brain,
      "Compliance": Shield
    };
    
    return iconMap[expertise] || Award;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">Our Staff</h1>
        <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          Meet the dedicated professionals who make Ghana Cancer Lifeline possible. Our diverse team brings together medical expertise, 
          technological innovation, and compassionate care to serve cancer patients and families across Ghana.
        </p>
      </div>

      {/* Team Statistics */}
      <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 lg:p-12 text-white mb-16">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">25+</div>
            <div className="text-primary-100 font-medium">Team Members</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">8</div>
            <div className="text-primary-100 font-medium">Medical Professionals</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">50+</div>
            <div className="text-primary-100 font-medium">Years Combined Experience</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">15+</div>
            <div className="text-primary-100 font-medium">Specializations</div>
          </div>
        </div>
      </div>

      {/* Departments */}
      {departments.map((department, deptIndex) => (
        <div key={deptIndex} className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">{department.name}</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {department.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-1 gap-12">
            {department.members.map((member, memberIndex) => (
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

                    {/* Education */}
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-slate-800 mb-2">Education</h4>
                      <p className="text-slate-600">{member.education}</p>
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

                    {/* Contact */}
                    <div className="flex flex-wrap gap-4">
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg transition-colors duration-200"
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        Email
                      </a>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-lg transition-colors duration-200"
                        >
                          <Linkedin className="w-4 h-4 mr-2" />
                          LinkedIn
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Join Our Team CTA */}
      <div className="bg-gradient-to-br from-slate-50 to-primary-50 rounded-3xl p-8 lg:p-12 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">Join Our Team</h2>
        <p className="text-lg text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Are you passionate about improving cancer care in Ghana? We're always looking for dedicated professionals 
          who share our mission of providing compassionate support and innovative solutions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200">
            View Open Positions
          </button>
          <button className="px-8 py-4 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors duration-200">
            Learn About Volunteering
          </button>
        </div>
      </div>
    </div>
  );
};

export default Staff;
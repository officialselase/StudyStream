import { 
  Briefcase, 
  Heart, 
  GraduationCap, 
  MapPin, 
  Clock, 
  Users, 
  Award, 
  Mail, 
  Calendar,
  CheckCircle,
  ArrowRight,
  Building,
  Globe,
  Stethoscope,
  Code,
  UserCheck,
  BookOpen,
  Shield
} from "lucide-react";

const Careers = () => {
  const jobOpenings = [
    {
      id: 1,
      title: "Senior Oncology Nurse",
      department: "Medical & Clinical",
      location: "Accra, Ghana",
      type: "Full-time",
      experience: "5+ years",
      posted: "2 days ago",
      description: "Join our clinical team to provide direct patient support and coordinate care programs across Ghana. Lead training initiatives for community health workers.",
      requirements: [
        "BSc in Nursing with oncology specialization",
        "5+ years of oncology nursing experience",
        "Valid Ghana Nursing Council license",
        "Experience in community health programs",
        "Fluency in English and at least one local language"
      ],
      responsibilities: [
        "Provide clinical oversight for patient support programs",
        "Train and mentor community health workers",
        "Develop nursing protocols for cancer care",
        "Coordinate with healthcare facilities across Ghana"
      ],
      benefits: [
        "Competitive salary with performance bonuses",
        "Comprehensive health insurance",
        "Professional development opportunities",
        "Flexible working arrangements"
      ],
      icon: Stethoscope,
      color: "blue"
    },
    {
      id: 2,
      title: "Full-Stack Software Developer",
      department: "Technology & Innovation",
      location: "Accra, Ghana (Hybrid)",
      type: "Full-time",
      experience: "3+ years",
      posted: "1 week ago",
      description: "Help build and maintain our digital platform that serves thousands of cancer patients and families. Work on AI integration and mobile applications.",
      requirements: [
        "BSc in Computer Science or related field",
        "3+ years of full-stack development experience",
        "Proficiency in React, Node.js, and Python",
        "Experience with healthcare or social impact applications",
        "Knowledge of AI/ML integration preferred"
      ],
      responsibilities: [
        "Develop and maintain web and mobile applications",
        "Integrate AI systems for patient support",
        "Ensure platform security and accessibility",
        "Collaborate with medical team on feature development"
      ],
      benefits: [
        "Competitive tech industry salary",
        "Remote work flexibility",
        "Latest technology and equipment",
        "Conference and training budget"
      ],
      icon: Code,
      color: "purple"
    },
    {
      id: 3,
      title: "Community Outreach Coordinator",
      department: "Community & Support",
      location: "Multiple locations across Ghana",
      type: "Full-time",
      experience: "2+ years",
      posted: "3 days ago",
      description: "Lead community engagement initiatives and build partnerships with local organizations to expand our reach across Ghana's 16 regions.",
      requirements: [
        "Degree in Social Work, Public Health, or related field",
        "2+ years of community outreach experience",
        "Strong communication skills in multiple Ghanaian languages",
        "Experience working with healthcare organizations",
        "Willingness to travel across Ghana"
      ],
      responsibilities: [
        "Develop and implement community outreach strategies",
        "Build partnerships with local healthcare facilities",
        "Organize community education programs",
        "Train local volunteers and community health workers"
      ],
      benefits: [
        "Travel allowances and accommodation",
        "Community impact bonus program",
        "Professional development in public health",
        "Networking opportunities across Ghana"
      ],
      icon: Users,
      color: "green"
    },
    {
      id: 4,
      title: "Clinical Psychologist",
      department: "Mental Health & Support",
      location: "Accra, Ghana",
      type: "Full-time",
      experience: "4+ years",
      posted: "5 days ago",
      description: "Provide mental health support for cancer patients and families. Develop psychological support programs and train peer counselors.",
      requirements: [
        "PhD or Masters in Clinical Psychology",
        "Valid license from Ghana Psychology Council",
        "4+ years of clinical experience",
        "Experience in health psychology or oncology",
        "Training in trauma-informed care"
      ],
      responsibilities: [
        "Provide individual and group therapy sessions",
        "Develop mental health resources and protocols",
        "Train peer support volunteers",
        "Conduct psychological assessments and interventions"
      ],
      benefits: [
        "Professional development in health psychology",
        "Supervision and mentoring opportunities",
        "Research collaboration possibilities",
        "Flexible scheduling for clinical work"
      ],
      icon: Heart,
      color: "red"
    }
  ];

  const volunteerOpportunities = [
    {
      title: "Peer Support Volunteer",
      commitment: "4-6 hours per week",
      location: "Virtual & In-person",
      description: "Support cancer patients and families through one-on-one conversations and group sessions.",
      requirements: [
        "Personal experience with cancer (as patient, survivor, or caregiver)",
        "Completed peer support training program",
        "Strong listening and communication skills",
        "Commitment to confidentiality and boundaries"
      ],
      training: "40-hour comprehensive training program provided",
      icon: Heart,
      color: "red"
    },
    {
      title: "Community Health Educator",
      commitment: "6-8 hours per month",
      location: "Community centers across Ghana",
      description: "Deliver cancer awareness and prevention education in local communities.",
      requirements: [
        "Background in health, education, or community work",
        "Ability to speak local languages",
        "Comfortable with public speaking",
        "Reliable transportation"
      ],
      training: "Monthly training sessions and resource materials provided",
      icon: BookOpen,
      color: "blue"
    },
    {
      title: "Technology Support Volunteer",
      commitment: "2-4 hours per week",
      location: "Remote",
      description: "Help maintain our digital platform and provide technical support to users.",
      requirements: [
        "Basic web development or IT support skills",
        "Experience with content management systems",
        "Patient and helpful attitude",
        "Available during evening hours"
      ],
      training: "Platform-specific training and ongoing support provided",
      icon: Code,
      color: "purple"
    },
    {
      title: "Event Coordination Volunteer",
      commitment: "10-15 hours per month",
      location: "Various locations",
      description: "Help organize fundraising events, awareness campaigns, and community gatherings.",
      requirements: [
        "Event planning or coordination experience",
        "Strong organizational skills",
        "Ability to work with diverse teams",
        "Flexible schedule for events"
      ],
      training: "Event management workshops and mentoring provided",
      icon: Calendar,
      color: "green"
    }
  ];

  const internshipPrograms = [
    {
      title: "Medical Research Internship",
      duration: "3-6 months",
      department: "Research & Development",
      eligibility: "Medical students, Public Health students",
      description: "Contribute to ongoing research projects on cancer care in Ghana and gain hands-on experience in medical research.",
      learningOutcomes: [
        "Research methodology and data analysis",
        "Medical writing and publication process",
        "Healthcare system navigation in Ghana",
        "Community-based participatory research"
      ],
      requirements: [
        "Currently enrolled in medical or public health program",
        "Strong academic performance (GPA 3.5+)",
        "Interest in oncology or public health research",
        "Basic statistical analysis skills"
      ],
      icon: Stethoscope,
      color: "blue"
    },
    {
      title: "Software Development Internship",
      duration: "3-4 months",
      department: "Technology & Innovation",
      eligibility: "Computer Science, IT students",
      description: "Work on real projects improving our platform's functionality and user experience while learning about healthcare technology.",
      learningOutcomes: [
        "Full-stack web development",
        "Healthcare technology standards",
        "AI/ML applications in healthcare",
        "Agile development methodologies"
      ],
      requirements: [
        "Currently enrolled in Computer Science or related program",
        "Proficiency in JavaScript, React, or Python",
        "Portfolio of previous projects",
        "Interest in healthcare technology"
      ],
      icon: Code,
      color: "purple"
    },
    {
      title: "Community Health Internship",
      duration: "4-6 months",
      department: "Community & Support",
      eligibility: "Social Work, Psychology, Public Health students",
      description: "Gain field experience in community health programs and learn about cancer support services in Ghana.",
      learningOutcomes: [
        "Community engagement strategies",
        "Program evaluation and assessment",
        "Cultural competency in healthcare",
        "Grant writing and fundraising"
      ],
      requirements: [
        "Currently enrolled in relevant degree program",
        "Strong communication skills",
        "Interest in community health work",
        "Willingness to travel within Ghana"
      ],
      icon: Users,
      color: "green"
    },
    {
      title: "Digital Marketing Internship",
      duration: "3-4 months",
      department: "Communications & Outreach",
      eligibility: "Marketing, Communications, Journalism students",
      description: "Help develop and implement digital marketing strategies to increase awareness and engagement with our platform.",
      learningOutcomes: [
        "Healthcare marketing and communications",
        "Social media strategy and management",
        "Content creation and storytelling",
        "Analytics and performance measurement"
      ],
      requirements: [
        "Currently enrolled in Marketing, Communications, or related program",
        "Experience with social media platforms",
        "Strong writing and creative skills",
        "Basic knowledge of digital marketing tools"
      ],
      icon: Globe,
      color: "orange"
    }
  ];

  const benefits = [
    {
      title: "Comprehensive Health Coverage",
      description: "Full medical, dental, and vision insurance for you and your family",
      icon: Shield,
      color: "blue"
    },
    {
      title: "Professional Development",
      description: "Annual training budget, conference attendance, and skill development programs",
      icon: GraduationCap,
      color: "purple"
    },
    {
      title: "Flexible Work Arrangements",
      description: "Hybrid work options, flexible hours, and work-life balance support",
      icon: Clock,
      color: "green"
    },
    {
      title: "Meaningful Impact",
      description: "Direct contribution to improving cancer care and support across Ghana",
      icon: Heart,
      color: "red"
    },
    {
      title: "Collaborative Environment",
      description: "Work with passionate professionals from diverse backgrounds",
      icon: Users,
      color: "orange"
    },
    {
      title: "Career Growth",
      description: "Clear advancement paths and leadership development opportunities",
      icon: Award,
      color: "yellow"
    }
  ];

  const getColorClasses = (color: string, type: "bg" | "text" | "border" = "bg") => {
    const colorMap = {
      bg: {
        blue: "bg-blue-100",
        purple: "bg-purple-100",
        green: "bg-green-100",
        red: "bg-red-100",
        orange: "bg-orange-100",
        yellow: "bg-yellow-100"
      },
      text: {
        blue: "text-blue-600",
        purple: "text-purple-600",
        green: "text-green-600",
        red: "text-red-600",
        orange: "text-orange-600",
        yellow: "text-yellow-600"
      },
      border: {
        blue: "border-blue-200",
        purple: "border-purple-200",
        green: "border-green-200",
        red: "border-red-200",
        orange: "border-orange-200",
        yellow: "border-yellow-200"
      }
    } as const;
    
    const colorKey = color as keyof typeof colorMap.bg;
    return colorMap[type][colorKey] || colorMap[type].blue;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">Join Our Mission</h1>
        <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
          Be part of a team that's transforming cancer care in Ghana. Whether you're looking for a career, 
          volunteer opportunity, or internship, we have meaningful ways for you to make a difference.
        </p>
      </div>

      {/* Impact Statistics */}
      <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 lg:p-12 text-white mb-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Our Team's Impact</h2>
          <p className="text-primary-100 text-lg">Together, we're making a difference across Ghana</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">25+</div>
            <div className="text-primary-100 font-medium">Team Members</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">100+</div>
            <div className="text-primary-100 font-medium">Active Volunteers</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">50+</div>
            <div className="text-primary-100 font-medium">Interns Trained</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold mb-2">15,000+</div>
            <div className="text-primary-100 font-medium">Lives Impacted</div>
          </div>
        </div>
      </div>

      {/* Job Openings */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Current Job Openings</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Join our full-time team and build a career that makes a meaningful impact on cancer care in Ghana.
          </p>
        </div>

        <div className="grid gap-8">
          {jobOpenings.map((job) => {
            const IconComponent = job.icon;
            return (
              <div key={job.id} className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="flex items-start mb-4 lg:mb-0">
                      <div className={`w-16 h-16 ${getColorClasses(job.color)} rounded-2xl flex items-center justify-center mr-4 flex-shrink-0`}>
                        <IconComponent className={`w-8 h-8 ${getColorClasses(job.color, "text")}`} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">{job.title}</h3>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                          <div className="flex items-center">
                            <Building className="w-4 h-4 mr-1" />
                            {job.department}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {job.type}
                          </div>
                          <div className="flex items-center">
                            <Award className="w-4 h-4 mr-1" />
                            {job.experience}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-slate-500">Posted {job.posted}</div>
                  </div>

                  <p className="text-slate-600 mb-6 leading-relaxed">{job.description}</p>

                  <div className="grid lg:grid-cols-3 gap-6 mb-6">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-3">Requirements</h4>
                      <ul className="space-y-2">
                        {job.requirements.map((req, index) => (
                          <li key={index} className="flex items-start text-sm text-slate-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-800 mb-3">Key Responsibilities</h4>
                      <ul className="space-y-2">
                        {job.responsibilities.map((resp, index) => (
                          <li key={index} className="flex items-start text-sm text-slate-600">
                            <ArrowRight className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-800 mb-3">Benefits</h4>
                      <ul className="space-y-2">
                        {job.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start text-sm text-slate-600">
                            <Heart className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200 flex items-center justify-center">
                      <Mail className="w-4 h-4 mr-2" />
                      Apply Now
                    </button>
                    <button className="px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors duration-200">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Volunteer Opportunities */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Volunteer Opportunities</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Make a difference in your spare time. Our volunteer programs offer flexible ways to support cancer patients and families across Ghana.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {volunteerOpportunities.map((volunteer, index) => {
            const IconComponent = volunteer.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
                <div className="flex items-start mb-6">
                  <div className={`w-12 h-12 ${getColorClasses(volunteer.color)} rounded-2xl flex items-center justify-center mr-4 flex-shrink-0`}>
                    <IconComponent className={`w-6 h-6 ${getColorClasses(volunteer.color, "text")}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{volunteer.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-3">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {volunteer.commitment}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {volunteer.location}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-slate-600 mb-4 leading-relaxed">{volunteer.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-slate-800 mb-2">Requirements</h4>
                  <ul className="space-y-1">
                    {volunteer.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-start text-sm text-slate-600">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-2 mt-1 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-slate-800 mb-2">Training Provided</h4>
                  <p className="text-sm text-slate-600">{volunteer.training}</p>
                </div>

                <button className="w-full px-6 py-3 bg-secondary-500 text-white rounded-xl font-semibold hover:bg-secondary-600 transition-colors duration-200">
                  Apply to Volunteer
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Internship Programs */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Internship Programs</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Gain valuable experience while contributing to meaningful work. Our internship programs provide hands-on learning in healthcare, technology, and community development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {internshipPrograms.map((internship, index) => {
            const IconComponent = internship.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
                <div className="flex items-start mb-6">
                  <div className={`w-12 h-12 ${getColorClasses(internship.color)} rounded-2xl flex items-center justify-center mr-4 flex-shrink-0`}>
                    <IconComponent className={`w-6 h-6 ${getColorClasses(internship.color, "text")}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{internship.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-3">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {internship.duration}
                      </div>
                      <div className="flex items-center">
                        <Building className="w-4 h-4 mr-1" />
                        {internship.department}
                      </div>
                    </div>
                    <div className="text-sm text-accent-600 font-medium">{internship.eligibility}</div>
                  </div>
                </div>

                <p className="text-slate-600 mb-4 leading-relaxed">{internship.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-slate-800 mb-2">Learning Outcomes</h4>
                  <ul className="space-y-1">
                    {internship.learningOutcomes.map((outcome, outcomeIndex) => (
                      <li key={outcomeIndex} className="flex items-start text-sm text-slate-600">
                        <GraduationCap className="w-3 h-3 text-blue-500 mr-2 mt-1 flex-shrink-0" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-slate-800 mb-2">Requirements</h4>
                  <ul className="space-y-1">
                    {internship.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-start text-sm text-slate-600">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-2 mt-1 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full px-6 py-3 bg-accent-500 text-white rounded-xl font-semibold hover:bg-accent-600 transition-colors duration-200">
                  Apply for Internship
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Benefits & Culture */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Why Work With Us</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            We believe in taking care of our team so they can take care of our community. Here's what makes Ghana Cancer Lifeline a great place to work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <div className={`w-16 h-16 ${getColorClasses(benefit.color)} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className={`w-8 h-8 ${getColorClasses(benefit.color, "text")}`} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-3">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Application Process */}
      <div className="mb-20">
        <div className="bg-gradient-to-br from-slate-50 to-primary-50 rounded-3xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Application Process</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              We've designed our application process to be straightforward and respectful of your time while ensuring we find the right fit for both you and our mission.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Submit Application</h3>
              <p className="text-slate-600 text-sm">Send your resume, cover letter, and any required documents through our online portal.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Initial Review</h3>
              <p className="text-slate-600 text-sm">Our team reviews applications and contacts qualified candidates within one week.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Interview Process</h3>
              <p className="text-slate-600 text-sm">Participate in interviews with team members and leadership to discuss your fit and goals.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">4</div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Welcome Aboard</h3>
              <p className="text-slate-600 text-sm">Join our team with comprehensive onboarding and mentorship to set you up for success.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact & Apply */}
      <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">Ready to Make a Difference?</h2>
        <p className="text-lg text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Whether you're interested in a full-time position, volunteer opportunity, or internship, we'd love to hear from you. 
          Join us in transforming cancer care and support across Ghana.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button className="px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200 flex items-center justify-center">
            <Mail className="w-5 h-5 mr-2" />
            Apply Now
          </button>
          <button className="px-8 py-4 bg-secondary-500 text-white rounded-xl font-semibold hover:bg-secondary-600 transition-colors duration-200 flex items-center justify-center">
            <Users className="w-5 h-5 mr-2" />
            Volunteer Today
          </button>
          <button className="px-8 py-4 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors duration-200 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 mr-2" />
            Internship Info
          </button>
        </div>

        <div className="text-slate-600">
          <p className="mb-2">Questions about opportunities?</p>
          <p>Email us at <a href="mailto:careers@ghanacancerlifeline.org" className="text-primary-600 hover:text-primary-700 font-medium">careers@ghanacancerlifeline.org</a></p>
        </div>
      </div>
    </div>
  );
};

export default Careers;
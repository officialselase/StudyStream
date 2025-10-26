import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Megaphone, 
  Users, 
  Calendar, 
  Target, 
  FileText, 
  Download, 
  Share2, 
  Mail, 
  Phone, 
  ExternalLink,
  AlertCircle,
  CheckCircle,
  Clock,
  ArrowRight
} from "lucide-react";

const AdvocacyActionCenter = () => {
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [emailSignup, setEmailSignup] = useState("");

  // Current Campaigns Data
  const currentCampaigns = [
    {
      id: "early-screening",
      title: "Universal Cancer Screening Access",
      description: "Advocating for free cancer screening programs in all regions of Ghana",
      status: "active",
      priority: "high",
      participants: 2847,
      goal: 5000,
      deadline: "2024-12-31",
      category: "Healthcare Access",
      actions: [
        "Sign the petition",
        "Contact your MP",
        "Share on social media",
        "Attend town halls"
      ],
      progress: 57,
      updates: [
        {
          date: "2024-10-20",
          title: "Meeting with Ministry of Health",
          content: "Productive discussion about expanding screening programs to rural areas."
        },
        {
          date: "2024-10-15",
          title: "2,500 Signatures Reached",
          content: "Halfway to our goal! Thank you to all supporters."
        }
      ]
    },
    {
      id: "treatment-funding",
      title: "Cancer Treatment Funding Initiative",
      description: "Push for increased government funding for cancer treatment and medications",
      status: "active",
      priority: "high",
      participants: 1923,
      goal: 3000,
      deadline: "2024-11-30",
      category: "Healthcare Funding",
      actions: [
        "Submit testimony",
        "Join advocacy calls",
        "Write to officials",
        "Organize locally"
      ],
      progress: 64,
      updates: [
        {
          date: "2024-10-18",
          title: "Parliamentary Committee Hearing",
          content: "Presented evidence on treatment accessibility challenges."
        }
      ]
    },
    {
      id: "awareness-education",
      title: "Cancer Awareness in Schools",
      description: "Mandate cancer awareness education in secondary school health curricula",
      status: "planning",
      priority: "medium",
      participants: 856,
      goal: 2000,
      deadline: "2025-03-31",
      category: "Education",
      actions: [
        "Support curriculum proposal",
        "Engage with educators",
        "Provide resources",
        "Pilot programs"
      ],
      progress: 43,
      updates: []
    }
  ];

  // Action Alerts Data
  const actionAlerts = [
    {
      id: "urgent-vote",
      title: "URGENT: Vote on Healthcare Budget This Week",
      description: "Parliament will vote on the 2025 healthcare budget including cancer care funding. Contact your MP now!",
      urgency: "critical",
      deadline: "2024-10-28",
      actions: [
        {
          type: "call",
          title: "Call Your MP",
          description: "Use our script to call your Member of Parliament",
          link: "#call-script"
        },
        {
          type: "email",
          title: "Send Email",
          description: "Send a pre-written email to your representative",
          link: "#email-template"
        }
      ],
      talking_points: [
        "Cancer affects 1 in 8 Ghanaians",
        "Early detection saves lives and reduces costs",
        "Rural communities need better access to care",
        "Investment in cancer care creates jobs"
      ]
    },
    {
      id: "consultation-period",
      title: "Public Consultation: National Cancer Strategy",
      description: "The Ministry of Health is seeking public input on the National Cancer Control Strategy. Your voice matters!",
      urgency: "high",
      deadline: "2024-11-15",
      actions: [
        {
          type: "submit",
          title: "Submit Comments",
          description: "Provide feedback on the proposed strategy",
          link: "#consultation-form"
        },
        {
          type: "attend",
          title: "Attend Public Hearing",
          description: "Join the public hearing in Accra",
          link: "#hearing-details"
        }
      ],
      talking_points: [
        "Need for comprehensive prevention programs",
        "Importance of palliative care services",
        "Training more oncology specialists",
        "Improving cancer data collection"
      ]
    }
  ];

  // Advocacy Toolkit Resources
  const toolkitResources = [
    {
      category: "Templates & Scripts",
      items: [
        {
          title: "Email Templates for MPs",
          description: "Pre-written emails for various cancer policy issues",
          type: "document",
          downloadUrl: "#email-templates"
        },
        {
          title: "Phone Call Scripts",
          description: "Talking points for calling representatives",
          type: "document",
          downloadUrl: "#call-scripts"
        },
        {
          title: "Social Media Templates",
          description: "Ready-to-share posts for advocacy campaigns",
          type: "document",
          downloadUrl: "#social-templates"
        }
      ]
    },
    {
      category: "Research & Data",
      items: [
        {
          title: "Cancer Statistics in Ghana",
          description: "Latest data on cancer incidence and outcomes",
          type: "pdf",
          downloadUrl: "#cancer-stats"
        },
        {
          title: "Healthcare Access Report",
          description: "Analysis of cancer care accessibility across regions",
          type: "pdf",
          downloadUrl: "#access-report"
        },
        {
          title: "Economic Impact Study",
          description: "Cost-benefit analysis of cancer prevention programs",
          type: "pdf",
          downloadUrl: "#economic-study"
        }
      ]
    },
    {
      category: "Training Materials",
      items: [
        {
          title: "Advocacy 101 Guide",
          description: "Step-by-step guide to effective advocacy",
          type: "guide",
          downloadUrl: "#advocacy-guide"
        },
        {
          title: "Meeting with Officials",
          description: "How to prepare for and conduct advocacy meetings",
          type: "guide",
          downloadUrl: "#meeting-guide"
        },
        {
          title: "Organizing Community Events",
          description: "Toolkit for organizing local advocacy events",
          type: "guide",
          downloadUrl: "#event-toolkit"
        }
      ]
    },
    {
      category: "Visual Resources",
      items: [
        {
          title: "Infographics Library",
          description: "Visual materials for presentations and social media",
          type: "images",
          downloadUrl: "#infographics"
        },
        {
          title: "Presentation Templates",
          description: "PowerPoint templates for advocacy presentations",
          type: "presentation",
          downloadUrl: "#presentations"
        },
        {
          title: "Campaign Logos & Graphics",
          description: "Branded materials for campaign use",
          type: "images",
          downloadUrl: "#graphics"
        }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "planning": return "bg-blue-100 text-blue-800";
      case "completed": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical": return "bg-red-500 text-white";
      case "high": return "bg-orange-500 text-white";
      case "medium": return "bg-yellow-500 text-white";
      default: return "bg-blue-500 text-white";
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "document": return <FileText className="w-5 h-5" />;
      case "pdf": return <FileText className="w-5 h-5" />;
      case "guide": return <FileText className="w-5 h-5" />;
      case "images": return <FileText className="w-5 h-5" />;
      case "presentation": return <FileText className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center">
              <Megaphone className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            Advocacy Action Center
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Take action on critical cancer policy issues in Ghana. Join campaigns, respond to action alerts, 
            and access tools to make your voice heard by policymakers.
          </p>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="campaigns" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="campaigns" className="flex items-center">
              <Target className="w-4 h-4 mr-2" />
              Current Campaigns
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center">
              <AlertCircle className="w-4 h-4 mr-2" />
              Action Alerts
            </TabsTrigger>
            <TabsTrigger value="toolkit" className="flex items-center">
              <FileText className="w-4 h-4 mr-2" />
              Advocacy Toolkit
            </TabsTrigger>
          </TabsList>

          {/* Current Campaigns Tab */}
          <TabsContent value="campaigns" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {currentCampaigns.map((campaign) => (
                <Card key={campaign.id} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge className={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                      <Badge className={getPriorityColor(campaign.priority)}>
                        {campaign.priority} priority
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{campaign.title}</CardTitle>
                    <CardDescription>{campaign.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Progress */}
                      <div>
                        <div className="flex justify-between text-sm text-slate-600 mb-1">
                          <span>{campaign.participants.toLocaleString()} participants</span>
                          <span>Goal: {campaign.goal.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${campaign.progress}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {campaign.progress}% complete
                        </div>
                      </div>

                      {/* Category and Deadline */}
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">
                          <Calendar className="w-4 h-4 inline mr-1" />
                          {new Date(campaign.deadline).toLocaleDateString()}
                        </span>
                        <Badge variant="outline">{campaign.category}</Badge>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">Ways to Help:</h4>
                        <ul className="text-sm text-slate-600 space-y-1">
                          {campaign.actions.slice(0, 2).map((action, index) => (
                            <li key={index} className="flex items-center">
                              <CheckCircle className="w-3 h-3 mr-2 text-green-500" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button 
                        className="w-full"
                        onClick={() => setSelectedCampaign(campaign.id)}
                      >
                        Join Campaign
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Campaign Details Modal would go here */}
            {selectedCampaign && (
              <div className="mt-8 p-6 bg-white rounded-lg border border-slate-200">
                <h3 className="text-lg font-semibold mb-4">Campaign Actions</h3>
                <p className="text-slate-600 mb-4">
                  Thank you for your interest! Campaign participation features are coming soon.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedCampaign(null)}
                >
                  Close
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Action Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <div className="space-y-6">
              {actionAlerts.map((alert) => (
                <Card key={alert.id} className="border-l-4 border-l-red-500">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <Badge className={getUrgencyColor(alert.urgency)}>
                            {alert.urgency.toUpperCase()}
                          </Badge>
                          <div className="flex items-center ml-4 text-sm text-slate-600">
                            <Clock className="w-4 h-4 mr-1" />
                            Deadline: {new Date(alert.deadline).toLocaleDateString()}
                          </div>
                        </div>
                        <CardTitle className="text-xl">{alert.title}</CardTitle>
                        <CardDescription className="text-base mt-2">
                          {alert.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Quick Actions */}
                      <div>
                        <h4 className="font-semibold mb-3">Take Action Now:</h4>
                        <div className="space-y-3">
                          {alert.actions.map((action, index) => (
                            <Button 
                              key={index}
                              variant="outline" 
                              className="w-full justify-start"
                              asChild
                            >
                              <a href={action.link}>
                                {action.type === 'call' && <Phone className="w-4 h-4 mr-2" />}
                                {action.type === 'email' && <Mail className="w-4 h-4 mr-2" />}
                                {action.type === 'submit' && <FileText className="w-4 h-4 mr-2" />}
                                {action.type === 'attend' && <Users className="w-4 h-4 mr-2" />}
                                <div className="text-left">
                                  <div className="font-medium">{action.title}</div>
                                  <div className="text-xs text-slate-500">{action.description}</div>
                                </div>
                              </a>
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* Talking Points */}
                      <div>
                        <h4 className="font-semibold mb-3">Key Talking Points:</h4>
                        <ul className="space-y-2">
                          {alert.talking_points.map((point, index) => (
                            <li key={index} className="flex items-start text-sm">
                              <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <Button className="mr-3">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share Alert
                      </Button>
                      <Button variant="outline">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        More Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Alert Signup */}
            <Card className="bg-primary-50 border-primary-200">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2 text-primary-600" />
                  Stay Informed
                </CardTitle>
                <CardDescription>
                  Get urgent action alerts delivered to your email when time-sensitive advocacy opportunities arise.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={emailSignup}
                    onChange={(e) => setEmailSignup(e.target.value)}
                    className="flex-1"
                  />
                  <Button>
                    Subscribe
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Advocacy Toolkit Tab */}
          <TabsContent value="toolkit" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">
                Advocacy Toolkit
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Access templates, research, training materials, and visual resources to support your advocacy efforts.
              </p>
            </div>

            <div className="space-y-8">
              {toolkitResources.map((category) => (
                <div key={category.category}>
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">
                    {category.category}
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {category.items.map((item, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow duration-200">
                        <CardContent className="p-4">
                          <div className="flex items-start space-x-3">
                            <div className="flex-shrink-0 text-primary-600">
                              {getResourceIcon(item.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-slate-800 mb-1">
                                {item.title}
                              </h4>
                              <p className="text-sm text-slate-600 mb-3">
                                {item.description}
                              </p>
                              <Button 
                                size="sm" 
                                variant="outline"
                                className="w-full"
                                asChild
                              >
                                <a href={item.downloadUrl}>
                                  <Download className="w-4 h-4 mr-2" />
                                  Download
                                </a>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Resources */}
            <Card className="bg-slate-50">
              <CardHeader>
                <CardTitle>Need More Help?</CardTitle>
                <CardDescription>
                  Our advocacy team is here to support your efforts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Training & Support</h4>
                    <p className="text-sm text-slate-600 mb-3">
                      Join our monthly advocacy training sessions or request one-on-one support.
                    </p>
                    <Button variant="outline" size="sm">
                      Request Training
                    </Button>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Custom Materials</h4>
                    <p className="text-sm text-slate-600 mb-3">
                      Need materials tailored to your specific advocacy goals? We can help.
                    </p>
                    <Button variant="outline" size="sm">
                      Request Materials
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdvocacyActionCenter;
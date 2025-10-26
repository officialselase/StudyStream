import { useState } from "react";
import { Building2, Heart, Users, Globe, Award, TrendingUp, ExternalLink, MapPin, Calendar, Target, Handshake, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

const Alliances = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [filterRegion, setFilterRegion] = useState("all");

    const partnerCategories = [
        {
            name: "Healthcare Partners",
            description: "Medical institutions and healthcare providers",
            icon: Heart,
            color: "bg-red-100 text-red-600",
            count: 15
        },
        {
            name: "Corporate Partners",
            description: "Private sector organizations and foundations",
            icon: Building2,
            color: "bg-blue-100 text-blue-600",
            count: 12
        },
        {
            name: "Research Institutions",
            description: "Universities and research organizations",
            icon: TrendingUp,
            color: "bg-purple-100 text-purple-600",
            count: 8
        },
        {
            name: "Community Organizations",
            description: "NGOs, foundations, and community groups",
            icon: Users,
            color: "bg-green-100 text-green-600",
            count: 20
        },
        {
            name: "International Partners",
            description: "Global organizations and international NGOs",
            icon: Globe,
            color: "bg-orange-100 text-orange-600",
            count: 6
        },
        {
            name: "Government Agencies",
            description: "Government departments and public institutions",
            icon: Award,
            color: "bg-indigo-100 text-indigo-600",
            count: 5
        }
    ];

    const alliances = [
        {
            id: 1,
            name: "Korle-Bu Teaching Hospital",
            type: "Healthcare Partner",
            tier: "Strategic Partner",
            region: "Greater Accra",
            description: "Ghana's premier teaching hospital providing specialized cancer care and training healthcare professionals.",
            website: "https://kbth.gov.gh",
            established: "2019",
            focus: ["Oncology Services", "Medical Training", "Research"],
            logo: "🏥",
            impact: "Treated 2,500+ cancer patients annually"
        },
        {
            id: 2,
            name: "MTN Ghana Foundation",
            type: "Corporate Partner",
            tier: "Founding Partner",
            region: "National",
            description: "Leading telecommunications company supporting cancer awareness and treatment accessibility across Ghana.",
            website: "https://mtn.com.gh/foundation",
            established: "2018",
            focus: ["Digital Health", "Community Outreach", "Financial Support"],
            logo: "📱",
            impact: "Funded 50+ community health programs"
        },
        {
            id: 3,
            name: "University of Ghana Medical School",
            type: "Research Institution",
            tier: "Healthcare Partner",
            region: "Greater Accra",
            description: "Premier medical education institution conducting cutting-edge cancer research and training future oncologists.",
            website: "https://ugms.edu.gh",
            established: "2020",
            focus: ["Cancer Research", "Medical Education", "Clinical Trials"],
            logo: "🎓",
            impact: "Published 25+ research papers on cancer in Ghana"
        },
        {
            id: 4,
            name: "Ghana Health Service",
            type: "Government Agency",
            tier: "Strategic Partner",
            region: "National",
            description: "National health service implementing cancer prevention and treatment programs nationwide.",
            website: "https://ghs.gov.gh",
            established: "2017",
            focus: ["Policy Development", "Healthcare Delivery", "Prevention Programs"],
            logo: "🏛️",
            impact: "Established cancer screening in 200+ facilities"
        },
        {
            id: 5,
            name: "World Health Organization Ghana",
            type: "International Partner",
            tier: "Strategic Partner",
            region: "National",
            description: "WHO country office supporting cancer control strategies and capacity building in Ghana.",
            website: "https://who.int/ghana",
            established: "2019",
            focus: ["Policy Support", "Capacity Building", "Technical Assistance"],
            logo: "🌍",
            impact: "Supported national cancer control plan development"
        },
        {
            id: 6,
            name: "Peace and Love Hospital",
            type: "Healthcare Partner",
            tier: "Community Partner",
            region: "Greater Accra",
            description: "Private hospital specializing in cancer care with state-of-the-art oncology facilities.",
            website: "https://peacelove.com.gh",
            established: "2021",
            focus: ["Cancer Treatment", "Palliative Care", "Patient Support"],
            logo: "🏥",
            impact: "Provided free screening for 1,000+ patients"
        },
        {
            id: 7,
            name: "Vodafone Ghana Foundation",
            type: "Corporate Partner",
            tier: "Healthcare Partner",
            region: "National",
            description: "Telecommunications foundation supporting digital health initiatives and telemedicine for cancer care.",
            website: "https://vodafone.com.gh/foundation",
            established: "2020",
            focus: ["Digital Health", "Telemedicine", "Health Technology"],
            logo: "📡",
            impact: "Connected 100+ rural clinics via telemedicine"
        },
        {
            id: 8,
            name: "Breast Care International",
            type: "Community Organization",
            tier: "Strategic Partner",
            region: "National",
            description: "Leading breast cancer advocacy organization providing education, screening, and support services.",
            website: "https://breastcareinternational.org",
            established: "2018",
            focus: ["Breast Cancer Advocacy", "Screening Programs", "Support Groups"],
            logo: "🎗️",
            impact: "Screened 10,000+ women for breast cancer"
        },
        {
            id: 9,
            name: "Kwame Nkrumah University of Science and Technology",
            type: "Research Institution",
            tier: "Healthcare Partner",
            region: "Ashanti",
            description: "Leading technical university conducting biomedical research and developing cancer treatment technologies.",
            website: "https://knust.edu.gh",
            established: "2021",
            focus: ["Biomedical Research", "Technology Development", "Innovation"],
            logo: "🔬",
            impact: "Developed 3 innovative cancer diagnostic tools"
        },
        {
            id: 10,
            name: "Catholic Health Service",
            type: "Healthcare Partner",
            tier: "Community Partner",
            region: "National",
            description: "Faith-based healthcare network providing cancer care services across multiple regions in Ghana.",
            website: "https://chs-ghana.org",
            established: "2019",
            focus: ["Healthcare Delivery", "Community Health", "Palliative Care"],
            logo: "⛪",
            impact: "Operates 15 cancer care centers nationwide"
        },
        {
            id: 11,
            name: "Union for International Cancer Control (UICC)",
            type: "International Partner",
            tier: "Strategic Partner",
            region: "International",
            description: "Global cancer organization supporting capacity building and advocacy efforts in Ghana.",
            website: "https://uicc.org",
            established: "2020",
            focus: ["Global Advocacy", "Capacity Building", "Knowledge Sharing"],
            logo: "🌐",
            impact: "Provided training for 200+ healthcare workers"
        },
        {
            id: 12,
            name: "Ghana Cancer Society",
            type: "Community Organization",
            tier: "Founding Partner",
            region: "National",
            description: "National cancer advocacy organization working to reduce cancer burden through education and support.",
            website: "https://ghanacancersociety.org",
            established: "2017",
            focus: ["Cancer Advocacy", "Public Education", "Patient Support"],
            logo: "🏆",
            impact: "Reached 500,000+ people through awareness campaigns"
        }
    ];

    const coalitions = [
        {
            name: "Ghana Cancer Control Coalition",
            description: "Multi-stakeholder platform bringing together government, healthcare providers, NGOs, and international partners to coordinate cancer control efforts nationwide.",
            members: 25,
            established: "2018",
            focus: ["Policy Coordination", "Resource Mobilization", "Advocacy"],
            achievements: [
                "Developed National Cancer Control Strategy 2020-2025",
                "Established cancer registry system",
                "Secured $5M in international funding"
            ]
        },
        {
            name: "West Africa Cancer Research Network",
            description: "Regional research collaboration connecting Ghana with neighboring countries to advance cancer research and share best practices.",
            members: 12,
            established: "2020",
            focus: ["Research Collaboration", "Knowledge Sharing", "Capacity Building"],
            achievements: [
                "Published 15 collaborative research papers",
                "Trained 100+ researchers across the region",
                "Established shared biobank facility"
            ]
        },
        {
            name: "Digital Health for Cancer Alliance",
            description: "Technology-focused coalition leveraging digital solutions to improve cancer care access and outcomes in Ghana.",
            members: 18,
            established: "2021",
            focus: ["Digital Innovation", "Telemedicine", "Health Technology"],
            achievements: [
                "Launched national cancer patient app",
                "Connected 50+ rural clinics",
                "Developed AI-powered diagnostic tools"
            ]
        }
    ];

    const filteredAlliances = alliances.filter(alliance => {
        const matchesSearch = alliance.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            alliance.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === "all" || alliance.type === filterType;
        const matchesRegion = filterRegion === "all" || alliance.region === filterRegion;

        return matchesSearch && matchesType && matchesRegion;
    });

    const getTierColor = (tier: string) => {
        switch (tier) {
            case "Founding Partner": return "bg-yellow-100 text-yellow-800 border-yellow-200";
            case "Strategic Partner": return "bg-purple-100 text-purple-800 border-purple-200";
            case "Healthcare Partner": return "bg-green-100 text-green-800 border-green-200";
            case "Community Partner": return "bg-blue-100 text-blue-800 border-blue-200";
            default: return "bg-gray-100 text-gray-800 border-gray-200";
        }
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
                            <Handshake className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
                            Alliances & <span className="text-primary-500">Coalitions</span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
                            Discover our network of partners and coalitions working together to transform cancer care in Ghana.
                            Through strategic alliances, we amplify our impact and reach more patients and families in need.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Badge variant="secondary" className="text-sm px-4 py-2">
                                <Users className="w-4 h-4 mr-2" />
                                66+ Active Partners
                            </Badge>
                            <Badge variant="outline" className="text-sm px-4 py-2">
                                <Target className="w-4 h-4 mr-2" />
                                3 Major Coalitions
                            </Badge>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partner Categories Overview */}
            <section className="py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
                            Our Partner Network
                        </h2>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            We collaborate with diverse organizations across healthcare, research, corporate, and community sectors.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {partnerCategories.map((category, index) => {
                            const IconComponent = category.icon;
                            return (
                                <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
                                    <CardContent className="p-6 text-center">
                                        <div className={`w-16 h-16 ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                                            <IconComponent className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-xl font-semibold text-slate-800 mb-2">{category.name}</h3>
                                        <p className="text-slate-600 mb-4">{category.description}</p>
                                        <Badge variant="secondary">{category.count} Partners</Badge>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Search and Filter */}
            <section className="py-8 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <Input
                                placeholder="Search partners by name or description..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <div className="flex gap-4">
                            <Select value={filterType} onValueChange={setFilterType}>
                                <SelectTrigger className="w-48">
                                    <Filter className="w-4 h-4 mr-2" />
                                    <SelectValue placeholder="Filter by type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Types</SelectItem>
                                    <SelectItem value="Healthcare Partner">Healthcare Partners</SelectItem>
                                    <SelectItem value="Corporate Partner">Corporate Partners</SelectItem>
                                    <SelectItem value="Research Institution">Research Institutions</SelectItem>
                                    <SelectItem value="Community Organization">Community Organizations</SelectItem>
                                    <SelectItem value="International Partner">International Partners</SelectItem>
                                    <SelectItem value="Government Agency">Government Agencies</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select value={filterRegion} onValueChange={setFilterRegion}>
                                <SelectTrigger className="w-48">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    <SelectValue placeholder="Filter by region" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Regions</SelectItem>
                                    <SelectItem value="National">National</SelectItem>
                                    <SelectItem value="Greater Accra">Greater Accra</SelectItem>
                                    <SelectItem value="Ashanti">Ashanti</SelectItem>
                                    <SelectItem value="Northern">Northern</SelectItem>
                                    <SelectItem value="Western">Western</SelectItem>
                                    <SelectItem value="International">International</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partners Directory */}
            <section className="py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
                            Partner Directory
                        </h2>
                        <p className="text-lg text-slate-600">
                            {filteredAlliances.length} of {alliances.length} partners
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredAlliances.map((alliance) => (
                            <Card key={alliance.id} className="hover:shadow-lg transition-shadow duration-200">
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="text-3xl">{alliance.logo}</div>
                                            <div>
                                                <CardTitle className="text-lg">{alliance.name}</CardTitle>
                                                <CardDescription className="flex items-center gap-2 mt-1">
                                                    <MapPin className="w-3 h-3" />
                                                    {alliance.region}
                                                </CardDescription>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 mt-2">
                                        <Badge variant="outline" className="text-xs">{alliance.type}</Badge>
                                        <Badge className={`text-xs ${getTierColor(alliance.tier)}`}>{alliance.tier}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-slate-600 text-sm mb-4">{alliance.description}</p>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-sm text-slate-500">
                                            <Calendar className="w-4 h-4" />
                                            Partnership since {alliance.established}
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium text-slate-700 mb-2">Focus Areas:</p>
                                            <div className="flex flex-wrap gap-1">
                                                {alliance.focus.map((area, index) => (
                                                    <Badge key={index} variant="secondary" className="text-xs">{area}</Badge>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="bg-slate-50 p-3 rounded-lg">
                                            <p className="text-sm font-medium text-slate-700 mb-1">Impact:</p>
                                            <p className="text-sm text-slate-600">{alliance.impact}</p>
                                        </div>

                                        <Button variant="outline" size="sm" className="w-full" asChild>
                                            <a href={alliance.website} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="w-4 h-4 mr-2" />
                                                Visit Website
                                            </a>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {filteredAlliances.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-lg text-slate-600">No partners found matching your search criteria.</p>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setSearchTerm("");
                                    setFilterType("all");
                                    setFilterRegion("all");
                                }}
                                className="mt-4"
                            >
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            {/* Coalitions Section */}
            <section className="py-16 lg:py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
                            Strategic Coalitions
                        </h2>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            We lead and participate in multi-stakeholder coalitions that drive systemic change in cancer care across Ghana and West Africa.
                        </p>
                    </div>

                    <div className="space-y-8">
                        {coalitions.map((coalition, index) => (
                            <Card key={index} className="shadow-lg">
                                <CardHeader>
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                        <div>
                                            <CardTitle className="text-2xl">{coalition.name}</CardTitle>
                                            <CardDescription className="text-lg mt-2">{coalition.description}</CardDescription>
                                        </div>
                                        <div className="flex flex-col sm:flex-row gap-4 text-sm">
                                            <Badge variant="outline" className="px-3 py-1">
                                                <Users className="w-4 h-4 mr-2" />
                                                {coalition.members} Members
                                            </Badge>
                                            <Badge variant="outline" className="px-3 py-1">
                                                <Calendar className="w-4 h-4 mr-2" />
                                                Est. {coalition.established}
                                            </Badge>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <h4 className="font-semibold text-slate-800 mb-3">Focus Areas</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {coalition.focus.map((area, areaIndex) => (
                                                    <Badge key={areaIndex} variant="secondary">{area}</Badge>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-800 mb-3">Key Achievements</h4>
                                            <ul className="space-y-2">
                                                {coalition.achievements.map((achievement, achievementIndex) => (
                                                    <li key={achievementIndex} className="flex items-start text-sm text-slate-600">
                                                        <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                                        {achievement}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partnership Impact */}
            <section className="py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
                            Collective Impact
                        </h2>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            Together with our partners, we're making measurable progress in cancer care across Ghana.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <Card className="text-center">
                            <CardContent className="p-6">
                                <div className="text-4xl font-bold text-primary-600 mb-2">66+</div>
                                <p className="text-slate-600">Active Partners</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardContent className="p-6">
                                <div className="text-4xl font-bold text-primary-600 mb-2">500K+</div>
                                <p className="text-slate-600">People Reached</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardContent className="p-6">
                                <div className="text-4xl font-bold text-primary-600 mb-2">15K+</div>
                                <p className="text-slate-600">Patients Served</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardContent className="p-6">
                                <div className="text-4xl font-bold text-primary-600 mb-2">200+</div>
                                <p className="text-slate-600">Healthcare Facilities</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Join Our Network */}
            <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                        Join Our Partner Network
                    </h2>
                    <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                        Ready to make a difference in cancer care? Partner with us to expand access, improve outcomes,
                        and support patients and families across Ghana.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="secondary" asChild>
                            <a href="/become-partner">
                                <Handshake className="w-5 h-5 mr-2" />
                                Become a Partner
                            </a>
                        </Button>
                        <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary-600" asChild>
                            <a href="/contact">
                                Learn More
                            </a>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Alliances;
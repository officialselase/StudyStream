import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
    Search,
    Users,
    Calendar,
    MapPin,
    Clock,
    Award,
    Heart,
    BookOpen,
    Shield,
    CheckCircle,
    AlertCircle,
    Mail,
    Phone
} from 'lucide-react';

interface ResearchStudy {
    id: number;
    title: string;
    description: string;
    detailed_description: string;
    study_type: string;
    status: string;
    min_age?: number;
    max_age?: number;
    cancer_types_list: string[];
    eligibility_criteria: string;
    exclusion_criteria: string;
    duration: string;
    location: string;
    principal_investigator: string;
    institution: string;
    contact_email: string;
    contact_phone: string;
    time_commitment: string;
    compensation: string;
    benefits: string;
    risks: string;
    participant_count: number;
    created_at: string;
}

interface ResearchStats {
    total_studies: number;
    active_studies: number;
    total_participants: number;
    enrolled_participants: number;
    research_interests: number;
    study_types: Record<string, { label: string; count: number }>;
    cancer_types_studied: string[];
}

interface ApplicationForm {
    study: number;
    name: string;
    email: string;
    phone: string;
    age: number | '';
    location: string;
    cancer_status: string;
    cancer_type: string;
    diagnosis_date: string;
    current_treatment: string;
    treatment_history: string;
    medical_conditions: string;
    medications: string;
    motivation: string;
    availability: string;
    previous_research: string;
    consent_to_contact: boolean;
    preferred_contact_method: string;
}

interface InterestForm {
    name: string;
    email: string;
    phone: string;
    location: string;
    interest_areas: string[];
    cancer_types_of_interest: string;
    cancer_experience: string;
    research_experience: string;
    willing_to_travel: boolean;
    max_travel_distance: string;
    preferred_study_types: string[];
    newsletter_subscription: boolean;
    contact_frequency: string;
}

const ParticipateResearch: React.FC = () => {
    const [studies, setStudies] = useState<ResearchStudy[]>([]);
    const [stats, setStats] = useState<ResearchStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStudyType, setSelectedStudyType] = useState('');
    const [showApplicationForm, setShowApplicationForm] = useState(false);
    const [showInterestForm, setShowInterestForm] = useState(false);
    const [selectedStudy, setSelectedStudy] = useState<ResearchStudy | null>(null);

    const [applicationForm, setApplicationForm] = useState<ApplicationForm>({
        study: 0,
        name: '',
        email: '',
        phone: '',
        age: '',
        location: '',
        cancer_status: '',
        cancer_type: '',
        diagnosis_date: '',
        current_treatment: '',
        treatment_history: '',
        medical_conditions: '',
        medications: '',
        motivation: '',
        availability: '',
        previous_research: '',
        consent_to_contact: true,
        preferred_contact_method: 'email'
    });

    const [interestForm, setInterestForm] = useState<InterestForm>({
        name: '',
        email: '',
        phone: '',
        location: '',
        interest_areas: [],
        cancer_types_of_interest: '',
        cancer_experience: '',
        research_experience: '',
        willing_to_travel: false,
        max_travel_distance: '',
        preferred_study_types: [],
        newsletter_subscription: true,
        contact_frequency: 'immediate'
    });

    useEffect(() => {
        fetchStudies();
        fetchStats();
    }, []);

    const fetchStudies = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/research/studies/');
            if (response.ok) {
                const data = await response.json();
                setStudies(data);
            }
        } catch (error) {
            console.error('Error fetching studies:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/research/statistics/');
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const filteredStudies = studies.filter(study => {
        const matchesSearch = study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            study.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            study.cancer_types_list.some(type =>
                type.toLowerCase().includes(searchTerm.toLowerCase())
            );
        const matchesType = !selectedStudyType || study.study_type === selectedStudyType;
        return matchesSearch && matchesType;
    });

    const handleApplicationSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch('http://127.0.0.1:8000/api/research/participate/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(applicationForm),
            });

            if (response.ok) {
                const data = await response.json();
                alert(data.message);
                setShowApplicationForm(false);
                setApplicationForm({
                    study: 0,
                    name: '',
                    email: '',
                    phone: '',
                    age: '',
                    location: '',
                    cancer_status: '',
                    cancer_type: '',
                    diagnosis_date: '',
                    current_treatment: '',
                    treatment_history: '',
                    medical_conditions: '',
                    medications: '',
                    motivation: '',
                    availability: '',
                    previous_research: '',
                    consent_to_contact: true,
                    preferred_contact_method: 'email'
                });
            } else {
                const errorData = await response.json();
                alert(errorData.error || 'There was an error submitting your application.');
            }
        } catch (error) {
            console.error('Error submitting application:', error);
            alert('There was an error submitting your application. Please try again.');
        }
    };

    const handleInterestSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch('http://127.0.0.1:8000/api/research/interest/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(interestForm),
            });

            if (response.ok) {
                const data = await response.json();
                alert(data.message);
                setShowInterestForm(false);
                setInterestForm({
                    name: '',
                    email: '',
                    phone: '',
                    location: '',
                    interest_areas: [],
                    cancer_types_of_interest: '',
                    cancer_experience: '',
                    research_experience: '',
                    willing_to_travel: false,
                    max_travel_distance: '',
                    preferred_study_types: [],
                    newsletter_subscription: true,
                    contact_frequency: 'immediate'
                });
            } else {
                const errorData = await response.json();
                alert('There was an error registering your interest. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting interest:', error);
            alert('There was an error registering your interest. Please try again.');
        }
    };

    const applyToStudy = (study: ResearchStudy) => {
        setSelectedStudy(study);
        setApplicationForm(prev => ({ ...prev, study: study.id }));
        setShowApplicationForm(true);
    };

    const getStudyTypeLabel = (type: string) => {
        const types: Record<string, string> = {
            'clinical_trial': 'Clinical Trial',
            'observational': 'Observational Study',
            'survey': 'Survey Research',
            'interview': 'Interview Study',
            'focus_group': 'Focus Group',
            'registry': 'Patient Registry'
        };
        return types[type] || type;
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'recruiting': return 'bg-green-100 text-green-800';
            case 'active': return 'bg-blue-100 text-blue-800';
            case 'completed': return 'bg-gray-100 text-gray-800';
            case 'paused': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <BookOpen className="mx-auto h-16 w-16 mb-6" />
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Participate in Research
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
                            Join groundbreaking research studies that advance cancer care in Ghana.
                            Your participation helps improve treatments and support for future patients.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                onClick={() => setShowInterestForm(true)}
                                size="lg"
                                className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
                            >
                                Register Your Interest
                            </Button>
                            <Button
                                onClick={() => document.getElementById('studies')?.scrollIntoView({ behavior: 'smooth' })}
                                size="lg"
                                variant="outline"
                                className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3"
                            >
                                Browse Studies
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Statistics Section */}
                {stats && (
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold text-center mb-12">Research Impact</h2>
                        <div className="grid md:grid-cols-4 gap-6">
                            <Card className="text-center">
                                <CardContent className="pt-6">
                                    <Users className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                                    <div className="text-3xl font-bold text-blue-600">{stats.active_studies}</div>
                                    <p className="text-gray-600">Active Studies</p>
                                </CardContent>
                            </Card>

                            <Card className="text-center">
                                <CardContent className="pt-6">
                                    <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
                                    <div className="text-3xl font-bold text-red-600">{stats.enrolled_participants}</div>
                                    <p className="text-gray-600">Enrolled Participants</p>
                                </CardContent>
                            </Card>

                            <Card className="text-center">
                                <CardContent className="pt-6">
                                    <Award className="h-12 w-12 text-green-500 mx-auto mb-4" />
                                    <div className="text-3xl font-bold text-green-600">{stats.research_interests}</div>
                                    <p className="text-gray-600">Research Interests</p>
                                </CardContent>
                            </Card>

                            <Card className="text-center">
                                <CardContent className="pt-6">
                                    <Shield className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                                    <div className="text-3xl font-bold text-purple-600">{stats.cancer_types_studied.length}</div>
                                    <p className="text-gray-600">Cancer Types Studied</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}

                {/* Why Participate Section */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-center mb-12">Why Participate in Research?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card>
                            <CardHeader>
                                <Heart className="h-12 w-12 text-red-500 mb-4" />
                                <CardTitle>Advance Cancer Care</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p>Your participation directly contributes to developing better treatments and improving cancer care for patients in Ghana and beyond.</p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <Users className="h-12 w-12 text-blue-500 mb-4" />
                                <CardTitle>Access to New Treatments</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p>Gain early access to innovative treatments and receive close monitoring from leading cancer specialists throughout your participation.</p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <Shield className="h-12 w-12 text-green-500 mb-4" />
                                <CardTitle>Contribute to Science</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p>Help build the scientific knowledge base that will benefit future generations of cancer patients and their families.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Search and Filter Section */}
                <div id="studies" className="mb-8">
                    <h2 className="text-3xl font-bold text-center mb-8">Available Research Studies</h2>
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <Input
                                placeholder="Search studies by title, description, or cancer type..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <select
                            value={selectedStudyType}
                            onChange={(e) => setSelectedStudyType(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="">All Study Types</option>
                            <option value="clinical_trial">Clinical Trials</option>
                            <option value="observational">Observational Studies</option>
                            <option value="survey">Survey Research</option>
                            <option value="interview">Interview Studies</option>
                            <option value="focus_group">Focus Groups</option>
                            <option value="registry">Patient Registries</option>
                        </select>
                    </div>
                </div>

                {/* Studies List */}
                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading research studies...</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {filteredStudies.map((study) => (
                            <Card key={study.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <CardTitle className="text-xl mb-2">{study.title}</CardTitle>
                                            <CardDescription className="text-base mb-4">
                                                {study.description}
                                            </CardDescription>
                                        </div>
                                        <Badge className={getStatusColor(study.status)}>
                                            {study.status === 'recruiting' ? 'Recruiting' : study.status}
                                        </Badge>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <Badge variant="outline">{getStudyTypeLabel(study.study_type)}</Badge>
                                        {study.cancer_types_list.map((type, index) => (
                                            <Badge key={index} variant="secondary">{type}</Badge>
                                        ))}
                                    </div>
                                </CardHeader>

                                <CardContent>
                                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <MapPin className="h-4 w-4" />
                                            {study.location}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <Calendar className="h-4 w-4" />
                                            Duration: {study.duration}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <Clock className="h-4 w-4" />
                                            {study.time_commitment}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <Users className="h-4 w-4" />
                                            {study.participant_count} participants enrolled
                                        </div>
                                    </div>

                                    {study.compensation && (
                                        <div className="mb-4 p-3 bg-green-50 rounded-lg">
                                            <div className="flex items-center gap-2 text-sm text-green-800">
                                                <CheckCircle className="h-4 w-4" />
                                                <strong>Compensation:</strong> {study.compensation}
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex gap-4">
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button variant="outline">Learn More</Button>
                                            </DialogTrigger>
                                            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                                                <DialogHeader>
                                                    <DialogTitle>{study.title}</DialogTitle>
                                                    <DialogDescription>
                                                        {getStudyTypeLabel(study.study_type)} • {study.location}
                                                    </DialogDescription>
                                                </DialogHeader>

                                                <div className="space-y-6">
                                                    <div>
                                                        <h4 className="font-semibold mb-2">Study Description</h4>
                                                        <p className="text-gray-700 whitespace-pre-line">{study.detailed_description}</p>
                                                    </div>

                                                    <div className="grid md:grid-cols-2 gap-6">
                                                        <div>
                                                            <h4 className="font-semibold mb-2 text-green-700">Eligibility Criteria</h4>
                                                            <div className="text-sm text-gray-700 whitespace-pre-line">{study.eligibility_criteria}</div>
                                                        </div>

                                                        {study.exclusion_criteria && (
                                                            <div>
                                                                <h4 className="font-semibold mb-2 text-red-700">Exclusion Criteria</h4>
                                                                <div className="text-sm text-gray-700 whitespace-pre-line">{study.exclusion_criteria}</div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="grid md:grid-cols-2 gap-6">
                                                        <div>
                                                            <h4 className="font-semibold mb-2">Benefits</h4>
                                                            <p className="text-sm text-gray-700">{study.benefits}</p>
                                                        </div>

                                                        <div>
                                                            <h4 className="font-semibold mb-2">Risks</h4>
                                                            <p className="text-sm text-gray-700">{study.risks}</p>
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <h4 className="font-semibold mb-2">Contact Information</h4>
                                                        <div className="space-y-2 text-sm">
                                                            <p><strong>Principal Investigator:</strong> {study.principal_investigator}</p>
                                                            <p><strong>Institution:</strong> {study.institution}</p>
                                                            <div className="flex items-center gap-2">
                                                                <Mail className="h-4 w-4" />
                                                                <a href={`mailto:${study.contact_email}`} className="text-blue-600 hover:underline">
                                                                    {study.contact_email}
                                                                </a>
                                                            </div>
                                                            {study.contact_phone && (
                                                                <div className="flex items-center gap-2">
                                                                    <Phone className="h-4 w-4" />
                                                                    <a href={`tel:${study.contact_phone}`} className="text-blue-600 hover:underline">
                                                                        {study.contact_phone}
                                                                    </a>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </DialogContent>
                                        </Dialog>

                                        {study.status === 'recruiting' && (
                                            <Button onClick={() => applyToStudy(study)}>
                                                Apply to Participate
                                            </Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {filteredStudies.length === 0 && !loading && (
                    <div className="text-center py-12">
                        <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">No Studies Found</h3>
                        <p className="text-gray-500">
                            Try adjusting your search terms or filters to find relevant research studies.
                        </p>
                    </div>
                )}

                {/* Call to Action */}
                <div className="mt-16 text-center bg-white rounded-lg p-8 shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">Interested in Future Research?</h2>
                    <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                        Register your interest to be notified about new research opportunities that match your profile and preferences.
                    </p>
                    <Button
                        onClick={() => setShowInterestForm(true)}
                        size="lg"
                        className="bg-blue-600 hover:bg-blue-700"
                    >
                        Register Research Interest
                    </Button>
                </div>
            </div>

            {/* Application Form Modal */}
            {showApplicationForm && selectedStudy && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                        <CardHeader>
                            <CardTitle>Apply to Participate: {selectedStudy.title}</CardTitle>
                            <CardDescription>
                                Please fill out this application form to participate in the research study.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleApplicationSubmit} className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Full Name *</label>
                                        <Input
                                            value={applicationForm.name}
                                            onChange={(e) => setApplicationForm(prev => ({ ...prev, name: e.target.value }))}
                                            required
                                            placeholder="Your full name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Email *</label>
                                        <Input
                                            type="email"
                                            value={applicationForm.email}
                                            onChange={(e) => setApplicationForm(prev => ({ ...prev, email: e.target.value }))}
                                            required
                                            placeholder="your.email@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Phone</label>
                                        <Input
                                            value={applicationForm.phone}
                                            onChange={(e) => setApplicationForm(prev => ({ ...prev, phone: e.target.value }))}
                                            placeholder="+233 XX XXX XXXX"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Age *</label>
                                        <Input
                                            type="number"
                                            value={applicationForm.age}
                                            onChange={(e) => setApplicationForm(prev => ({ ...prev, age: e.target.value ? parseInt(e.target.value) : '' }))}
                                            required
                                            min="18"
                                            max="120"
                                            placeholder="Your age"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Location *</label>
                                        <Input
                                            value={applicationForm.location}
                                            onChange={(e) => setApplicationForm(prev => ({ ...prev, location: e.target.value }))}
                                            required
                                            placeholder="City, Region"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Cancer Status *</label>
                                        <select
                                            value={applicationForm.cancer_status}
                                            onChange={(e) => setApplicationForm(prev => ({ ...prev, cancer_status: e.target.value }))}
                                            required
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        >
                                            <option value="">Select your status</option>
                                            <option value="current_patient">Current Cancer Patient</option>
                                            <option value="survivor">Cancer Survivor</option>
                                            <option value="caregiver">Caregiver/Family Member</option>
                                            <option value="at_risk">At Risk Individual</option>
                                            <option value="healthy_volunteer">Healthy Volunteer</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Cancer Type</label>
                                        <Input
                                            value={applicationForm.cancer_type}
                                            onChange={(e) => setApplicationForm(prev => ({ ...prev, cancer_type: e.target.value }))}
                                            placeholder="e.g., Breast Cancer, Lung Cancer"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Why do you want to participate? *</label>
                                    <Textarea
                                        value={applicationForm.motivation}
                                        onChange={(e) => setApplicationForm(prev => ({ ...prev, motivation: e.target.value }))}
                                        required
                                        placeholder="Please share your motivation for participating in this research study..."
                                        rows={3}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Availability *</label>
                                    <Input
                                        value={applicationForm.availability}
                                        onChange={(e) => setApplicationForm(prev => ({ ...prev, availability: e.target.value }))}
                                        required
                                        placeholder="e.g., Weekdays, Weekends, Flexible schedule"
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="consent"
                                        checked={applicationForm.consent_to_contact}
                                        onChange={(e) => setApplicationForm(prev => ({ ...prev, consent_to_contact: e.target.checked }))}
                                        className="rounded"
                                    />
                                    <label htmlFor="consent" className="text-sm">
                                        I consent to be contacted by the research team about this study
                                    </label>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <Button type="submit" className="flex-1">
                                        Submit Application
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setShowApplicationForm(false)}
                                        className="flex-1"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Interest Registration Form Modal */}
            {showInterestForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                        <CardHeader>
                            <CardTitle>Register Your Research Interest</CardTitle>
                            <CardDescription>
                                Let us know about your interest in participating in future research studies.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleInterestSubmit} className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Full Name *</label>
                                        <Input
                                            value={interestForm.name}
                                            onChange={(e) => setInterestForm(prev => ({ ...prev, name: e.target.value }))}
                                            required
                                            placeholder="Your full name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Email *</label>
                                        <Input
                                            type="email"
                                            value={interestForm.email}
                                            onChange={(e) => setInterestForm(prev => ({ ...prev, email: e.target.value }))}
                                            required
                                            placeholder="your.email@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Phone</label>
                                        <Input
                                            value={interestForm.phone}
                                            onChange={(e) => setInterestForm(prev => ({ ...prev, phone: e.target.value }))}
                                            placeholder="+233 XX XXX XXXX"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Location *</label>
                                        <Input
                                            value={interestForm.location}
                                            onChange={(e) => setInterestForm(prev => ({ ...prev, location: e.target.value }))}
                                            required
                                            placeholder="City, Region"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Research Areas of Interest *</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {[
                                            { value: 'treatment_research', label: 'Treatment Research' },
                                            { value: 'prevention_research', label: 'Prevention Research' },
                                            { value: 'quality_of_life', label: 'Quality of Life Studies' },
                                            { value: 'survivorship', label: 'Survivorship Research' },
                                            { value: 'caregiver_support', label: 'Caregiver Support Research' },
                                            { value: 'health_disparities', label: 'Health Disparities Research' },
                                            { value: 'behavioral_research', label: 'Behavioral Research' },
                                            { value: 'epidemiological', label: 'Epidemiological Studies' }
                                        ].map((area) => (
                                            <label key={area.value} className="flex items-center gap-2 text-sm">
                                                <input
                                                    type="checkbox"
                                                    checked={interestForm.interest_areas.includes(area.value)}
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            setInterestForm(prev => ({
                                                                ...prev,
                                                                interest_areas: [...prev.interest_areas, area.value]
                                                            }));
                                                        } else {
                                                            setInterestForm(prev => ({
                                                                ...prev,
                                                                interest_areas: prev.interest_areas.filter(a => a !== area.value)
                                                            }));
                                                        }
                                                    }}
                                                    className="rounded"
                                                />
                                                {area.label}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Cancer Experience *</label>
                                    <select
                                        value={interestForm.cancer_experience}
                                        onChange={(e) => setInterestForm(prev => ({ ...prev, cancer_experience: e.target.value }))}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Select your experience</option>
                                        <option value="current_patient">Current Cancer Patient</option>
                                        <option value="survivor">Cancer Survivor</option>
                                        <option value="caregiver">Caregiver/Family Member</option>
                                        <option value="at_risk">At Risk Individual</option>
                                        <option value="healthy_volunteer">Healthy Volunteer</option>
                                    </select>
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="newsletter"
                                        checked={interestForm.newsletter_subscription}
                                        onChange={(e) => setInterestForm(prev => ({ ...prev, newsletter_subscription: e.target.checked }))}
                                        className="rounded"
                                    />
                                    <label htmlFor="newsletter" className="text-sm">
                                        Subscribe to research newsletter and updates
                                    </label>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <Button type="submit" className="flex-1">
                                        Register Interest
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setShowInterestForm(false)}
                                        className="flex-1"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default ParticipateResearch;
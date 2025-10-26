import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Heart, MapPin, Clock, Mail, Phone } from 'lucide-react';

interface Volunteer {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  skills: string[];
  availability: string;
  experience: string;
  motivation: string;
  created_at: string;
}

const Grassroots: React.FC = () => {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    skills: '',
    availability: '',
    experience: '',
    motivation: ''
  });

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const fetchVolunteers = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/volunteers/');
      if (response.ok) {
        const data = await response.json();
        setVolunteers(data);
      }
    } catch (error) {
      console.error('Error fetching volunteers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://127.0.0.1:8000/api/volunteers/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          skills: formData.skills.split(',').map(skill => skill.trim())
        }),
      });

      if (response.ok) {
        setFormData({
          name: '',
          email: '',
          phone: '',
          location: '',
          skills: '',
          availability: '',
          experience: '',
          motivation: ''
        });
        setShowForm(false);
        fetchVolunteers();
        alert('Thank you for joining our grassroots network!');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your application. Please try again.');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Users className="mx-auto h-16 w-16 mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Join Our Grassroots Network
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Be part of a community-driven movement to support cancer patients and families across Ghana. 
              Your skills, passion, and time can make a real difference.
            </p>
            <Button 
              onClick={() => setShowForm(true)}
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
            >
              Become a Volunteer
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Why Join Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Why Join Our Network?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Heart className="h-12 w-12 text-red-500 mb-4" />
                <CardTitle>Make a Direct Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Your efforts directly support cancer patients and families in your community, providing hope and practical assistance when it's needed most.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <Users className="h-12 w-12 text-blue-500 mb-4" />
                <CardTitle>Build Community</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Connect with like-minded individuals who share your passion for helping others and creating positive change in Ghana's healthcare landscape.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <MapPin className="h-12 w-12 text-green-500 mb-4" />
                <CardTitle>Local Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Work within your own community and region, understanding the unique challenges and opportunities that exist in your area.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Current Volunteers */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Amazing Volunteers</h2>
          {loading ? (
            <div className="text-center">Loading volunteers...</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {volunteers.slice(0, 6).map((volunteer) => (
                <Card key={volunteer.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      {volunteer.name}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {volunteer.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium mb-2">Skills:</p>
                        <div className="flex flex-wrap gap-1">
                          {volunteer.skills.slice(0, 3).map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {volunteer.skills.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{volunteer.skills.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="h-4 w-4" />
                        {volunteer.availability}
                      </div>
                      
                      <p className="text-sm text-gray-700 line-clamp-2">
                        "{volunteer.motivation}"
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          {volunteers.length > 6 && (
            <div className="text-center mt-8">
              <p className="text-lg text-gray-600">
                And {volunteers.length - 6} more amazing volunteers making a difference!
              </p>
            </div>
          )}
        </div>

        {/* Volunteer Application Form */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Join Our Grassroots Network</CardTitle>
                <CardDescription>
                  Fill out this form to become a volunteer and help support cancer patients in Ghana.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Email *</label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number</label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+233 XX XXX XXXX"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Location *</label>
                      <Input
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        required
                        placeholder="City, Region"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Skills & Expertise</label>
                    <Input
                      name="skills"
                      value={formData.skills}
                      onChange={handleInputChange}
                      placeholder="e.g., Healthcare, Counseling, Event Planning, Social Media (separate with commas)"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Availability *</label>
                    <Input
                      name="availability"
                      value={formData.availability}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g., Weekends, Evenings, 5-10 hours per week"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Previous Experience</label>
                    <Textarea
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      placeholder="Tell us about any relevant volunteer or professional experience..."
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Why do you want to volunteer? *</label>
                    <Textarea
                      name="motivation"
                      value={formData.motivation}
                      onChange={handleInputChange}
                      required
                      placeholder="Share your motivation for joining our grassroots network..."
                      rows={3}
                    />
                  </div>
                  
                  <div className="flex gap-4 pt-4">
                    <Button type="submit" className="flex-1">
                      Submit Application
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowForm(false)}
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

        {/* Call to Action */}
        <div className="text-center bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join our growing network of volunteers who are committed to supporting cancer patients and families across Ghana. 
            Every contribution, no matter how small, creates ripples of hope and healing.
          </p>
          <Button 
            onClick={() => setShowForm(true)}
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700"
          >
            Get Started Today
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Grassroots;
import { useState, useEffect } from "react";
import { Users, BookOpen, Bot, ArrowRight, AlertTriangle, MessageCircle, Heart, Eye, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";
import AIChat from "@/components/AIChat";
import type { ForumCategory, ForumPost, User } from "@shared/schema";

const Landing = () => {
  const { user: currentUser, isAuthenticated } = useAuth();

  // Query for user's followed forum posts
  const { data: followedPosts, isLoading: followedPostsLoading } = useQuery<ForumPost[]>({
    queryKey: ["/api/forum/posts/", "following", currentUser?.id],
    queryFn: async () => {
      const response = await fetch("/api/forum/posts/?following=true", {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch followed posts");
      const data = await response.json();
      return data.results || data;
    },
    enabled: isAuthenticated,
  });

  // Query for user's followed forums
  const { data: followedForums, isLoading: followedForumsLoading } = useQuery<ForumCategory[]>({
    queryKey: ["/api/forum/follows/", currentUser?.id],
    queryFn: async () => {
      // For now return empty array since follows endpoint may not be implemented
      return [];
    },
    enabled: isAuthenticated,
  });

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-slate-100 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="lg:col-span-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
                Your <span className="text-primary-500">Lifeline</span> in the Journey Against Cancer
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Join a supportive community of cancer patients, survivors, and caregivers in Ghana. Access reliable information, connect with others, and get AI-powered assistance on your journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/support"
                  className="px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200 flex items-center justify-center"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Get Help Now
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 mt-12 lg:mt-0">
              <img
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Supportive community gathering"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Personalization Section */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Let Us Personalize Your Visit. I am:
            </h2>
            <p className="text-lg text-slate-600">
              If you've already saved your personalized content, <Link to="/auth" className="text-primary-600 hover:text-primary-700 underline">sign in</Link>.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Diagnosed with Cancer */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                  <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">Diagnosed with cancer</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Find support, resources, and community connections tailored for cancer patients and survivors in Ghana.
                </p>
                <Link
                  to="/support?type=patient"
                  className="inline-flex items-center px-6 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors duration-200"
                >
                  Get Patient Support
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Caring for a Loved One */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                  <div className="w-16 h-16 bg-secondary-500 rounded-xl flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">Caring for a loved one</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Access caregiver resources, support groups, and guidance for supporting someone through their cancer journey.
                </p>
                <Link
                  to="/support?type=caregiver"
                  className="inline-flex items-center px-6 py-3 bg-secondary-500 text-white rounded-lg font-semibold hover:bg-secondary-600 transition-colors duration-200"
                >
                  Get Caregiver Support
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Seeking a Partnership */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-accent-100 to-accent-200 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                  <div className="w-16 h-16 bg-accent-500 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">Seeking a partnership</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Explore collaboration opportunities with healthcare providers, organizations, and community partners.
                </p>
                <Link
                  to="/become-partner"
                  className="inline-flex items-center px-6 py-3 bg-accent-500 text-white rounded-lg font-semibold hover:bg-accent-600 transition-colors duration-200"
                >
                  Explore Partnerships
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>

          {/* Additional Quick Links */}
          <div className="mt-12 text-center">
            <p className="text-slate-600 mb-6">Or explore our platform:</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/online-community"
                className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-200"
              >
                Browse Community Forums
              </Link>
              <Link
                to="/information"
                className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-200"
              >
                Cancer Information Hub
              </Link>
              <Link
                to="/ai-assistant"
                className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-200"
              >
                Ask AI Assistant
              </Link>
              <Link
                to="/local-support"
                className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-200"
              >
                Find Local Support
              </Link>
            </div>
          </div>
        </div>
      </section>



      {/* Voice of Our Community */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Voice of Our Community</h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Hear stories, inspiration, and updates from others who are navigating cancer in their own lives or are 
              working to make a positive difference for people who have been impacted by a cancer diagnosis.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Story 1 - Healthcare Professional */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300"
                  alt="Healthcare professional in Ghana"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-primary-600 font-semibold mb-2 uppercase tracking-wide">READ</div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  This Oncologist Is Breaking Down Barriers to Care
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Learn what inspired Dr. Akosua Mensah's career path in Accra, and why she wants to ensure equitable 
                  access to cancer care for all Ghanaians.
                </p>
                <Link
                  to="/share-story"
                  className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-200"
                >
                  Read Story <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Story 2 - Caregiver Support */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src="https://images.unsplash.com/photo-1609220136736-443140cffec6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300"
                  alt="Family support in Ghana"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-secondary-600 font-semibold mb-2 uppercase tracking-wide">READ</div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  Men Open Up About Cancer Support: Part 2
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Kwame talks about his experience navigating cancer care in Kumasi and the value of honoring your 
                  personal experience as a caregiver.
                </p>
                <Link
                  to="/share-story"
                  className="inline-flex items-center text-secondary-600 font-semibold hover:text-secondary-700 transition-colors duration-200"
                >
                  Read Story <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Story 3 - Mental Health & Wellness */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300"
                  alt="Mental health support in Ghana"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-accent-600 font-semibold mb-2 uppercase tracking-wide">READ</div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  Men Open Up About Cancer Support & Mental Wellness
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Follow our 3-part blog series to hear men's insights on cancer support and what has helped 
                  them personally navigate mental health challenges.
                </p>
                <Link
                  to="/share-story"
                  className="inline-flex items-center text-accent-600 font-semibold hover:text-accent-700 transition-colors duration-200"
                >
                  Read Story <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 lg:p-12">
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Share Your Story
              </h3>
              <p className="text-primary-100 text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
                Your experience matters. Help inspire and support others in the Ghana cancer community by sharing your journey, 
                insights, or words of encouragement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/share-story"
                  className="px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-primary-50 transition-colors duration-200 flex items-center justify-center"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Share Your Story
                </Link>
                <Link
                  to="/online-community"
                  className="px-8 py-4 bg-primary-600 text-white border-2 border-white rounded-xl font-semibold hover:bg-primary-700 transition-colors duration-200 flex items-center justify-center"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Join Our Community
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Equity in Action */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-100 to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
              Explore Health Equity in Action
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Find resources focused on advancing health equity in cancer care, and learn 
              about our work to reduce cancer disparities across Ghana.
            </p>
            <Link
              to="/health-equity"
              className="inline-flex items-center px-8 py-4 bg-slate-700 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors duration-200"
            >
              Learn More
            </Link>
          </div>

          {/* Illustrated Content Area with Background Image */}
          <div className="relative">
            {/* Background illustration area */}
            <div 
              className="bg-white rounded-3xl p-8 lg:p-16 shadow-xl relative overflow-hidden"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/95 to-white/85 rounded-3xl"></div>
              
              {/* Decorative elements to match illustration style */}
              <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-primary-50/30 to-transparent rounded-b-3xl"></div>
              
              {/* Content with relative positioning */}
              <div className="relative z-10">
                {/* Content Descriptions */}
                <div className="grid lg:grid-cols-3 gap-12 items-center mb-16">
                
                {/* Healthcare Access */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-slate-800 mb-3">Accessible Care</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Breaking down barriers to cancer care across urban and rural Ghana, ensuring everyone has access to quality treatment and support.
                  </p>
                </div>

                {/* Community Outreach */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-slate-800 mb-3">Community Outreach</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Bringing cancer education and screening programs directly to communities, with culturally sensitive approaches that respect local traditions.
                  </p>
                </div>

                {/* Digital Innovation */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-slate-800 mb-3">Digital Innovation</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Leveraging technology to connect patients with resources, support, and each other, regardless of geographic location or economic status.
                  </p>
                </div>
                </div>

                {/* Statistics Row */}
                <div className="pt-12 border-t border-slate-200">
                <div className="grid md:grid-cols-4 gap-8 text-center">
                  <div>
                    <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">15,000+</div>
                    <div className="text-slate-600 font-medium">Patients Supported</div>
                  </div>
                  <div>
                    <div className="text-3xl lg:text-4xl font-bold text-secondary-600 mb-2">200+</div>
                    <div className="text-slate-600 font-medium">Healthcare Partners</div>
                  </div>
                  <div>
                    <div className="text-3xl lg:text-4xl font-bold text-accent-600 mb-2">10</div>
                    <div className="text-slate-600 font-medium">Regions Covered</div>
                  </div>
                  <div>
                    <div className="text-3xl lg:text-4xl font-bold text-slate-700 mb-2">24/7</div>
                    <div className="text-slate-600 font-medium">Support Available</div>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>


        </div>
      </section>

      {/* Moving Cancer Support Forward */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Moving Cancer Support Forward
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Research Card */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
              {/* Header with background */}
              <div className="bg-gradient-to-br from-slate-600 to-slate-700 text-white p-8">
                <h3 className="text-2xl font-bold mb-4">Research</h3>
                <p className="text-slate-200 leading-relaxed mb-6">
                  Ghana Cancer Lifeline conducts novel psychosocial, behavioral, and survivorship research to advance scientific knowledge, inform policy initiatives, and support development of supportive care programming and education.
                </p>
                <Link
                  to="/research/publications"
                  className="inline-flex items-center text-white font-semibold hover:text-slate-200 transition-colors duration-200"
                >
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
              
              {/* Image */}
              <div className="h-64 bg-gradient-to-br from-slate-100 to-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                  alt="Healthcare research in Ghana"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Policy & Advocacy Card */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
              {/* Header with background */}
              <div className="bg-gradient-to-br from-slate-600 to-slate-700 text-white p-8">
                <h3 className="text-2xl font-bold mb-4">Policy & Advocacy</h3>
                <p className="text-slate-200 leading-relaxed mb-6">
                  Ghana Cancer Lifeline works to ensure that the voices of cancer patients and their loved ones play a central role in federal and state legislative, regulatory, and executive policy making.
                </p>
                <Link
                  to="/policy/priorities"
                  className="inline-flex items-center text-white font-semibold hover:text-slate-200 transition-colors duration-200"
                >
                  Get Involved <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
              
              {/* Image */}
              <div className="h-64 bg-gradient-to-br from-slate-100 to-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                  alt="Healthcare advocacy and policy in Ghana"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Find Your Community With Us */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
              Find Your Community With Us
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              We believe that Community is Stronger than Cancer. We are a relentless ally for anyone who 
              strives to manage the realities of this disruptive disease. So no one faces cancer alone.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cancer Support Helpline */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center mr-3">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Cancer Support Helpline</h3>
                <ArrowRight className="w-5 h-5 text-primary-500 ml-auto" />
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">
                Do you need someone to talk with about your cancer experience? We are here to help you by offering free, 
                personalized navigation by phone and online.
              </p>
              
              {/* Illustration placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl mb-4 flex items-center justify-center">
                <div className="text-primary-600 text-center">
                  <Heart className="w-16 h-16 mx-auto mb-2" />
                  <div className="text-sm font-medium">Support & Care</div>
                </div>
              </div>
              
              <Link
                to="/support"
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-200"
              >
                Get Support Now <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* MyLifeLine Online Community */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-secondary-500 rounded-lg flex items-center justify-center mr-3">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Hope Connect Ghana</h3>
                <ArrowRight className="w-5 h-5 text-secondary-500 ml-auto" />
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">
                Anyone impacted by cancer easily connects with family, friends, and others like them to 
                reduce stress, anxiety and isolation.
              </p>
              
              {/* Illustration placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-2xl mb-4 flex items-center justify-center">
                <div className="text-secondary-600 text-center">
                  <Users className="w-16 h-16 mx-auto mb-2" />
                  <div className="text-sm font-medium">Community Connection</div>
                </div>
              </div>
              
              <Link
                to="/online-community"
                className="inline-flex items-center text-secondary-600 font-semibold hover:text-secondary-700 transition-colors duration-200"
              >
                Join Community <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Virtual Programming */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center mr-3">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Virtual Programming</h3>
                <ArrowRight className="w-5 h-5 text-accent-500 ml-auto" />
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">
                We have created and curated resources to connect you to education, support, and action 
                opportunities to enhance your health and well-being from the comfort of your computer.
              </p>
              
              {/* Illustration placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-accent-100 to-accent-200 rounded-2xl mb-4 flex items-center justify-center">
                <div className="text-accent-600 text-center">
                  <BookOpen className="w-16 h-16 mx-auto mb-2" />
                  <div className="text-sm font-medium">Virtual Learning</div>
                </div>
              </div>
              
              <Link
                to="/virtual-programs"
                className="inline-flex items-center text-accent-600 font-semibold hover:text-accent-700 transition-colors duration-200"
              >
                Explore Programs <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>


        </div>
      </section>

      {/* Our Network Is Always Growing */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
              Our Network Is Always Growing With Over<br />
              200 Locations Worldwide
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Whether you're a patient, loved one, or caregiver, we offer a variety of professionally-led programs designed 
              to assist you — in person and online — at any Cancer Support Community or Gilda's Club location.
            </p>
            <Link
              to="/local-support"
              className="inline-flex items-center px-8 py-4 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors duration-200 text-lg"
            >
              Find Your Closest Support Center <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>

          {/* Illustration Area */}
          <div className="relative max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-slate-50 to-primary-50 rounded-3xl p-8 lg:p-16 relative overflow-hidden">
              
              {/* Background Elements */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-20 h-20 bg-primary-500 rounded-full"></div>
                <div className="absolute top-20 right-20 w-16 h-16 bg-secondary-500 rounded-full"></div>
                <div className="absolute bottom-20 left-20 w-12 h-12 bg-accent-500 rounded-full"></div>
              </div>

              <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                
                {/* Left Side - Buildings/Locations Illustration */}
                <div className="text-center">
                  <div className="relative">
                    {/* Buildings representation */}
                    <div className="flex justify-center items-end space-x-4 mb-8">
                      <div className="w-16 h-24 bg-gradient-to-t from-slate-300 to-slate-200 rounded-t-lg relative">
                        <div className="absolute top-2 left-2 right-2 h-3 bg-white rounded opacity-80"></div>
                        <div className="absolute top-6 left-2 right-2 h-3 bg-white rounded opacity-80"></div>
                        <div className="absolute top-10 left-2 right-2 h-3 bg-white rounded opacity-80"></div>
                      </div>
                      <div className="w-20 h-32 bg-gradient-to-t from-primary-400 to-primary-300 rounded-t-lg relative">
                        <div className="absolute top-3 left-3 right-3 h-4 bg-white rounded opacity-90"></div>
                        <div className="absolute top-8 left-3 right-3 h-4 bg-white rounded opacity-90"></div>
                        <div className="absolute top-13 left-3 right-3 h-4 bg-white rounded opacity-90"></div>
                        {/* Red door */}
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-8 bg-red-500 rounded-t"></div>
                      </div>
                      <div className="w-16 h-28 bg-gradient-to-t from-slate-300 to-slate-200 rounded-t-lg relative">
                        <div className="absolute top-2 left-2 right-2 h-3 bg-white rounded opacity-80"></div>
                        <div className="absolute top-6 left-2 right-2 h-3 bg-white rounded opacity-80"></div>
                        <div className="absolute top-10 left-2 right-2 h-3 bg-white rounded opacity-80"></div>
                      </div>
                    </div>
                    
                    {/* Trees */}
                    <div className="absolute -left-4 bottom-0">
                      <div className="w-3 h-8 bg-amber-700 rounded-b"></div>
                      <div className="w-8 h-8 bg-green-500 rounded-full -mt-4 -ml-2.5"></div>
                    </div>
                    <div className="absolute -right-4 bottom-0">
                      <div className="w-3 h-8 bg-amber-700 rounded-b"></div>
                      <div className="w-8 h-8 bg-green-500 rounded-full -mt-4 -ml-2.5"></div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">Physical Locations</h3>
                  <p className="text-slate-600">Support centers across Ghana and worldwide</p>
                </div>

                {/* Right Side - Mobile/Digital Illustration */}
                <div className="text-center">
                  <div className="relative inline-block">
                    {/* Phone mockup */}
                    <div className="w-48 h-80 bg-slate-800 rounded-3xl p-2 relative">
                      <div className="w-full h-full bg-white rounded-2xl relative overflow-hidden">
                        {/* Screen content */}
                        <div className="p-4">
                          <div className="w-full h-8 bg-primary-100 rounded mb-3"></div>
                          <div className="w-3/4 h-4 bg-slate-200 rounded mb-2"></div>
                          <div className="w-full h-4 bg-slate-200 rounded mb-2"></div>
                          <div className="w-2/3 h-4 bg-slate-200 rounded mb-4"></div>
                          
                          {/* Map pin */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                              <div className="w-4 h-4 bg-white rounded-full"></div>
                            </div>
                            <div className="w-1 h-3 bg-red-500 mx-auto"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Person illustration */}
                    <div className="absolute -right-8 bottom-0">
                      <div className="w-12 h-16 relative">
                        {/* Head */}
                        <div className="w-6 h-6 bg-amber-200 rounded-full mx-auto mb-1"></div>
                        {/* Body */}
                        <div className="w-8 h-10 bg-slate-700 rounded-t-full mx-auto"></div>
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-slate-800 mb-2 mt-4">Digital Access</h3>
                  <p className="text-slate-600">Find support centers near you with our locator</p>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">200+</div>
                  <div className="text-slate-600 font-medium">Support Centers</div>
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-secondary-600 mb-2">50+</div>
                  <div className="text-slate-600 font-medium">Countries Served</div>
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-accent-600 mb-2">24/7</div>
                  <div className="text-slate-600 font-medium">Online Support</div>
                </div>
              </div>
            </div>
          </div>


        </div>
      </section>

      {/* Enhancing Cancer Care & Becoming a Partner */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Enhancing Cancer Care */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="order-2 lg:order-1 relative">
              {/* Shadow/Box behind image */}
              <div className="absolute -inset-4 bg-white rounded-3xl shadow-2xl transform rotate-1"></div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=500"
                  alt="Two women supporting each other outdoors in Ghana"
                  className="rounded-2xl w-full aspect-square object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
                Enhancing Cancer Care
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                Whether you are a healthcare provider, an employer, or a group of community leaders, we are confident we can help you provide 
                our evidence-based programs and services in your community.
              </p>
              <Link
                to="/health-equity"
                className="inline-flex items-center px-8 py-4 bg-slate-700 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors duration-200"
              >
                Find Out More
              </Link>
            </div>
          </div>

          {/* Becoming a Partner */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
                Becoming a Partner
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                Our partnerships help us connect communities to important cancer programs and services, including distress screening, 
                survivorship and healthy lifestyle education, and resources that meet the health-related social needs of patients, survivors, and caregivers.
              </p>
              <Link
                to="/become-partner"
                className="inline-flex items-center px-8 py-4 bg-slate-700 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors duration-200"
              >
                Partner With Us
              </Link>
            </div>
            <div className="relative">
              {/* Shadow/Box behind image */}
              <div className="absolute -inset-4 bg-white rounded-3xl shadow-2xl transform -rotate-1"></div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=500"
                  alt="Healthcare professionals collaborating in Ghana"
                  className="rounded-2xl w-full aspect-square object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners & Funders */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Partners & Funders
            </h2>
          </div>

          {/* Scrolling Partners Logos */}
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll space-x-12 items-center">
              {/* First set of logos */}
              <div className="flex space-x-12 items-center min-w-max">
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">ARTIS</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">Pharmacyclics</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">REGENERON</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">sanofi</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">Seagen</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">TAKEDA</span>
                </div>
              </div>
              
              {/* Duplicate set for seamless loop */}
              <div className="flex space-x-12 items-center min-w-max">
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">ARTIS</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">Pharmacyclics</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">REGENERON</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">sanofi</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">Seagen</span>
                </div>
                <div className="h-16 w-32 bg-slate-100 rounded-lg flex items-center justify-center">
                  <span className="text-slate-600 font-semibold text-sm">TAKEDA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-12 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                Subscribe for meaningful content in your inbox.
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter email address"
                className="px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 w-full md:w-64"
              />
              <input
                type="text"
                placeholder="Enter zipcode"
                className="px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 w-full md:w-32"
              />
              <button className="px-8 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Landing;
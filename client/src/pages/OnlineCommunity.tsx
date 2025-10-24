import { Users, MessageCircle, Heart, Shield, Clock, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const OnlineCommunity = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
              Join Our <span className="text-primary-500">Online Community</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              Connect with fellow cancer patients, survivors, and caregivers in Ghana. Share your journey, find support, and discover hope in our safe, moderated community forums.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/forums"
                className="px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200 flex items-center justify-center"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Browse Forums
              </Link>
              <Link
                to="/profile"
                className="px-8 py-4 bg-white text-primary-600 border-2 border-primary-500 rounded-xl font-semibold hover:bg-primary-50 transition-colors duration-200 flex items-center justify-center"
              >
                <Users className="w-5 h-5 mr-2" />
                Create Profile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Features */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Why Join Our Community?</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our online community provides a safe, supportive space where you can connect with others who understand your journey.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Safe & Moderated */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Safe & Moderated</h3>
              <p className="text-slate-600 leading-relaxed">
                Our community is carefully moderated by trained volunteers and healthcare professionals to ensure a safe, respectful environment for all members.
              </p>
            </div>

            {/* 24/7 Support */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">24/7 Support</h3>
              <p className="text-slate-600 leading-relaxed">
                Connect with community members around the clock. Whether you need support at 3 AM or want to share good news, someone is always here to listen.
              </p>
            </div>

            {/* Ghana-Focused */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Ghana-Focused</h3>
              <p className="text-slate-600 leading-relaxed">
                Connect with people who understand the unique challenges of cancer care in Ghana, from navigating the healthcare system to cultural considerations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Forum Categories */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Community Forums</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Find the right space for your needs. Each forum is designed to provide targeted support and information.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* General Cancer Support */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                  <Heart className="w-5 h-5 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">General Cancer Support</h3>
              </div>
              <p className="text-slate-600 mb-4">
                A welcoming space for all cancer patients, survivors, and caregivers to share experiences and support each other.
              </p>
              <Link
                to="/forums"
                className="text-primary-600 font-medium hover:text-primary-700 transition-colors duration-200"
              >
                Join Discussion →
              </Link>
            </div>

            {/* Breast Cancer Forum */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center mr-3">
                  <Heart className="w-5 h-5 text-pink-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Breast Cancer Forum</h3>
              </div>
              <p className="text-slate-600 mb-4">
                Dedicated support for breast cancer patients and survivors, covering treatment options, recovery, and life after cancer.
              </p>
              <Link
                to="/forums"
                className="text-primary-600 font-medium hover:text-primary-700 transition-colors duration-200"
              >
                Join Discussion →
              </Link>
            </div>

            {/* Caregivers' Corner */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Caregivers' Corner</h3>
              </div>
              <p className="text-slate-600 mb-4">
                Support and resources for family members, friends, and professional caregivers supporting cancer patients.
              </p>
              <Link
                to="/forums"
                className="text-primary-600 font-medium hover:text-primary-700 transition-colors duration-200"
              >
                Join Discussion →
              </Link>
            </div>

            {/* Survivor Stories */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                  <MessageCircle className="w-5 h-5 text-yellow-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Survivor Stories</h3>
              </div>
              <p className="text-slate-600 mb-4">
                Inspiring stories of hope, resilience, and triumph from cancer survivors across Ghana.
              </p>
              <Link
                to="/forums"
                className="text-primary-600 font-medium hover:text-primary-700 transition-colors duration-200"
              >
                Join Discussion →
              </Link>
            </div>

            {/* Mental Health Support */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                  <Heart className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Mental Health Support</h3>
              </div>
              <p className="text-slate-600 mb-4">
                Addressing the emotional and psychological aspects of cancer, with professional guidance and peer support.
              </p>
              <Link
                to="/forums"
                className="text-primary-600 font-medium hover:text-primary-700 transition-colors duration-200"
              >
                Join Discussion →
              </Link>
            </div>

            {/* Ghana-Specific Support */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                  <Globe className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Ghana-Specific Support</h3>
              </div>
              <p className="text-slate-600 mb-4">
                Navigate Ghana's healthcare system, find local resources, and connect with others in your region.
              </p>
              <Link
                to="/forums"
                className="text-primary-600 font-medium hover:text-primary-700 transition-colors duration-200"
              >
                Join Discussion →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Community Guidelines</h2>
            <p className="text-xl text-slate-600">
              To maintain a safe and supportive environment, we ask all members to follow these guidelines:
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4 text-green-600">✓ Please Do:</h3>
                <ul className="space-y-3 text-slate-600">
                  <li>• Be respectful and kind to all members</li>
                  <li>• Share your experiences and support others</li>
                  <li>• Respect privacy and confidentiality</li>
                  <li>• Use appropriate language and tone</li>
                  <li>• Report inappropriate content to moderators</li>
                  <li>• Verify medical information with professionals</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4 text-red-600">✗ Please Don't:</h3>
                <ul className="space-y-3 text-slate-600">
                  <li>• Share personal medical advice as fact</li>
                  <li>• Post spam or promotional content</li>
                  <li>• Use offensive or discriminatory language</li>
                  <li>• Share personal contact information publicly</li>
                  <li>• Discuss illegal activities or substances</li>
                  <li>• Violate others' privacy or confidentiality</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-500 to-secondary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-primary-100 mb-8 leading-relaxed">
            Take the first step towards connecting with others who understand your journey. Join thousands of members who have found support, hope, and friendship in our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/forums"
              className="px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-primary-50 transition-colors duration-200 flex items-center justify-center"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Browsing Forums
            </Link>
            <Link
              to="/profile"
              className="px-8 py-4 bg-primary-600 text-white border-2 border-white rounded-xl font-semibold hover:bg-primary-700 transition-colors duration-200 flex items-center justify-center"
            >
              <Users className="w-5 h-5 mr-2" />
              Create Your Profile
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OnlineCommunity;
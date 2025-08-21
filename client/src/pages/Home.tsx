import { Users, BookOpen, Bot, ArrowRight, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import AIChat from "@/components/AIChat";

const Home = () => {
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
                  to="/forums"
                  className="px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors duration-200 flex items-center justify-center"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Join Community
                </Link>
                <Link
                  to="/information"
                  className="px-8 py-4 bg-white text-primary-600 border-2 border-primary-500 rounded-xl font-semibold hover:bg-primary-50 transition-colors duration-200 flex items-center justify-center"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  Learn More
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

      {/* Key Value Propositions */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">How We Support You</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our platform combines community support, reliable information, and AI assistance to help you navigate your cancer journey with confidence.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Community Support */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Community Support</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Connect with fellow patients, survivors, and caregivers in specialized forums. Share experiences, ask questions, and find emotional support from those who understand your journey.
              </p>
              <Link
                to="/forums"
                className="text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-200 flex items-center"
              >
                Explore Forums <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Reliable Information */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-secondary-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Reliable Information</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Access comprehensive, medically-reviewed information about cancer types, treatments, and coping strategies. Find local Ghanaian healthcare resources and support services.
              </p>
              <Link
                to="/information"
                className="text-secondary-600 font-semibold hover:text-secondary-700 transition-colors duration-200 flex items-center"
              >
                Browse Resources <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* AI Assistant */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mb-6">
                <Bot className="w-6 h-6 text-accent-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">AI Assistant</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Get instant answers to your cancer-related questions from our AI assistant. Receive personalized information and guidance available 24/7 to support your journey.
              </p>
              <Link
                to="/ai-assistant"
                className="text-accent-600 font-semibold hover:text-accent-700 transition-colors duration-200 flex items-center"
              >
                Try AI Assistant <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-accent-50 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Ask Our AI Assistant</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Get instant, reliable answers about cancer care, treatments, and support resources. Available 24/7 to help guide your journey.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <AIChat className="shadow-2xl" />
          </div>
          
          <div className="text-center mt-8">
            <p className="text-sm text-slate-500">
              ✨ Powered by advanced AI • Always available • Medically informed
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-amber-50 border-l-4 border-amber-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-amber-800 mb-2">Important Disclaimer</h3>
              <p className="text-amber-700 leading-relaxed">
                Ghana Cancer Lifeline is designed for support and information purposes only. This platform does not replace professional medical advice, diagnosis, treatment, or actual human interaction with healthcare professionals. Always consult with qualified medical practitioners for your health decisions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

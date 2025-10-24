import { Heart, CreditCard, Users, Shield, Target } from "lucide-react";

const Donate = () => {
  const donationAmounts = [25, 50, 100, 250, 500, 1000];
  const impactItems = [
    {
      amount: 25,
      impact: "Provides educational materials for 5 patients",
      icon: "📚"
    },
    {
      amount: 50,
      impact: "Funds one counseling session for a patient",
      icon: "💬"
    },
    {
      amount: 100,
      impact: "Supports transportation for 10 treatment visits",
      icon: "🚗"
    },
    {
      amount: 250,
      impact: "Provides nutritional support for a family for one month",
      icon: "🍎"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent-50 to-primary-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
              Make a <span className="text-accent-500">Difference</span> Today
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              Your donation helps provide critical support, resources, and hope to cancer patients and families across Ghana. Every contribution makes a meaningful impact in someone's cancer journey.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Choose Your Donation Amount</h2>
              <p className="text-xl text-slate-600">
                Select an amount or enter a custom donation to support cancer patients in Ghana.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {donationAmounts.map((amount) => (
                <button
                  key={amount}
                  className="p-4 border-2 border-slate-200 rounded-xl text-center hover:border-accent-500 hover:bg-accent-50 transition-colors duration-200 group"
                >
                  <div className="text-2xl font-bold text-slate-800 group-hover:text-accent-600">
                    GH₵{amount}
                  </div>
                </button>
              ))}
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Custom Amount (GH₵)
              </label>
              <input
                type="number"
                placeholder="Enter amount"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200"
              />
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Donation Type</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <button className="p-4 border-2 border-accent-500 bg-accent-50 rounded-xl text-left">
                  <div className="font-semibold text-accent-700">One-time Donation</div>
                  <div className="text-sm text-accent-600">Make a single donation today</div>
                </button>
                <button className="p-4 border-2 border-slate-200 rounded-xl text-left hover:border-accent-500 hover:bg-accent-50 transition-colors duration-200">
                  <div className="font-semibold text-slate-700">Monthly Giving</div>
                  <div className="text-sm text-slate-600">Provide ongoing support</div>
                </button>
              </div>
            </div>

            <button className="w-full bg-accent-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-accent-600 transition-colors duration-200 flex items-center justify-center">
              <CreditCard className="w-5 h-5 mr-2" />
              Donate Securely
            </button>

            <div className="mt-6 text-center">
              <div className="flex items-center justify-center text-sm text-slate-500">
                <Shield className="w-4 h-4 mr-2" />
                Secure donation processing • Tax-deductible receipt provided
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Your Impact</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              See how your donation directly helps cancer patients and families in Ghana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactItems.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-2xl font-bold text-accent-600 mb-2">GH₵{item.amount}</div>
                <p className="text-slate-600">{item.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
                Why Your Support Matters
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Users className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Community Support</h3>
                    <p className="text-slate-600">
                      Your donation helps maintain our online community platform and support groups, connecting patients across Ghana.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Target className="w-6 h-6 text-secondary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Direct Impact</h3>
                    <p className="text-slate-600">
                      100% of donations go directly to patient support services, educational resources, and community programs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Heart className="w-6 h-6 text-accent-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Hope & Healing</h3>
                    <p className="text-slate-600">
                      Your support provides hope to families facing cancer, offering resources and connections when they need them most.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 lg:mt-0">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Community support and care"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Other Ways to Give */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-500 to-secondary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Other Ways to Support Us
          </h2>
          <p className="text-xl text-primary-100 mb-8 leading-relaxed">
            There are many ways to make a difference in the lives of cancer patients and families.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-white">
              <h3 className="text-xl font-semibold mb-3">Volunteer</h3>
              <p className="text-primary-100 mb-4">
                Share your time and skills to support our community programs and events.
              </p>
              <button className="text-white font-semibold hover:text-primary-200 transition-colors">
                Learn More →
              </button>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-white">
              <h3 className="text-xl font-semibold mb-3">Corporate Partnership</h3>
              <p className="text-primary-100 mb-4">
                Partner with us to make a larger impact through corporate sponsorship.
              </p>
              <button className="text-white font-semibold hover:text-primary-200 transition-colors">
                Learn More →
              </button>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-white">
              <h3 className="text-xl font-semibold mb-3">Fundraise</h3>
              <p className="text-primary-100 mb-4">
                Organize your own fundraising event to support cancer patients in Ghana.
              </p>
              <button className="text-white font-semibold hover:text-primary-200 transition-colors">
                Learn More →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;
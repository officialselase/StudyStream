import Navigation from "./Navigation";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      <Navigation />
      <main className="pt-24">
        {children}
      </main>
      <footer className="bg-slate-700 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            
            {/* Who We Are */}
            <div>
              <h3 className="text-white font-semibold mb-6">Who We Are</h3>
              <ul className="space-y-3">
                <li><a href="/about" className="text-slate-300 hover:text-white transition-colors">Learn About Us</a></li>
                <li><a href="/health-equity" className="text-slate-300 hover:text-white transition-colors">Health Equity in Action</a></li>
                <li><a href="/staff" className="text-slate-300 hover:text-white transition-colors">Our Staff</a></li>
                <li><a href="/board" className="text-slate-300 hover:text-white transition-colors">Our Board</a></li>
                <li><a href="/financials" className="text-slate-300 hover:text-white transition-colors">Financials</a></li>
                <li><a href="/news" className="text-slate-300 hover:text-white transition-colors">News & Media</a></li>
                <li><a href="/careers" className="text-slate-300 hover:text-white transition-colors">Careers</a></li>
                <li><a href="/contact" className="text-slate-300 hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Support & Education */}
            <div>
              <h3 className="text-white font-semibold mb-6">Support & Education</h3>
              <ul className="space-y-3">
                <li><a href="/support" className="text-slate-300 hover:text-white transition-colors">Cancer Support Helpline</a></li>
                <li><a href="/local-support" className="text-slate-300 hover:text-white transition-colors">Local Support Centers</a></li>
                <li><a href="/online-community" className="text-slate-300 hover:text-white transition-colors">Hope Connect Ghana</a></li>
                <li><a href="/share-story" className="text-slate-300 hover:text-white transition-colors">Voices of Our Community</a></li>
                <li><a href="/education" className="text-slate-300 hover:text-white transition-colors">Get Educated & Inspired</a></li>
                <li><a href="/coping" className="text-slate-300 hover:text-white transition-colors">Coping with Cancer</a></li>
                <li><a href="/cancer-types" className="text-slate-300 hover:text-white transition-colors">Navigating Cancer</a></li>
                <li><a href="/clinical-trials" className="text-slate-300 hover:text-white transition-colors">Clinical Trials</a></li>
                <li><a href="/learning-portal" className="text-slate-300 hover:text-white transition-colors">Oncology Learning Portal</a></li>
                <li><a href="/materials" className="text-slate-300 hover:text-white transition-colors">Order Education Materials</a></li>
                <li><a href="/virtual-programs" className="text-slate-300 hover:text-white transition-colors">Virtual Programs</a></li>
                <li><a href="/recipes" className="text-slate-300 hover:text-white transition-colors">Recipes</a></li>
                <li><a href="/events" className="text-slate-300 hover:text-white transition-colors">Upcoming Events</a></li>
                <li><a href="/find-oncologist" className="text-slate-300 hover:text-white transition-colors">Find an Oncologist</a></li>
                <li><a href="/resources" className="text-slate-300 hover:text-white transition-colors">Other Resources</a></li>
              </ul>
            </div>

            {/* How to Help */}
            <div>
              <h3 className="text-white font-semibold mb-6">How to Help</h3>
              <ul className="space-y-3">
                <li><a href="/grassroots" className="text-slate-300 hover:text-white transition-colors">Join Grassroots Network</a></li>
                <li><a href="/participate-research" className="text-slate-300 hover:text-white transition-colors">Participate in Research Opportunities</a></li>
                <li><a href="/donate" className="text-slate-300 hover:text-white transition-colors">Make a Donation</a></li>
                <li><a href="/other-giving" className="text-slate-300 hover:text-white transition-colors">Other Ways to Give</a></li>
              </ul>

              <h4 className="text-white font-semibold mt-8 mb-4">Partners</h4>
              <ul className="space-y-3">
                <li><a href="/become-partner" className="text-slate-300 hover:text-white transition-colors">Partnerships</a></li>
                <li><a href="/alliances" className="text-slate-300 hover:text-white transition-colors">Alliances & Coalitions</a></li>
                <li><a href="/collaborate" className="text-slate-300 hover:text-white transition-colors">New Partner Contact Form</a></li>
              </ul>
            </div>

            {/* Contact & Certifications */}
            <div>
              <div className="bg-slate-600 rounded-xl p-6 mb-6">
                <h3 className="text-white font-semibold mb-4">Cancer Support Helpline</h3>
                <p className="text-slate-300 text-sm mb-2">Monday–Thursday: 9 am–9 pm ET</p>
                <p className="text-slate-300 text-sm mb-4">Friday: 11 am–6 pm ET</p>
                <a href="tel:+233-XXX-XXXX" className="text-primary-400 font-semibold">(233) XXX-XXXX</a>
              </div>

              <div className="bg-slate-600 rounded-xl p-6 mb-6">
                <h4 className="text-white font-semibold mb-2">Community is Stronger than Cancer®</h4>
                <button className="bg-primary-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-600 transition-colors">
                  Donate
                </button>
              </div>

              <div className="text-center">
                <p className="text-slate-400 text-sm mb-4">Ghana Cancer Lifeline is a 501(c) charitable organization</p>
                
                {/* Certification badges */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-xs text-slate-600 font-semibold">Charity Navigator</div>
                    <div className="text-xs text-slate-500">4-Star Rating</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-xs text-slate-600 font-semibold">Platinum Transparency</div>
                    <div className="text-xs text-slate-500">2024</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-xs text-slate-600 font-semibold">Health on the Net</div>
                    <div className="text-xs text-slate-500">Winner</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-xs text-slate-600 font-semibold">APEX</div>
                    <div className="text-xs text-slate-500">Award Winner</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-slate-600 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex flex-wrap gap-6 text-sm text-slate-400 mb-4 md:mb-0">
                <span>© 2025 Ghana Cancer Lifeline</span>
                <a href="/sitemap" className="hover:text-white transition-colors">Sitemap</a>
                <a href="/copyright" className="hover:text-white transition-colors">Copyright</a>
                <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</a>
                <a href="/accessibility" className="hover:text-white transition-colors">Accessibility</a>
              </div>
              
              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <span className="sr-only">Facebook</span>
                  <div className="w-6 h-6 bg-slate-400 rounded"></div>
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  <div className="w-6 h-6 bg-slate-400 rounded"></div>
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <span className="sr-only">YouTube</span>
                  <div className="w-6 h-6 bg-slate-400 rounded"></div>
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <span className="sr-only">Instagram</span>
                  <div className="w-6 h-6 bg-slate-400 rounded"></div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

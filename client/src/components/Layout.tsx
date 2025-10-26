import Navigation from "./Navigation";
import { Link } from "react-router-dom";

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
                <li><Link to="/about" className="text-slate-300 hover:text-white transition-colors">Learn About Us</Link></li>
                <li><Link to="/health-equity" className="text-slate-300 hover:text-white transition-colors">Health Equity in Action</Link></li>
                <li><Link to="/staff" className="text-slate-300 hover:text-white transition-colors">Our Staff</Link></li>
                <li><Link to="/board" className="text-slate-300 hover:text-white transition-colors">Our Board</Link></li>
                <li><Link to="/financials" className="text-slate-300 hover:text-white transition-colors">Financials</Link></li>
                <li><Link to="/news" className="text-slate-300 hover:text-white transition-colors">News & Media</Link></li>
                <li><Link to="/careers" className="text-slate-300 hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="/contact" className="text-slate-300 hover:text-white transition-colors">Contact Us</Link></li>
              </ul>

              <h4 className="text-white font-semibold mt-8 mb-4">What We Do</h4>
              <ul className="space-y-3">
                <li><Link to="/research" className="text-slate-300 hover:text-white transition-colors">Research</Link></li>
                <li><Link to="/research-leadership-board" className="text-slate-300 hover:text-white transition-colors">Research Leadership Board</Link></li>
                <li><Link to="/policy-priorities" className="text-slate-300 hover:text-white transition-colors">Policy Priorities</Link></li>
                <li><Link to="/advocacy-action-center" className="text-slate-300 hover:text-white transition-colors">Advocacy Action Center</Link></li>
              </ul>
            </div>

            {/* Support & Education */}
            <div>
              <h3 className="text-white font-semibold mb-6">Support & Education</h3>
              <ul className="space-y-3">
                <li><Link to="/support" className="text-slate-300 hover:text-white transition-colors">Cancer Support Helpline</Link></li>
                <li><Link to="/local-support" className="text-slate-300 hover:text-white transition-colors">Local Support Centers</Link></li>
                <li><Link to="/online-community" className="text-slate-300 hover:text-white transition-colors">Hope Connect Ghana</Link></li>
                <li><Link to="/share-story" className="text-slate-300 hover:text-white transition-colors">Voices of Our Community</Link></li>
                <li><Link to="/education" className="text-slate-300 hover:text-white transition-colors">Get Educated & Inspired</Link></li>
                <li><Link to="/coping" className="text-slate-300 hover:text-white transition-colors">Coping with Cancer</Link></li>
                <li><Link to="/cancer-types" className="text-slate-300 hover:text-white transition-colors">Navigating Cancer</Link></li>
                <li><Link to="/clinical-trials" className="text-slate-300 hover:text-white transition-colors">Clinical Trials</Link></li>
                <li><Link to="/learning-portal" className="text-slate-300 hover:text-white transition-colors">Oncology Learning Portal</Link></li>
                <li><Link to="/materials" className="text-slate-300 hover:text-white transition-colors">Order Education Materials</Link></li>
                <li><Link to="/virtual-programs" className="text-slate-300 hover:text-white transition-colors">Virtual Programs</Link></li>
                <li><Link to="/recipes" className="text-slate-300 hover:text-white transition-colors">Recipes</Link></li>
                <li><Link to="/events" className="text-slate-300 hover:text-white transition-colors">Upcoming Events</Link></li>
                <li><Link to="/find-oncologist" className="text-slate-300 hover:text-white transition-colors">Find an Oncologist</Link></li>
                <li><Link to="/resources" className="text-slate-300 hover:text-white transition-colors">Other Resources</Link></li>
              </ul>
            </div>

            {/* How to Help */}
            <div>
              <h3 className="text-white font-semibold mb-6">How to Help</h3>
              <ul className="space-y-3">
                <li><Link to="/grassroots" className="text-slate-300 hover:text-white transition-colors">Join Grassroots Network</Link></li>
                <li><Link to="/participate-research" className="text-slate-300 hover:text-white transition-colors">Participate in Research Opportunities</Link></li>
                <li><Link to="/donate" className="text-slate-300 hover:text-white transition-colors">Make a Donation</Link></li>
                <li><Link to="/other-giving" className="text-slate-300 hover:text-white transition-colors">Other Ways to Give</Link></li>
              </ul>

              <h4 className="text-white font-semibold mt-8 mb-4">Partners</h4>
              <ul className="space-y-3">
                <li><Link to="/become-partner" className="text-slate-300 hover:text-white transition-colors">Partnerships</Link></li>
                <li><Link to="/alliances" className="text-slate-300 hover:text-white transition-colors">Alliances & Coalitions</Link></li>
                <li><Link to="/collaborate" className="text-slate-300 hover:text-white transition-colors">New Partner Contact Form</Link></li>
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
                <Link to="/donate" className="bg-primary-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-600 transition-colors inline-block">
                  Donate
                </Link>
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
                <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
                <Link to="/copyright" className="hover:text-white transition-colors">Copyright</Link>
                <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
                <Link to="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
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

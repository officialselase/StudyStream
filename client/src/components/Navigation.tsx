import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Heart, ChevronDown, MapPin, Users, Phone, LogIn, UserPlus, User, LogOut } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { useAuth, logout } from "@/lib/auth";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { user, isAuthenticated } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const menuItems = [
    {
      label: "Who We Are",
      sections: [
        {
          heading: "Who We Are",
          items: [
            { label: "Learn About Us", path: "/about" },
            { label: "Health Equity in Action", path: "/health-equity" },
            { label: "Our Staff", path: "/staff" },
            { label: "Our Board", path: "/board" },
            { label: "Financials", path: "/financials" },
            { label: "News and Media", path: "/news" },
            { label: "Careers", path: "/careers" },
            { label: "Contact Us", path: "/contact" },
          ]
        }
      ]
    },
    {
      label: "What We Do",
      sections: [
        {
          heading: "Research",
          items: [
            { label: "Publications and Presentations", path: "/research/publications" },
            { label: "Research Leadership Board", path: "/research/leadership-board" },
          ]
        },
        {
          heading: "Policy & Advocacy",
          items: [
            { label: "Policy Priorities", path: "/policy/priorities" },
            { label: "Advocacy Action Center", path: "/advocacy/action-center" },
          ]
        }
      ]
    },
    {
      label: "Get Support and Education",
      sections: [
        {
          heading: "Support",
          items: [
            { label: "Get Support", path: "/support" },
            { label: "Online Community", path: "/online-community" },
            { label: "Share Your Story", path: "/share-story" },
          ]
        },
        {
          heading: "Education",
          items: [
            { label: "Education and Resources", path: "/education" },
            { label: "Coping with Cancer", path: "/coping" },
            { label: "Explore Cancer Types", path: "/cancer-types" },
            { label: "Navigating Cancer", path: "/navigating" },
            { label: "Clinical Trials", path: "/clinical-trials" },
            { label: "Oncology Learning Portal", path: "/learning-portal" },
            { label: "Order Educational Materials", path: "/materials" },
          ]
        },
        {
          heading: "Resources",
          items: [
            { label: "Virtual Programs", path: "/virtual-programs" },
            { label: "Healthy Recipes", path: "/recipes" },
            { label: "Upcoming Events", path: "/events" },
            { label: "Find an Oncologist", path: "/find-oncologist" },
            { label: "Other Resources", path: "/resources" },
          ]
        }
      ]
    },
    {
      label: "How to Help",
      sections: [
        {
          heading: "How to Help",
          items: [
            { label: "Join Grassroots Network", path: "/grassroots" },
            { label: "Make a Donation", path: "/donate" },
            { label: "Monthly Giving", path: "/monthly-giving" },
            { label: "Other Ways to Give", path: "/other-giving" },
            { label: "Participate in Research", path: "/participate-research" },
          ]
        }
      ]
    },
    {
      label: "Partners and Sponsors",
      sections: [
        {
          heading: "Partners and Sponsors",
          items: [
            { label: "Become a Partner", path: "/become-partner" },
            { label: "Alliances and Coalitions", path: "/alliances" },
            { label: "Collaborate with Us", path: "/collaborate" },
          ]
        }
      ]
    }
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 fixed w-full top-0 z-50">
      {/* Top Quick Actions Bar */}
      <div className="bg-primary-500 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center space-x-6 text-sm">
            <Link
              to="/local-support"
              className="flex items-center hover:text-primary-200 transition-colors duration-200"
            >
              <MapPin className="w-4 h-4 mr-1" />
              Local Support Locations
            </Link>
            <Link
              to="/online-community"
              className="flex items-center hover:text-primary-200 transition-colors duration-200"
            >
              <Users className="w-4 h-4 mr-1" />
              Online Community
            </Link>
            <a
              href="tel:+233-XXX-XXXX"
              className="flex items-center hover:text-primary-200 transition-colors duration-200"
            >
              <Phone className="w-4 h-4 mr-1" />
              Call Our Helpline
            </a>
            <Link
              to="/donate"
              className="bg-accent-500 text-white px-4 py-1 rounded-full hover:bg-accent-600 transition-colors duration-200"
            >
              <Heart className="w-4 h-4 inline mr-1" />
              Donate
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center mr-3">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-slate-800">Ghana Cancer Lifeline</h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          {!isMobile && (
            <div className="hidden lg:flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {menuItems.map((menu) => (
                  <div
                    key={menu.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(menu.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className="flex items-center px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors duration-200">
                      {menu.label}
                      <ChevronDown className="w-4 h-4 ml-1" />
                    </button>
                    
                    {activeDropdown === menu.label && (
                      <div className="absolute top-full left-0 mt-1 w-80 bg-white rounded-lg shadow-lg border border-slate-200 py-2 z-50">
                        {menu.sections.map((section, sectionIndex) => (
                          <div key={sectionIndex} className={sectionIndex > 0 ? "border-t border-slate-100 mt-2 pt-2" : ""}>
                            <div className="px-4 py-2">
                              <h3 className="text-sm font-semibold text-slate-800 mb-1">{section.heading}</h3>
                              {section.items.map((item) => (
                                <Link
                                  key={item.path}
                                  to={item.path}
                                  className="block px-2 py-1 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded transition-colors duration-200"
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              {/* Auth Buttons / User Menu */}
              <div className="flex items-center space-x-2 ml-4 pl-4 border-l border-slate-200">
                {isAuthenticated && user ? (
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to="/profile" className="flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        {user.display_name || user.username}
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleLogout}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </Button>
                  </div>
                ) : (
                  <>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to="/auth" className="flex items-center">
                        <LogIn className="w-4 h-4 mr-2" />
                        Sign In
                      </Link>
                    </Button>
                    <Button size="sm" asChild>
                      <Link to="/auth" className="flex items-center">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Sign Up
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 max-h-96 overflow-y-auto">
          {/* Mobile Auth Buttons / User Menu */}
          <div className="px-4 py-3 border-b border-slate-200">
            {isAuthenticated && user ? (
              <div className="space-y-2">
                <Button variant="ghost" size="sm" className="w-full" asChild>
                  <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center">
                    <User className="w-4 h-4 mr-2" />
                    {user.display_name || user.username}
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" className="w-full" onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm" className="flex-1" asChild>
                  <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center">
                    <LogIn className="w-4 h-4 mr-2" />
                    Sign In
                  </Link>
                </Button>
                <Button size="sm" className="flex-1" asChild>
                  <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Sign Up
                  </Link>
                </Button>
              </div>
            )}
          </div>
          
          <div className="px-4 py-3 space-y-2">
            {menuItems.map((menu) => (
              <div key={menu.label}>
                <button
                  onClick={() => setActiveDropdown(activeDropdown === menu.label ? null : menu.label)}
                  className="flex items-center justify-between w-full px-3 py-2 text-left text-base font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors duration-200"
                >
                  {menu.label}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === menu.label ? 'rotate-180' : ''}`} />
                </button>
                
                {activeDropdown === menu.label && (
                  <div className="mt-2 ml-4 space-y-2">
                    {menu.sections.map((section, sectionIndex) => (
                      <div key={sectionIndex}>
                        <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wide px-3 py-1">
                          {section.heading}
                        </h4>
                        <div className="space-y-1">
                          {section.items.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block px-3 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors duration-200"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;

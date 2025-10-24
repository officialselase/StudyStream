import { BrowserRouter, Routes, Route } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { initializeAuth } from "@/lib/auth";

import Layout from "@/components/Layout";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import OnlineCommunity from "@/pages/OnlineCommunity";
import LocalSupport from "@/pages/LocalSupport";
import Donate from "@/pages/Donate";
import Information from "@/pages/Information";
import Forums from "@/pages/Forums";
import AIAssistant from "@/pages/AIAssistant";
import Profile from "@/pages/Profile";
import About from "@/pages/About";
import HealthEquity from "@/pages/HealthEquity";
import Auth from "@/pages/Auth";
import NotFound from "@/pages/not-found";

function App() {
  useEffect(() => {
    // Initialize authentication on app start
    initializeAuth();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/home" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/login" element={<Auth />} />
              <Route path="/signup" element={<Auth />} />
              <Route path="/online-community" element={<OnlineCommunity />} />
              <Route path="/information" element={<Information />} />
              <Route path="/forums" element={<Forums />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/about" element={<About />} />

              {/* New pages */}
              <Route path="/local-support" element={<LocalSupport />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/support" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Get Support - Coming Soon</h1></div>} />
              <Route path="/become-partner" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Partnership Opportunities - Coming Soon</h1></div>} />
              <Route path="/share-story" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Share Your Story - Coming Soon</h1></div>} />
              <Route path="/health-equity" element={<HealthEquity />} />
              <Route path="/policy/priorities" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Policy Priorities - Coming Soon</h1></div>} />
              <Route path="/research/publications" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Research Publications - Coming Soon</h1></div>} />
              <Route path="/virtual-programs" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Virtual Programs - Coming Soon</h1></div>} />
              <Route path="/grassroots" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Grassroots Network - Coming Soon</h1></div>} />
              <Route path="/staff" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Our Staff - Coming Soon</h1></div>} />
              <Route path="/board" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Our Board - Coming Soon</h1></div>} />
              <Route path="/financials" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Financials - Coming Soon</h1></div>} />
              <Route path="/news" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">News and Media - Coming Soon</h1></div>} />
              <Route path="/careers" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Careers - Coming Soon</h1></div>} />
              <Route path="/contact" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Contact Us - Coming Soon</h1></div>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

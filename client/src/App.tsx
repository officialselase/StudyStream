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
import CancerTypes from "@/pages/CancerTypes";
import Staff from "@/pages/Staff";
import Board from "@/pages/Board";
import Financials from "@/pages/Financials";
import Careers from "@/pages/Careers";
import Auth from "@/pages/Auth";
import NewsMedia from "@/pages/NewsMedia";
import Contact from "@/pages/Contact";
import Research from "@/pages/Research";
import ResearchLeadershipBoard from "@/pages/ResearchLeadershipBoard";
import ParticipateResearch from "@/pages/ParticipateResearch";
import MonthlyGiving from "@/pages/MonthlyGiving";
import PolicyPriorities from "@/pages/PolicyPriorities";
import AdvocacyActionCenter from "@/pages/AdvocacyActionCenter";
import GetSupport from "@/pages/GetSupport";
import ShareStory from "@/pages/ShareStory";
import StoryDetail from "@/pages/StoryDetail";
import Education from "@/pages/Education";
import ResourceDetail from "@/pages/ResourceDetail";
import CopingWithCancer from "@/pages/CopingWithCancer";
import NavigatingCancer from "@/pages/NavigatingCancer";
import ClinicalTrials from "@/pages/ClinicalTrials";
import ClinicalTrialDetail from "@/pages/ClinicalTrialDetail";
import LearningPortal from "@/pages/LearningPortal";
import OrderMaterials from "@/pages/OrderMaterials";
import MaterialDetail from "@/pages/MaterialDetail";
import MaterialCart from "@/pages/MaterialCart";
import MaterialOrderDetail from "@/pages/MaterialOrderDetail";
import VirtualPrograms from "@/pages/VirtualPrograms";
import VirtualProgramDetail from "@/pages/VirtualProgramDetail";
import ProgramSeriesDetail from "@/pages/ProgramSeriesDetail";
import HealthyRecipes from "@/pages/HealthyRecipes";
import RecipeDetail from "@/pages/RecipeDetail";
import Events from "@/pages/Events";
import EventDetail from "@/pages/EventDetail";
import FindOncologist from "@/pages/FindOncologist";
import ProviderDetail from "@/pages/ProviderDetail";
import OtherResources from "@/pages/OtherResources";
import Grassroots from "@/pages/Grassroots";
import OtherWaysToGive from "@/pages/OtherWaysToGive";
import BecomePartner from "@/pages/BecomePartner";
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
              {/* Support & Education Routes */}
              <Route path="/support" element={<GetSupport />} />
              <Route path="/share-story" element={<ShareStory />} />
              <Route path="/stories/:id" element={<StoryDetail />} />
              <Route path="/education" element={<Education />} />
              <Route path="/education/:slug" element={<ResourceDetail />} />
              <Route path="/coping" element={<CopingWithCancer />} />
              <Route path="/cancer-types" element={<CancerTypes />} />
              <Route path="/navigating" element={<NavigatingCancer />} />
              <Route path="/clinical-trials" element={<ClinicalTrials />} />
              <Route path="/clinical-trials/:nctId" element={<ClinicalTrialDetail />} />
              <Route path="/learning-portal" element={<LearningPortal />} />
              <Route path="/materials" element={<OrderMaterials />} />
              <Route path="/materials/:slug" element={<MaterialDetail />} />
              <Route path="/materials/cart" element={<MaterialCart />} />
              <Route path="/materials/orders/:orderNumber" element={<MaterialOrderDetail />} />
              <Route path="/virtual-programs" element={<VirtualPrograms />} />
              <Route path="/virtual-programs/:slug" element={<VirtualProgramDetail />} />
              <Route path="/program-series/:slug" element={<ProgramSeriesDetail />} />
              <Route path="/recipes" element={<HealthyRecipes />} />
              <Route path="/healthy-recipes" element={<HealthyRecipes />} />
              <Route path="/recipes/:slug" element={<RecipeDetail />} />
              <Route path="/healthy-recipes/:slug" element={<RecipeDetail />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:slug" element={<EventDetail />} />
              <Route path="/events/:slug" element={<EventDetail />} />
              <Route path="/find-oncologist" element={<FindOncologist />} />
              <Route path="/providers/:id" element={<ProviderDetail />} />
              <Route path="/resources" element={<OtherResources />} />
              <Route path="/other-resources" element={<OtherResources />} />

              {/* What We Do Routes */}
              <Route path="/health-equity" element={<HealthEquity />} />
              <Route path="/policy/priorities" element={<PolicyPriorities />} />
              <Route path="/policy-priorities" element={<PolicyPriorities />} />
              <Route path="/advocacy/action-center" element={<AdvocacyActionCenter />} />
              <Route path="/advocacy-action-center" element={<AdvocacyActionCenter />} />
              <Route path="/research" element={<Research />} />
              <Route path="/research/publications" element={<Research />} />
              <Route path="/research/leadership-board" element={<ResearchLeadershipBoard />} />
              <Route path="/research-leadership-board" element={<ResearchLeadershipBoard />} />

              {/* How to Help Routes */}
              <Route path="/grassroots" element={<Grassroots />} />
              <Route path="/monthly-giving" element={<MonthlyGiving />} />
              <Route path="/other-giving" element={<OtherWaysToGive />} />
              <Route path="/participate-research" element={<ParticipateResearch />} />

              {/* Partners Routes */}
              <Route path="/become-partner" element={<BecomePartner />} />
              <Route path="/alliances" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Alliances & Coalitions - Coming Soon</h1></div>} />
              <Route path="/collaborate" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Collaborate with Us - Coming Soon</h1></div>} />

              {/* Footer Routes */}
              <Route path="/sitemap" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Sitemap - Coming Soon</h1></div>} />
              <Route path="/copyright" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Copyright - Coming Soon</h1></div>} />
              <Route path="/privacy" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Privacy Policy - Coming Soon</h1></div>} />
              <Route path="/disclaimer" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Disclaimer - Coming Soon</h1></div>} />
              <Route path="/accessibility" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Accessibility - Coming Soon</h1></div>} />
              <Route path="/staff" element={<Staff />} />
              <Route path="/board" element={<Board />} />
              <Route path="/financials" element={<Financials />} />
              <Route path="/news" element={<NewsMedia />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />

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

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";

import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Information from "@/pages/Information";
import Forums from "@/pages/Forums";
import AIAssistant from "@/pages/AIAssistant";
import Profile from "@/pages/Profile";
import About from "@/pages/About";
import NotFound from "@/pages/not-found";

import { signInUserAnonymously, onAuthStateChange } from "@/lib/firebase";

function App() {
  useEffect(() => {
    // Initialize Firebase authentication
    const initAuth = async () => {
      try {
        // Set up auth state listener
        onAuthStateChange((user) => {
          if (user) {
            console.log("User signed in:", user.uid);
          } else {
            console.log("User signed out");
            // Sign in anonymously if no user
            signInUserAnonymously().catch((error) => {
              console.error("Failed to sign in anonymously:", error);
            });
          }
        });
      } catch (error) {
        console.error("Failed to initialize auth:", error);
      }
    };

    initAuth();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/information" element={<Information />} />
              <Route path="/forums" element={<Forums />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/about" element={<About />} />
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

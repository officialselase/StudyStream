import { Switch, Route } from "wouter";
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

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/information" component={Information} />
      <Route path="/forums" component={Forums} />
      <Route path="/ai-assistant" component={AIAssistant} />
      <Route path="/profile" component={Profile} />
      <Route path="/about" component={About} />
      <Route component={NotFound} />
    </Switch>
  );
}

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
        <Layout>
          <Router />
        </Layout>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

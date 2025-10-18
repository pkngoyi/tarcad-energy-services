import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useInitializeAnalytics } from "./hooks/useAnalytics";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Geothermal from "./pages/Geothermal";
import Technology from "./pages/Technology";
import SafetyESG from "./pages/SafetyESG";
import CaseStudies from "./pages/CaseStudies";
import Partnerships from "./pages/Partnerships";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import BrandGuide from "./pages/BrandGuide";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Analytics initialization wrapper
const AnalyticsWrapper = ({ children }: { children: React.ReactNode }) => {
  useInitializeAnalytics();
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AnalyticsWrapper>
          <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/geothermal" element={<Geothermal />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/safety-esg" element={<SafetyESG />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/partnerships" element={<Partnerships />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/brand-guide" element={<BrandGuide />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Layout>
        </AnalyticsWrapper>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

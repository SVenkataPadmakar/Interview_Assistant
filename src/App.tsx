import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { DashboardLayout } from "./components/dashboard/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import ResumeBuilder from "./pages/dashboard/ResumeBuilder";
import ATSScanner from "./pages/dashboard/ATSScanner";
import ResumeTemplates from "./pages/dashboard/ResumeTemplates";
import PlacementAnalysis from "./pages/dashboard/PlacementAnalysis";
import MockInterview from "./pages/dashboard/MockInterview";
import AIFeedback from "./pages/dashboard/AIFeedback";
import PersonalizedRoadmap from "./pages/dashboard/PersonalizedRoadmap";
import ProgressTracking from "./pages/dashboard/ProgressTracking";
import UserProfile from "./pages/dashboard/UserProfile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="resume-builder" element={<ResumeBuilder />} />
            <Route path="ats-scanner" element={<ATSScanner />} />
            <Route path="templates" element={<ResumeTemplates />} />
            <Route path="analysis" element={<PlacementAnalysis />} />
            <Route path="interview" element={<MockInterview />} />
            <Route path="feedback" element={<AIFeedback />} />
            <Route path="roadmap" element={<PersonalizedRoadmap />} />
            <Route path="progress" element={<ProgressTracking />} />
            <Route path="profile" element={<UserProfile />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

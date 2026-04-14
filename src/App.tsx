import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useLayoutEffect, useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index.tsx";
import Insights from "./pages/Insights.tsx";
import InsightDetail from "./pages/InsightDetail.tsx";
import Whitepapers from "./pages/Whitepapers.tsx";
import WhitepaperDetail from "./pages/WhitepaperDetail.tsx";
import Industries from "./pages/Industries.tsx";
import IndustryDetail from "./pages/IndustryDetail.tsx";
import Services from "./pages/Services.tsx";
import ServiceDetail from "./pages/ServiceDetail.tsx";
import About from "./pages/About.tsx";
import News from "./pages/News.tsx";
import NewsDetail from "./pages/NewsDetail.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";
import HighlightsPage from "./pages/HighlightsPage.tsx";
import HighlightDetail from "./pages/HighlightDetail.tsx";
import Careers from "./pages/Careers.tsx";
import CareerDetail from "./pages/CareerDetail.tsx";
import AdminLogin from "./pages/admin/AdminLogin.tsx";
import AdminLayout from "./pages/admin/AdminLayout.tsx";
import AdminDashboard from "./pages/admin/AdminDashboard.tsx";
import AdminNewsList from "./pages/admin/AdminNewsList.tsx";
import AdminNewsEditor from "./pages/admin/AdminNewsEditor.tsx";
import AdminHighlightsList from "./pages/admin/AdminHighlightsList.tsx";
import AdminHighlightEditor from "./pages/admin/AdminHighlightEditor.tsx";
import AdminCareersList from "./pages/admin/AdminCareersList.tsx";
import AdminCareerEditor from "./pages/admin/AdminCareerEditor.tsx";
import AdminPartnersList from "./pages/admin/AdminPartnersList.tsx";
import AdminPartnerEditor from "./pages/admin/AdminPartnerEditor.tsx";
import AdminServicesList from "./pages/admin/AdminServicesList.tsx";
import AdminServiceEditor from "./pages/admin/AdminServiceEditor.tsx";
import AdminIndustriesList from "./pages/admin/AdminIndustriesList.tsx";
import AdminIndustryEditor from "./pages/admin/AdminIndustryEditor.tsx";
import AdminInsightsList from "./pages/admin/AdminInsightsList.tsx";
import AdminInsightEditor from "./pages/admin/AdminInsightEditor.tsx";
import AdminWhitepapersList from "./pages/admin/AdminWhitepapersList.tsx";
import AdminWhitepaperEditor from "./pages/admin/AdminWhitepaperEditor.tsx";
import AdminClientStoriesList from "./pages/admin/AdminClientStoriesList.tsx";
import AdminClientStoryEditor from "./pages/admin/AdminClientStoryEditor.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import CookiePolicy from "./pages/CookiePolicy.tsx";
import Accessibility from "./pages/Accessibility.tsx";
import Partners from "./pages/Partners.tsx";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();

  useLayoutEffect(() => {
    // Ensure every route starts at the top in SPA navigation.
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname, location.search]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const els = Array.from(document.querySelectorAll(".reveal"));
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div key={location.pathname} className="page-transition">
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<InsightDetail />} />
        <Route path="/whitepapers" element={<Whitepapers />} />
        <Route path="/whitepapers/:slug" element={<WhitepaperDetail />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:slug" element={<IndustryDetail />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:slug" element={<NewsDetail />} />
        <Route path="/highlights" element={<HighlightsPage />} />
        <Route path="/highlights/:slug" element={<HighlightDetail />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:slug" element={<CareerDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/accessibility" element={<Accessibility />} />
        <Route path="/partners" element={<Partners />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="news" element={<AdminNewsList />} />
          <Route path="news/:id" element={<AdminNewsEditor />} />
          <Route path="highlights" element={<AdminHighlightsList />} />
          <Route path="highlights/:id" element={<AdminHighlightEditor />} />
          <Route path="careers" element={<AdminCareersList />} />
          <Route path="careers/:id" element={<AdminCareerEditor />} />
          <Route path="partners" element={<AdminPartnersList />} />
          <Route path="partners/:id" element={<AdminPartnerEditor />} />
          <Route path="services" element={<AdminServicesList />} />
          <Route path="services/:id" element={<AdminServiceEditor />} />
          <Route path="industries" element={<AdminIndustriesList />} />
          <Route path="industries/:id" element={<AdminIndustryEditor />} />
          <Route path="insights" element={<AdminInsightsList />} />
          <Route path="insights/:id" element={<AdminInsightEditor />} />
          <Route path="whitepapers" element={<AdminWhitepapersList />} />
          <Route path="whitepapers/:id" element={<AdminWhitepaperEditor />} />
          <Route path="client-stories" element={<AdminClientStoriesList />} />
          <Route path="client-stories/:id" element={<AdminClientStoryEditor />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

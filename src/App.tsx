import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useLayoutEffect, useEffect, lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ProtectedRoute from "@/components/ProtectedRoute";

/* The homepage stays in the entry bundle: it is the most-requested route, and
   lazy-loading it would cost a round trip exactly where it hurts most.
   Everything else is split, above all the admin CMS — twenty-one editor
   screens that every public visitor was downloading and never using. */
import Index from "./pages/Index.tsx";

const Insights = lazy(() => import("./pages/Insights.tsx"));
const InsightDetail = lazy(() => import("./pages/InsightDetail.tsx"));
const Whitepapers = lazy(() => import("./pages/Whitepapers.tsx"));
const WhitepaperDetail = lazy(() => import("./pages/WhitepaperDetail.tsx"));
const Industries = lazy(() => import("./pages/Industries.tsx"));
const IndustryDetail = lazy(() => import("./pages/IndustryDetail.tsx"));
const Services = lazy(() => import("./pages/Services.tsx"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail.tsx"));
const About = lazy(() => import("./pages/About.tsx"));
const News = lazy(() => import("./pages/News.tsx"));
const NewsDetail = lazy(() => import("./pages/NewsDetail.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const HighlightsPage = lazy(() => import("./pages/HighlightsPage.tsx"));
const HighlightDetail = lazy(() => import("./pages/HighlightDetail.tsx"));
const Careers = lazy(() => import("./pages/Careers.tsx"));
const CareerDetail = lazy(() => import("./pages/CareerDetail.tsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.tsx"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy.tsx"));
const Accessibility = lazy(() => import("./pages/Accessibility.tsx"));
const Partners = lazy(() => import("./pages/Partners.tsx"));

const AdminLogin = lazy(() => import("./pages/admin/AdminLogin.tsx"));
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout.tsx"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard.tsx"));
const AdminNewsList = lazy(() => import("./pages/admin/AdminNewsList.tsx"));
const AdminNewsEditor = lazy(() => import("./pages/admin/AdminNewsEditor.tsx"));
const AdminHighlightsList = lazy(() => import("./pages/admin/AdminHighlightsList.tsx"));
const AdminHighlightEditor = lazy(() => import("./pages/admin/AdminHighlightEditor.tsx"));
const AdminCareersList = lazy(() => import("./pages/admin/AdminCareersList.tsx"));
const AdminCareerEditor = lazy(() => import("./pages/admin/AdminCareerEditor.tsx"));
const AdminPartnersList = lazy(() => import("./pages/admin/AdminPartnersList.tsx"));
const AdminPartnerEditor = lazy(() => import("./pages/admin/AdminPartnerEditor.tsx"));
const AdminServicesList = lazy(() => import("./pages/admin/AdminServicesList.tsx"));
const AdminServiceEditor = lazy(() => import("./pages/admin/AdminServiceEditor.tsx"));
const AdminIndustriesList = lazy(() => import("./pages/admin/AdminIndustriesList.tsx"));
const AdminIndustryEditor = lazy(() => import("./pages/admin/AdminIndustryEditor.tsx"));
const AdminInsightsList = lazy(() => import("./pages/admin/AdminInsightsList.tsx"));
const AdminInsightEditor = lazy(() => import("./pages/admin/AdminInsightEditor.tsx"));
const AdminWhitepapersList = lazy(() => import("./pages/admin/AdminWhitepapersList.tsx"));
const AdminWhitepaperEditor = lazy(() => import("./pages/admin/AdminWhitepaperEditor.tsx"));
const AdminClientStoriesList = lazy(() => import("./pages/admin/AdminClientStoriesList.tsx"));
const AdminClientStoryEditor = lazy(() => import("./pages/admin/AdminClientStoryEditor.tsx"));

const queryClient = new QueryClient();

/** Holds the cream ground while a route chunk arrives, so there is no flash. */
const RouteFallback = () => (
  <div className="min-h-screen bg-paper" aria-busy="true" aria-live="polite">
    <span className="sr-only">Loading…</span>
  </div>
);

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
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    const els = Array.from(document.querySelectorAll(".reveal"));
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div key={location.pathname} className="page-transition">
      <Suspense fallback={<RouteFallback />}>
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
      </Suspense>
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

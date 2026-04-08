import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[hsl(var(--navy))]">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="text-center max-w-md">
          <h1 className="font-head mb-3 text-5xl font-bold text-foreground">404</h1>
          <p className="mb-6 text-lg text-slate">Page not found</p>
          <Link to="/" className="inline-flex text-[14px] font-semibold text-foreground bg-blue px-6 py-3 rounded-sm hover:bg-blue-2 transition-colors">
            Return home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;

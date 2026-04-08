import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import { getSupabase } from "@/lib/supabase";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const location = useLocation();
  const sb = getSupabase();

  useEffect(() => {
    if (!sb) {
      setSession(null);
      return;
    }
    sb.auth.getSession().then(({ data: { session: s } }) => setSession(s));
    const {
      data: { subscription },
    } = sb.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, [sb]);

  if (session === undefined) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center text-slate">
        Loading…
      </div>
    );
  }

  if (!sb || !session) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

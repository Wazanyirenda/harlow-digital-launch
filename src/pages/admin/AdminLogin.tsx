import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { inputCls } from "./AdminUI";
import { ArrowLeft, Warning } from "@phosphor-icons/react";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [alreadyIn, setAlreadyIn] = useState<boolean | undefined>(undefined);
  const location = useLocation();
  const from = (location.state as { from?: string })?.from ?? "/admin";
  const sb = getSupabase();

  useEffect(() => {
    if (!sb) { setAlreadyIn(false); return; }
    sb.auth.getSession().then(({ data: { session } }) => setAlreadyIn(!!session));
  }, [sb]);

  if (alreadyIn === true) return <Navigate to={from} replace />;
  if (alreadyIn === undefined && sb) {
    return (
      <div className="min-h-screen bg-[hsl(220,45%,5%)] flex items-center justify-center text-slate text-sm">
        Loading…
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!sb) {
      setError("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env");
      return;
    }
    setLoading(true);
    const { error: err } = await sb.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (err) setError(err.message);
    else window.location.href = from;
  };

  if (!isSupabaseConfigured()) {
    return (
      <div className="min-h-screen bg-[hsl(220,45%,5%)] flex items-center justify-center px-6">
        <div className="max-w-md border border-border rounded-xl bg-white/[0.025] p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-5">
            <Warning size={22} weight="duotone" className="text-amber-400" />
          </div>
          <h1 className="font-head text-[20px] font-bold text-foreground mb-3">CMS not configured</h1>
          <p className="text-slate text-[13px] leading-relaxed mb-6">
            Copy <code className="text-cyan bg-cyan/10 px-1 py-0.5 rounded text-[12px]">.env.example</code> to{" "}
            <code className="text-cyan bg-cyan/10 px-1 py-0.5 rounded text-[12px]">.env</code>, add your Supabase
            URL and anon key, run the SQL migration in{" "}
            <code className="text-cyan bg-cyan/10 px-1 py-0.5 rounded text-[12px]">supabase/migrations/</code>,
            then create a user under Authentication → Users in Supabase.
          </p>
          <a href="/" className="inline-flex items-center gap-1.5 text-[13px] text-cyan hover:underline">
            <ArrowLeft size={12} weight="bold" />
            Back to site
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(220,45%,5%)] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src="/logo-transparent.png" alt="Harlow Digital" className="h-10 w-auto" />
        </div>

        <div className="border border-border rounded-xl bg-white/[0.025] p-8">
          <h1 className="font-head text-[20px] font-bold text-foreground mb-1">Sign in</h1>
          <p className="text-slate text-[13px] mb-7">Access the Harlow Digital content studio.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-[12px] font-medium text-foreground/70 mb-1.5">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls}
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[12px] font-medium text-foreground/70 mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputCls}
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 text-[12px] text-red-400 bg-red-500/8 border border-red-500/20 rounded-md px-3 py-2.5">
                <Warning size={14} className="shrink-0 mt-0.5" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 text-[13.5px] font-semibold text-foreground bg-blue hover:bg-blue-2 disabled:opacity-50 py-2.5 rounded-md transition-colors mt-2"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>

        <a
          href="/"
          className="flex items-center justify-center gap-1.5 text-[12px] text-slate hover:text-foreground transition-colors mt-5"
        >
          <ArrowLeft size={11} weight="bold" />
          Back to site
        </a>
      </div>
    </div>
  );
};

export default AdminLogin;

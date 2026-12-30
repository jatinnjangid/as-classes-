import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Eye, EyeOff, Loader2, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import logoAsset from "@/assets/as-classes-logo.png";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { mode?: "signin" | "signup" } => ({
    mode: search.mode === "signup" ? "signup" : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Sign in — AS Classes" },
      { name: "description", content: "Sign in or create your AS Classes account." },
    ],
  }),
  component: AuthPage,
});

const schema = z.object({
  email: z.string().trim().email("Invalid email").max(255),
  password: z.string().min(6, "Min 6 characters").max(72),
  full_name: z.string().trim().max(100).optional(),
});

function AuthPage() {
  const navigate = useNavigate();
  const { mode: initialMode } = Route.useSearch();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">(initialMode === "signup" ? "signup" : "signin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialMode === "signup") {
      setMode("signup");
    }
  }, [initialMode]);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/dashboard" });
    });
  }, [navigate]);

  const signInWithGoogle = async () => {
    if (!isSupabaseConfigured()) {
      toast.error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.");
      return;
    }
    setLoading(true);
    const redirectTo = `${window.location.origin}/auth/callback`;
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });
    if (error) {
      setLoading(false);
      const message =
        error.message.includes("provider is not enabled")
          ? "Google sign-in is not enabled yet. Enable the Google provider in Supabase (Authentication → Providers → Google) and add your Google OAuth Client ID and Secret."
          : error.message;
      toast.error(message);
      return;
    }
    if (data.url) {
      window.location.href = data.url;
      return;
    }
    setLoading(false);
    toast.error("Could not start Google sign-in. Please try again.");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    if (mode === "forgot") {
      const email = String(fd.get("email") || "").trim();
      const emailCheck = z.string().email("Invalid email").max(255).safeParse(email);
      if (!emailCheck.success) {
        toast.error(emailCheck.error.issues[0].message);
        return;
      }
      if (!isSupabaseConfigured()) {
        toast.error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.");
        return;
      }
      setLoading(true);
      const { error } = await supabase.auth.resetPasswordForEmail(emailCheck.data, {
        redirectTo: `${window.location.origin}/auth/callback`,
      });
      setLoading(false);
      if (error) {
        toast.error(error.message);
        return;
      }
      setStatusMessage("Password reset link sent! Check your email inbox.");
      toast.success("Password reset link sent! Check your email inbox.");
      setMode("signin");
      return;
    }

    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    if (!isSupabaseConfigured()) {
      toast.error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.");
      return;
    }
    setLoading(true);
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: { full_name: parsed.data.full_name ?? "" },
        },
      });
      setLoading(false);
      if (error) { toast.error(error.message); return; }
      toast.success("Account created! You're signed in.");
      navigate({ to: "/dashboard" });
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      setLoading(false);
      if (error) { toast.error(error.message); return; }
      toast.success("Welcome back!");
      navigate({ to: "/dashboard" });
    }
  };

  return (
    <SiteLayout>
      <section className="container mx-auto flex max-w-md flex-col items-center px-4 py-16">
        <img src={logoAsset} alt="AS Classes" className="h-16 w-16 object-contain" />
        <h1 className="mt-4 font-display text-3xl font-bold">
          {mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset password"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "signin"
            ? "Sign in to continue learning."
            : mode === "signup"
              ? "Join AS Classes in seconds."
              : "Enter your email and we'll send a reset link."}
        </p>

        <form onSubmit={onSubmit} className="mt-8 w-full space-y-4">
          {statusMessage && (
            <div className="flex items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-3.5 py-2.5 text-sm text-foreground animate-in fade-in duration-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
              <span>{statusMessage}</span>
            </div>
          )}
          {mode === "signup" && (
            <div>
              <label className="mb-1.5 block text-sm font-medium">Full name</label>
              <input name="full_name" required className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none transition-smooth focus:border-primary focus:ring-2 focus:ring-ring/30" />
            </div>
          )}
          <div>
            <label className="mb-1.5 block text-sm font-medium">Email</label>
            <input name="email" type="email" required className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none transition-smooth focus:border-primary focus:ring-2 focus:ring-ring/30" />
          </div>
          {mode !== "forgot" && (
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="block text-sm font-medium">Password</label>
                {mode === "signin" && (
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-xs font-medium text-accent hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 pr-10 text-sm shadow-sm outline-none transition-smooth focus:border-primary focus:ring-2 focus:ring-ring/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}
          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-2.5 bg-gradient-hero text-primary-foreground shadow-glow transition-smooth hover:opacity-95 active:scale-[0.98]"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait...
              </>
            ) : mode === "signin" ? (
              "Sign in"
            ) : mode === "signup" ? (
              "Create account"
            ) : (
              "Send reset link"
            )}
          </Button>

          {mode !== "forgot" && (
            <>
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-border"></div>
                <span className="flex-shrink mx-4 text-muted-foreground text-xs uppercase">Or continue with</span>
                <div className="flex-grow border-t border-border"></div>
              </div>

              <Button
                type="button"
                variant="outline"
                disabled={loading}
                onClick={signInWithGoogle}
                className="w-full rounded-xl py-2.5 bg-white border-border shadow-sm hover:bg-secondary/60 transition-smooth active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg className="h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                  <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                </svg>
                Google
              </Button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="block w-full text-center text-sm text-muted-foreground hover:text-foreground cursor-pointer"
          >
            {mode === "signin" ? "New here? Create an account" : "Already have an account? Sign in"}
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}

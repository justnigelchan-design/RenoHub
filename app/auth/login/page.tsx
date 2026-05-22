"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowLeft, CheckCircle2, Home, Mail, Shield } from "lucide-react";
import { createClient } from "@/lib/supabase";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRegister = searchParams.get("register") === "true";

  const [mode, setMode] = useState<"homeowner" | "id">(
    searchParams.get("type") === "id" ? "id" : "homeowner"
  );
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const redirectTo = `${window.location.origin}/auth/callback?type=${mode}`;

    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: redirectTo,
        data: { role: mode },
      },
    });

    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.push(`/auth/verify?email=${encodeURIComponent(email)}&type=${mode}`);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      {/* Top bar */}
      <div className="border-b border-stone-100 bg-white px-4 py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600">
              <Home className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-stone-900">
              Reno<span className="text-amber-600">Hub</span>
            </span>
          </Link>
          <Link href="/" className="btn-ghost flex items-center gap-1.5 text-sm">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Tab switcher */}
          <div className="mb-8">
            <div className="flex rounded-2xl border border-stone-200 bg-white p-1.5">
              <button
                onClick={() => setMode("homeowner")}
                className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  mode === "homeowner"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                I&apos;m a Homeowner
              </button>
              <button
                onClick={() => setMode("id")}
                className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  mode === "id"
                    ? "bg-sky-600 text-white shadow-sm"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                I&apos;m a Designer
              </button>
            </div>
          </div>

          {/* Card */}
          <div className="card p-8">
            <div className="mb-6 text-center">
              <div
                className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${
                  mode === "homeowner" ? "bg-amber-50" : "bg-sky-50"
                }`}
              >
                <Mail
                  className={`h-6 w-6 ${
                    mode === "homeowner" ? "text-amber-600" : "text-sky-600"
                  }`}
                />
              </div>
              <h1 className="text-2xl font-bold text-stone-900">
                {defaultRegister ? "Create your account" : "Welcome back"}
              </h1>
              <p className="mt-2 text-sm text-stone-500">
                Enter your email — we&apos;ll send you a magic link to sign in. No
                password needed.
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-100 bg-rose-50 p-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="label">Email address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    mode === "homeowner"
                      ? "you@example.com"
                      : "studio@yourfirm.com"
                  }
                  className="input-field"
                />
              </div>

              {mode === "id" && defaultRegister && (
                <div className="rounded-xl border border-sky-100 bg-sky-50 p-3.5 text-xs text-sky-700">
                  <strong>Designer registration:</strong> After verifying your
                  email, you&apos;ll complete your studio profile and submit for admin
                  approval. Approval typically takes 1–2 business days.
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !email}
                className={`w-full rounded-xl py-3 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.98] disabled:opacity-50 ${
                  mode === "homeowner"
                    ? "bg-amber-600 hover:bg-amber-700"
                    : "bg-sky-600 hover:bg-sky-700"
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending magic link…
                  </span>
                ) : (
                  "Send magic link"
                )}
              </button>
            </form>

            {/* Trust signals */}
            <div className="mt-6 space-y-2.5">
              {[
                "No password required — ever",
                "Magic link expires in 15 minutes",
                "We never share your email with designers",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-stone-400">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="mt-6 text-center text-xs text-stone-400">
            {mode === "homeowner" ? (
              <>
                Interior designer?{" "}
                <button
                  onClick={() => setMode("id")}
                  className="text-sky-600 hover:underline font-medium"
                >
                  Join as a designer
                </button>
              </>
            ) : (
              <>
                Looking to renovate?{" "}
                <button
                  onClick={() => setMode("homeowner")}
                  className="text-amber-600 hover:underline font-medium"
                >
                  Sign up as homeowner
                </button>
              </>
            )}
          </div>

          {/* Security badge */}
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-stone-400">
            <Shield className="h-3.5 w-3.5" />
            Secured with Supabase Auth · 256-bit encryption
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-stone-50" />}>
      <LoginForm />
    </Suspense>
  );
}

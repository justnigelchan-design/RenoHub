"use client";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, Home, Mail, RefreshCw } from "lucide-react";

function VerifyContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "your email";
  const type = searchParams.get("type") || "homeowner";

  const dashboardLink = type === "id" ? "/id/dashboard" : "/homeowner/dashboard";
  const dashboardLabel = type === "id" ? "Go to Designer Dashboard" : "Go to My Dashboard";

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <div className="border-b border-stone-100 bg-white px-4 py-4">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600">
              <Home className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-stone-900">
              Reno<span className="text-amber-600">Hub</span>
            </span>
          </Link>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-md text-center">
          {/* Email icon animation */}
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 border-4 border-amber-100">
            <Mail className="h-9 w-9 text-amber-600" />
          </div>

          <h1 className="mb-3 text-3xl font-bold text-stone-900">Check your inbox</h1>
          <p className="mb-2 text-stone-500">
            We sent a magic sign-in link to
          </p>
          <p className="mb-6 text-base font-semibold text-stone-900">{email}</p>

          <div className="card p-6 mb-6 text-left space-y-4">
            {[
              {
                icon: Mail,
                title: "Open your email",
                desc: "Look for an email from noreply@renohub.sg",
              },
              {
                icon: CheckCircle2,
                title: "Click the magic link",
                desc: 'Tap "Sign in to RenoHub" in the email',
              },
              {
                icon: ArrowRight,
                title: "You\'re in",
                desc: "You'll be redirected to your dashboard automatically",
              },
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-100">
                  <step.icon className="h-4 w-4 text-stone-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-stone-900">{step.title}</div>
                  <div className="text-xs text-stone-400">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Timer warning */}
          <div className="mb-6 flex items-center justify-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-700">
            <Clock className="h-4 w-4 shrink-0" />
            Link expires in <strong>15 minutes</strong>
          </div>

          {/* Prototype shortcut */}
          <div className="card p-4 mb-4">
            <p className="text-xs text-stone-400 mb-3 font-medium uppercase tracking-wide">
              Prototype demo — skip email
            </p>
            <div className="flex gap-2 flex-wrap justify-center">
              <Link href="/homeowner/dashboard" className="btn-primary text-sm px-4 py-2">
                Homeowner Dashboard
              </Link>
              <Link href="/id/dashboard" className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100 transition-colors">
                Designer Dashboard
              </Link>
              <Link href="/admin/dashboard" className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-600 hover:bg-stone-100 transition-colors">
                Admin Dashboard
              </Link>
            </div>
          </div>

          <button className="flex items-center justify-center gap-1.5 mx-auto text-sm text-stone-400 hover:text-stone-600 transition-colors">
            <RefreshCw className="h-3.5 w-3.5" /> Resend magic link
          </button>

          <p className="mt-6 text-xs text-stone-400">
            Wrong email?{" "}
            <Link href="/auth/login" className="text-amber-600 hover:underline">
              Go back
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-stone-50" />}>
      <VerifyContent />
    </Suspense>
  );
}

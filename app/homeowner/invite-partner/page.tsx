"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  Loader2,
  Mail,
  MessageSquare,
  Shield,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

function InvitePartnerForm() {
  const searchParams = useSearchParams();
  const reqId = searchParams.get("req") || "req_001";
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar role="homeowner" />

      <div className="mx-auto max-w-lg px-4 py-8 sm:px-6">
        <Link href="/homeowner/dashboard" className="btn-ghost mb-6 inline-flex items-center gap-1.5 text-sm pl-0">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>

        <div className="card p-8">
          {!sent ? (
            <>
              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50">
                  <Heart className="h-6 w-6 text-rose-500" />
                </div>
                <h1 className="text-2xl font-bold text-stone-900">Invite your partner</h1>
                <p className="mt-2 text-sm text-stone-500">
                  Renovating together? Invite your partner or spouse to review quotes, chat
                  with designers, and make decisions side by side.
                </p>
              </div>

              <div className="mb-6 rounded-xl bg-stone-50 p-4 text-sm">
                <p className="font-medium text-stone-700 mb-2">For project:</p>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-amber-600">RQ-2024-0042</span>
                  <span className="badge-active">Active</span>
                </div>
                <p className="mt-1 text-xs text-stone-400">HDB · 1,000 sqft · S$50K–S$80K</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Partner&apos;s email address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="partner@example.com"
                    className="input-field"
                  />
                  <p className="mt-1.5 text-xs text-stone-400">
                    They&apos;ll receive a magic link to join this renovation request.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading || !email}
                  className="btn-primary w-full disabled:opacity-40"
                >
                  {loading ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Sending invite…</>
                  ) : (
                    <><Mail className="h-4 w-4" /> Send invitation</>
                  )}
                </button>
              </form>

              <div className="mt-6 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                  Your partner can:
                </p>
                {[
                  { icon: TrendingUp, text: "View and compare all received quotes" },
                  { icon: MessageSquare, text: "Chat with shortlisted designers" },
                  { icon: Star, text: "Leave private notes on each quote" },
                  { icon: CheckCircle2, text: "Shortlist and accept designers together" },
                  { icon: Shield, text: "Their identity is also kept anonymous" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-stone-500">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    {text}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                <CheckCircle2 className="h-8 w-8 text-emerald-500" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-stone-900">Invitation sent!</h2>
              <p className="mb-1 text-sm text-stone-500">A magic link has been sent to</p>
              <p className="mb-6 font-semibold text-stone-900">{email}</p>
              <p className="mb-8 text-xs text-stone-400">
                Once they click the link, they&apos;ll have full access to your renovation project
                (RQ-2024-0042) as your partner.
              </p>
              <div className="flex flex-col gap-2">
                <Link href="/homeowner/dashboard" className="btn-primary">
                  <Users className="h-4 w-4" /> Back to dashboard
                </Link>
                <button
                  onClick={() => { setSent(false); setEmail(""); }}
                  className="btn-ghost text-sm"
                >
                  Invite someone else
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function InvitePartnerPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-stone-50" />}>
      <InvitePartnerForm />
    </Suspense>
  );
}

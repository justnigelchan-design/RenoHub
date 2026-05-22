"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Clock,
  DollarSign,
  Eye,
  FileText,
  MessageSquare,
  Shield,
  Star,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { mockRequests, mockQuotes, mockIDProfiles } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";

const STYLE_COLORS: Record<string, string> = {
  Scandinavian: "bg-sky-50 text-sky-700",
  Minimalist: "bg-stone-100 text-stone-700",
  Modern: "bg-violet-50 text-violet-700",
  Japandi: "bg-amber-50 text-amber-700",
  Industrial: "bg-zinc-100 text-zinc-700",
  Luxe: "bg-yellow-50 text-yellow-700",
  Contemporary: "bg-indigo-50 text-indigo-700",
  Tropical: "bg-emerald-50 text-emerald-700",
};

const myProfile = mockIDProfiles[0]; // Atelier Home Studio
const myQuotes = mockQuotes.filter((q) => q.idProfileId === "id_001");

// Open requests (not yet submitted by this ID)
const openRequests = mockRequests.filter((r) => r.status === "active");

export default function IDDashboard() {
  const [activeTab, setActiveTab] = useState<"leads" | "submitted">("leads");

  const earned = myQuotes
    .filter((q) => q.status === "accepted")
    .reduce((a, q) => a + q.totalPrice, 0);

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar role="id" notificationCount={2} />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-lg font-bold text-sky-700">
              AH
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-stone-900">{myProfile.companyName}</h1>
                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                  <Shield className="h-3 w-3" /> Verified
                </span>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-sm text-stone-500">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {myProfile.rating} ({myProfile.reviewCount} reviews)
                </span>
                <span className="text-sm text-stone-400">{myProfile.projectsCompleted} projects</span>
                <span className="text-sm text-stone-400">{myProfile.yearsExperience}y exp</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {myProfile.specialties.slice(0, 4).map((s) => (
                  <span key={s} className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${STYLE_COLORS[s] || "bg-stone-100 text-stone-600"}`}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Eye, label: "Active leads", value: openRequests.length, color: "bg-amber-50 text-amber-600" },
            { icon: FileText, label: "Quotes submitted", value: myQuotes.length, color: "bg-sky-50 text-sky-600" },
            { icon: TrendingUp, label: "Shortlisted", value: myQuotes.filter((q) => q.status === "shortlisted").length, color: "bg-emerald-50 text-emerald-600" },
            { icon: DollarSign, label: "Accepted value", value: earned > 0 ? formatCurrency(earned) : "—", color: "bg-violet-50 text-violet-600" },
          ].map((s) => (
            <div key={s.label} className="card p-5">
              <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${s.color}`}>
                <s.icon className="h-4 w-4" />
              </div>
              <div className="text-xl font-bold text-stone-900">{s.value}</div>
              <div className="text-xs text-stone-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6 flex border-b border-stone-200">
          {([
            { key: "leads", label: "Open Leads" },
            { key: "submitted", label: "My Quotes" },
          ] as const).map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`-mb-px mr-6 pb-3 text-sm font-semibold transition-colors ${
                activeTab === tab.key ? "border-b-2 border-sky-600 text-sky-600" : "text-stone-500 hover:text-stone-700"
              }`}>
              {tab.label}
              {tab.key === "leads" && (
                <span className="ml-1.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
                  {openRequests.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Open leads */}
        {activeTab === "leads" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 rounded-xl border border-sky-100 bg-sky-50 p-3.5 text-xs text-sky-700">
              <Shield className="h-4 w-4 shrink-0" />
              Homeowner contact details are hidden. You&apos;ll see their property details and requirements only.
            </div>

            {openRequests.map((req) => (
              <div key={req.id} className="card p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-100">
                      <FileText className="h-5 w-5 text-stone-400" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-stone-900">{req.anonymousId}</span>
                        <span className="badge-active">Active</span>
                        <span className="text-xs text-stone-400">{req.quotesCount} quotes so far</span>
                      </div>
                      <p className="mt-0.5 text-sm text-stone-500">
                        {req.propertyType} · {req.propertySize} sqft · {formatCurrency(req.budgetMin)}–{formatCurrency(req.budgetMax)}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-stone-400 shrink-0">Posted {formatDate(req.createdAt)}</div>
                </div>

                {/* Scope & style */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {req.preferredStyles.map((s) => (
                    <span key={s} className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STYLE_COLORS[s] || "bg-stone-100 text-stone-600"}`}>{s}</span>
                  ))}
                  {req.renovationScope.map((s) => (
                    <span key={s} className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs text-amber-700">{s}</span>
                  ))}
                </div>

                {/* Timeline */}
                <div className="mt-3 flex items-center gap-1.5 text-xs text-stone-400">
                  <Clock className="h-3.5 w-3.5" />
                  {req.timeline}
                  {req.specialRequirements && (
                    <>
                      <span className="mx-1">·</span>
                      <span className="truncate max-w-xs text-stone-400">{req.specialRequirements.slice(0, 60)}…</span>
                    </>
                  )}
                </div>

                {/* Floor plan thumbnail placeholder */}
                <div className="mt-3 flex gap-2">
                  {req.floorPlanUrls.slice(0, 3).map((url, i) => (
                    <div key={i} className="h-14 w-20 rounded-lg bg-stone-100 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt="Floor plan" className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/id/submit-quote/${req.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
                  >
                    Submit quote <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button className="btn-ghost text-sm py-2 flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5" /> View details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Submitted quotes */}
        {activeTab === "submitted" && (
          <div className="space-y-4">
            {myQuotes.map((quote) => (
              <div key={quote.id} className="card p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-stone-900">
                        {mockRequests.find((r) => r.id === quote.requestId)?.anonymousId}
                      </span>
                      <span className={
                        quote.status === "shortlisted" ? "badge-info" :
                        quote.status === "accepted" ? "badge-active" :
                        quote.status === "rejected" ? "badge-closed" : "badge-pending"
                      }>
                        {quote.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-stone-500">
                      {quote.designStyle} · {formatCurrency(quote.totalPrice)} · {quote.timelineWeeks} weeks
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-stone-400">
                    <Clock className="h-3.5 w-3.5" />
                    Submitted {formatDate(quote.submittedAt)}
                  </div>
                </div>

                {/* Package breakdown preview */}
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {quote.packageDetails.map((pkg) => (
                    <div key={pkg.category} className="rounded-lg bg-stone-50 p-2.5">
                      <p className="text-[10px] font-medium text-stone-400 uppercase">{pkg.category}</p>
                      <p className="text-sm font-bold text-stone-900">{formatCurrency(pkg.price)}</p>
                    </div>
                  ))}
                </div>

                {quote.status === "shortlisted" && (
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex-1 rounded-lg bg-sky-50 border border-sky-100 p-2.5 text-xs text-sky-700">
                      <strong>Shortlisted!</strong> The homeowner is interested. Respond promptly to any chat messages.
                    </div>
                    <Link href="/homeowner/chat/req_001"
                      className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-100 whitespace-nowrap">
                      <MessageSquare className="h-3.5 w-3.5" /> Open Chat
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

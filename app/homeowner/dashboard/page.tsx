"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  Plus,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { mockRequests, mockQuotes, mockNotifications } from "@/lib/mock-data";
import { formatCurrency, formatDate, timeAgo } from "@/lib/utils";
import { createClient } from "@/lib/supabase";
import type { RenovationRequest, Quote, Notification } from "@/lib/types";

const STATUS_CONFIG = {
  draft: { label: "Draft", className: "badge-closed" },
  active: { label: "Active — Receiving Quotes", className: "badge-active" },
  shortlisted: { label: "Shortlisted", className: "badge-info" },
  accepted: { label: "Accepted", className: "badge-info" },
  completed: { label: "Completed", className: "badge-closed" },
  closed: { label: "Closed", className: "badge-closed" },
};

export default function HomeownerDashboard() {
  const [activeTab, setActiveTab] = useState<"requests" | "notifications">("requests");
  const [requests, setRequests] = useState(mockRequests);
  const [quotes, setQuotes] = useState(mockQuotes);
  const [notifications, setNotifications] = useState(mockNotifications);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return;
      const [{ data: reqs }, { data: notifs }] = await Promise.all([
        supabase.from("renovation_requests").select("*").order("created_at", { ascending: false }),
        supabase.from("notifications").select("*").order("created_at", { ascending: false }),
      ]);
      if (reqs?.length) setRequests(reqs as unknown as typeof mockRequests);
      if (notifs?.length) setNotifications(notifs as unknown as typeof mockNotifications);
      if (reqs?.length) {
        const ids = reqs.map((r: { id: string }) => r.id);
        const { data: qs } = await supabase.from("quotes").select("*").in("request_id", ids);
        if (qs?.length) setQuotes(qs as unknown as typeof mockQuotes);
      }
    });
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar role="homeowner" notificationCount={unreadCount} />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">My Dashboard</h1>
            <p className="mt-0.5 text-sm text-stone-500">
              Good morning! You have {unreadCount} unread notifications.
            </p>
          </div>
          <Link href="/homeowner/create-request" className="btn-primary whitespace-nowrap">
            <Plus className="h-4 w-4" /> New Renovation Request
          </Link>
        </div>

        {/* Stats row */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: FileText, label: "Requests", value: requests.length, color: "bg-amber-50 text-amber-600" },
            { icon: TrendingUp, label: "Quotes received", value: quotes.length, color: "bg-emerald-50 text-emerald-600" },
            { icon: Users, label: "Shortlisted IDs", value: 2, color: "bg-sky-50 text-sky-600" },
            { icon: MessageSquare, label: "Unread messages", value: unreadCount, color: "bg-violet-50 text-violet-600" },
          ].map((s) => (
            <div key={s.label} className="card p-5">
              <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${s.color}`}>
                <s.icon className="h-4 w-4" />
              </div>
              <div className="text-2xl font-bold text-stone-900">{s.value}</div>
              <div className="text-xs text-stone-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6 flex border-b border-stone-200">
          {(["requests", "notifications"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`-mb-px mr-6 pb-3 text-sm font-semibold capitalize transition-colors ${
                activeTab === tab
                  ? "border-b-2 border-amber-600 text-amber-600"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              {tab}
              {tab === "notifications" && unreadCount > 0 && (
                <span className="ml-1.5 rounded-full bg-amber-600 px-1.5 py-0.5 text-[10px] text-white">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Requests tab */}
        {activeTab === "requests" && (
          <div className="space-y-4">
            {requests.map((req) => {
              const statusCfg = STATUS_CONFIG[req.status];
              const requestQuotes = quotes.filter((q) => q.requestId === req.id);
              const shortlistedQuotes = requestQuotes.filter((q) => q.status === "shortlisted");

              return (
                <div key={req.id} className="card overflow-hidden">
                  <div className="p-5 sm:p-6">
                    {/* Request header */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50">
                          <FileText className="h-5 w-5 text-amber-600" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-sm font-bold text-stone-900">
                              {req.anonymousId}
                            </span>
                            <span className={statusCfg.className}>{statusCfg.label}</span>
                          </div>
                          <p className="mt-0.5 text-sm text-stone-500">
                            {req.propertyType} · {req.propertySize} sqft · {formatCurrency(req.budgetMin)}–{formatCurrency(req.budgetMax)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right text-xs text-stone-400">
                        Created {formatDate(req.createdAt)}
                      </div>
                    </div>

                    {/* Style & scope chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {req.preferredStyles.map((s) => (
                        <span key={s} className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs text-stone-600">{s}</span>
                      ))}
                      {req.renovationScope.slice(0, 3).map((s) => (
                        <span key={s} className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs text-amber-700">{s}</span>
                      ))}
                      {req.renovationScope.length > 3 && (
                        <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs text-stone-400">
                          +{req.renovationScope.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Quote summary bar */}
                    {requestQuotes.length > 0 && (
                      <div className="mt-4 rounded-xl bg-stone-50 p-3.5">
                        <div className="flex flex-wrap gap-6 text-sm">
                          <div>
                            <span className="font-semibold text-stone-900">{requestQuotes.length}</span>
                            <span className="text-stone-400 ml-1">quotes received</span>
                          </div>
                          <div>
                            <span className="font-semibold text-stone-900">{shortlistedQuotes.length}</span>
                            <span className="text-stone-400 ml-1">shortlisted</span>
                          </div>
                          {requestQuotes.length > 0 && (
                            <div>
                              <span className="font-semibold text-stone-900">
                                {formatCurrency(Math.min(...requestQuotes.map((q) => q.totalPrice)))}–{formatCurrency(Math.max(...requestQuotes.map((q) => q.totalPrice)))}
                              </span>
                              <span className="text-stone-400 ml-1">price range</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            <span className="font-semibold text-stone-900">
                              {(requestQuotes.reduce((a, q) => a + q.idRating, 0) / requestQuotes.length).toFixed(1)}
                            </span>
                            <span className="text-stone-400">avg rating</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {req.status === "active" && requestQuotes.length > 0 && (
                        <Link href={`/homeowner/quotes/${req.id}`} className="btn-primary text-sm py-2">
                          Compare {requestQuotes.length} quotes <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      {shortlistedQuotes.length > 0 && (
                        <Link href={`/homeowner/chat/${req.id}`} className="btn-secondary text-sm py-2 flex items-center gap-1.5">
                          <MessageSquare className="h-3.5 w-3.5" /> Open Chat
                        </Link>
                      )}
                      {req.status === "active" && (
                        <Link href={`/homeowner/invite-partner?req=${req.id}`} className="btn-ghost text-sm py-2 flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" /> Invite Partner
                        </Link>
                      )}
                      {req.status === "completed" && (
                        <span className="flex items-center gap-1.5 text-sm text-emerald-600">
                          <CheckCircle2 className="h-4 w-4" /> Renovation complete
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Empty state hint */}
            <div className="card border-dashed p-8 text-center">
              <Plus className="mx-auto mb-3 h-8 w-8 text-stone-300" />
              <p className="text-sm font-medium text-stone-500">Start another renovation project</p>
              <p className="mt-1 text-xs text-stone-400">Each request is anonymous — create as many as you need</p>
              <Link href="/homeowner/create-request" className="btn-primary mt-4 inline-flex text-sm py-2">
                New request
              </Link>
            </div>
          </div>
        )}

        {/* Notifications tab */}
        {activeTab === "notifications" && (
          <div className="space-y-2">
            {notifications.map((n) => (
              <Link key={n.id} href={n.linkTo || "#"}>
                <div className={`card flex items-start gap-4 p-4 transition-all hover:border-amber-200 hover:shadow-md ${!n.read ? "bg-amber-50/50 border-amber-100" : ""}`}>
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    n.type === "new_quote" ? "bg-emerald-100" : n.type === "message" ? "bg-sky-100" : "bg-stone-100"
                  }`}>
                    {n.type === "new_quote" ? (
                      <TrendingUp className="h-4 w-4 text-emerald-600" />
                    ) : n.type === "message" ? (
                      <MessageSquare className="h-4 w-4 text-sky-600" />
                    ) : (
                      <Bell className="h-4 w-4 text-stone-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm ${!n.read ? "font-semibold text-stone-900" : "text-stone-700"}`}>
                        {n.title}
                      </p>
                      <span className="shrink-0 text-xs text-stone-400">{timeAgo(n.createdAt)}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-stone-500 truncate">{n.body}</p>
                  </div>
                  {!n.read && (
                    <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

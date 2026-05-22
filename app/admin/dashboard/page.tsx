"use client";
import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  FileText,
  Flag,
  MessageSquare,
  Search,
  Shield,
  Star,
  TrendingUp,
  Users,
  XCircle,
  Home,
} from "lucide-react";
import { mockIDProfiles, mockRequests, mockQuotes, mockMessages } from "@/lib/mock-data";
import { formatCurrency, formatDate, timeAgo } from "@/lib/utils";

type AdminTab = "overview" | "ids" | "requests" | "flagged" | "disputes";

const pendingIDs = mockIDProfiles.filter((p) => p.status === "pending");
const approvedIDs = mockIDProfiles.filter((p) => p.status === "approved");
const flaggedMessages = mockMessages.filter((m) => m.flagged);

const mockDisputes = [
  { id: "dis_001", requestId: "RQ-2024-0037", type: "Timeline breach", status: "open", createdAt: "2024-02-10T09:00:00Z" },
  { id: "dis_002", requestId: "RQ-2024-0019", type: "Quote discrepancy", status: "resolved", createdAt: "2024-01-28T14:00:00Z" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [idStatuses, setIDStatuses] = useState<Record<string, string>>({});

  const getIDStatus = (id: string, defaultStatus: string) =>
    idStatuses[id] ?? defaultStatus;

  const approveID = (userId: string) =>
    setIDStatuses((s) => ({ ...s, [userId]: "approved" }));

  const suspendID = (userId: string) =>
    setIDStatuses((s) => ({ ...s, [userId]: "suspended" }));

  const filteredRequests = mockRequests.filter((r) =>
    r.anonymousId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.propertyType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs = [
    { key: "overview" as AdminTab, label: "Overview", icon: TrendingUp },
    { key: "ids" as AdminTab, label: "Designers", icon: Users, badge: pendingIDs.length },
    { key: "requests" as AdminTab, label: "Requests", icon: FileText },
    { key: "flagged" as AdminTab, label: "Flagged Chats", icon: Flag, badge: flaggedMessages.length },
    { key: "disputes" as AdminTab, label: "Disputes", icon: AlertTriangle, badge: mockDisputes.filter((d) => d.status === "open").length },
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Admin navbar */}
      <nav className="sticky top-0 z-50 border-b border-stone-200 bg-stone-900 px-4 py-3">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500">
              <Home className="h-4 w-4 text-stone-900" strokeWidth={2.5} />
            </div>
            <span className="text-base font-bold text-white">RenoHub</span>
            <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">ADMIN</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-400">admin@renohub.sg</span>
            <Link href="/auth/login" className="rounded-lg border border-stone-700 px-3 py-1.5 text-xs font-medium text-stone-300 hover:bg-stone-800 transition-colors">
              Sign out
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">Admin Dashboard</h1>
            <p className="text-sm text-stone-500 mt-0.5">Platform overview · {new Date().toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" })}</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
            <Shield className="h-3.5 w-3.5" /> Platform healthy
          </div>
        </div>

        {/* Tab nav */}
        <div className="mb-6 flex overflow-x-auto border-b border-stone-200 gap-0.5">
          {tabs.map(({ key, label, icon: Icon, badge }) => (
            <button key={key} onClick={() => setActiveTab(key)}
              className={`flex items-center gap-1.5 whitespace-nowrap -mb-px px-4 pb-3 text-sm font-semibold transition-colors ${
                activeTab === key
                  ? "border-b-2 border-amber-600 text-amber-600"
                  : "text-stone-500 hover:text-stone-700"
              }`}>
              <Icon className="h-4 w-4" />
              {label}
              {badge ? (
                <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                  {badge}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* KPI grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: "Total requests", value: mockRequests.length + 38, color: "text-amber-600" },
                { label: "Active requests", value: mockRequests.filter((r) => r.status === "active").length + 12 },
                { label: "Total quotes", value: mockQuotes.length + 102 },
                { label: "Approved IDs", value: approvedIDs.length, color: "text-emerald-600" },
                { label: "Pending IDs", value: pendingIDs.length, color: "text-amber-600" },
                { label: "Flagged msgs", value: flaggedMessages.length, color: "text-rose-600" },
              ].map(({ label, value, color }) => (
                <div key={label} className="card p-4 text-center">
                  <div className={`text-2xl font-extrabold ${color || "text-stone-900"}`}>{value}</div>
                  <div className="text-xs text-stone-400 mt-1">{label}</div>
                </div>
              ))}
            </div>

            {/* Recent activity */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="card p-5">
                <h2 className="text-sm font-bold text-stone-900 mb-4">Recent Renovation Requests</h2>
                <div className="space-y-3">
                  {mockRequests.map((r) => (
                    <div key={r.id} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-stone-100 flex items-center justify-center">
                          <FileText className="h-3.5 w-3.5 text-stone-400" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-stone-900 font-mono">{r.anonymousId}</p>
                          <p className="text-xs text-stone-400">{r.propertyType} · {formatCurrency(r.budgetMin)}–{formatCurrency(r.budgetMax)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={r.status === "active" ? "badge-active" : r.status === "completed" ? "badge-closed" : "badge-pending"}>
                          {r.status}
                        </span>
                        <span className="text-xs text-stone-400">{r.quotesCount}q</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-5">
                <h2 className="text-sm font-bold text-stone-900 mb-4">Pending Designer Approvals</h2>
                {pendingIDs.length === 0 ? (
                  <div className="text-center py-6 text-sm text-stone-400">
                    <CheckCircle2 className="mx-auto mb-2 h-8 w-8 text-emerald-300" />
                    All applications reviewed
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pendingIDs.map((id) => (
                      <div key={id.userId} className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-lg bg-sky-100 flex items-center justify-center text-xs font-bold text-sky-700">
                            {id.companyName.slice(0, 2)}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-stone-900">{id.companyName}</p>
                            <p className="text-xs text-stone-400">{id.yearsExperience}y · {id.specialties.slice(0, 2).join(", ")}</p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <button onClick={() => approveID(id.userId)}
                            className="rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors">
                            Approve
                          </button>
                          <button onClick={() => suspendID(id.userId)}
                            className="rounded-lg bg-rose-50 border border-rose-200 px-2 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors">
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Designers tab */}
        {activeTab === "ids" && (
          <div className="space-y-4">
            {/* Pending */}
            {pendingIDs.length > 0 && (
              <div className="card overflow-hidden">
                <div className="border-b border-stone-100 px-5 py-4 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-amber-500" />
                  <h2 className="text-sm font-bold text-stone-900">Pending Approval ({pendingIDs.length})</h2>
                </div>
                <div className="divide-y divide-stone-50">
                  {pendingIDs.map((id) => {
                    const status = getIDStatus(id.userId, id.status);
                    return (
                      <div key={id.userId} className="p-5">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-start gap-3">
                            <div className="h-12 w-12 rounded-xl bg-sky-100 flex items-center justify-center text-base font-bold text-sky-700 shrink-0">
                              {id.companyName.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <h3 className="font-semibold text-stone-900">{id.companyName}</h3>
                              <p className="text-xs text-stone-400">UEN: {id.uen} · {id.yearsExperience}y experience · {id.projectsCompleted} projects</p>
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {id.certifications.map((c) => (
                                  <span key={c} className="badge-info text-[10px]">{c}</span>
                                ))}
                                {id.specialties.map((s) => (
                                  <span key={s} className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] text-stone-600">{s}</span>
                                ))}
                              </div>
                              <p className="mt-2 text-xs text-stone-500 max-w-md">{id.bio}</p>
                            </div>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            {status === "pending" ? (
                              <>
                                <button onClick={() => approveID(id.userId)}
                                  className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
                                  <CheckCircle2 className="h-4 w-4" /> Approve
                                </button>
                                <button onClick={() => suspendID(id.userId)}
                                  className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100 transition-colors">
                                  <XCircle className="h-4 w-4" /> Reject
                                </button>
                              </>
                            ) : status === "approved" ? (
                              <span className="badge-active">Approved</span>
                            ) : (
                              <span className="badge-closed">Rejected</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* All designers */}
            <div className="card overflow-hidden">
              <div className="border-b border-stone-100 px-5 py-4">
                <h2 className="text-sm font-bold text-stone-900">All Designers ({mockIDProfiles.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-stone-100 bg-stone-50">
                      {["Studio", "UEN", "Experience", "Rating", "Projects", "Status", "Actions"].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-stone-400">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {mockIDProfiles.map((id) => {
                      const status = getIDStatus(id.userId, id.status);
                      return (
                        <tr key={id.userId} className="border-b border-stone-50 hover:bg-stone-50/50">
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-2.5">
                              <div className="h-8 w-8 rounded-lg bg-sky-100 flex items-center justify-center text-xs font-bold text-sky-700 shrink-0">
                                {id.companyName.slice(0, 2)}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-stone-900">{id.companyName}</p>
                                <p className="text-xs text-stone-400">{id.specialties.slice(0, 2).join(", ")}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-stone-500 font-mono">{id.uen}</td>
                          <td className="px-5 py-3.5 text-sm text-stone-700">{id.yearsExperience}y</td>
                          <td className="px-5 py-3.5">
                            <span className="flex items-center gap-1 text-sm">
                              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                              {id.rating}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-sm text-stone-700">{id.projectsCompleted}</td>
                          <td className="px-5 py-3.5">
                            <span className={
                              status === "approved" ? "badge-active" :
                              status === "pending" ? "badge-pending" : "badge-closed"
                            }>
                              {status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="flex gap-1">
                              <button className="btn-ghost p-1.5 rounded-lg"><Eye className="h-3.5 w-3.5" /></button>
                              {status === "approved" && (
                                <button onClick={() => suspendID(id.userId)}
                                  className="rounded-lg border border-rose-100 px-2 py-1 text-xs text-rose-600 hover:bg-rose-50 transition-colors">
                                  Suspend
                                </button>
                              )}
                              {status === "suspended" && (
                                <button onClick={() => approveID(id.userId)}
                                  className="rounded-lg border border-emerald-100 px-2 py-1 text-xs text-emerald-600 hover:bg-emerald-50 transition-colors">
                                  Reinstate
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Requests tab */}
        {activeTab === "requests" && (
          <div className="space-y-4">
            <div className="relative max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input type="text" placeholder="Search requests…" value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-10" />
            </div>

            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-stone-100 bg-stone-50">
                      {["Request ID", "Property", "Budget", "Quotes", "Status", "Created", "Actions"].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-stone-400">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRequests.map((r) => (
                      <tr key={r.id} className="border-b border-stone-50 hover:bg-stone-50/50">
                        <td className="px-5 py-3.5 font-mono text-sm font-bold text-amber-600">{r.anonymousId}</td>
                        <td className="px-5 py-3.5 text-sm text-stone-700">{r.propertyType} · {r.propertySize}sqft</td>
                        <td className="px-5 py-3.5 text-sm text-stone-700">{formatCurrency(r.budgetMin)}–{formatCurrency(r.budgetMax)}</td>
                        <td className="px-5 py-3.5 text-sm text-stone-700">{r.quotesCount}</td>
                        <td className="px-5 py-3.5">
                          <span className={r.status === "active" ? "badge-active" : r.status === "completed" ? "badge-closed" : "badge-pending"}>
                            {r.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-xs text-stone-400">{formatDate(r.createdAt)}</td>
                        <td className="px-5 py-3.5">
                          <button className="btn-ghost p-1.5 rounded-lg"><Eye className="h-3.5 w-3.5" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Flagged chats */}
        {activeTab === "flagged" && (
          <div className="space-y-4">
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-700">
              <Flag className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <strong>Flagged messages</strong> are conversations where our system detected an attempt to share contact
                information or move communication outside the platform. These are automatically masked before delivery.
              </div>
            </div>

            {flaggedMessages.length === 0 ? (
              <div className="card p-10 text-center">
                <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-300" />
                <p className="text-stone-500">No flagged messages — platform is clean.</p>
              </div>
            ) : (
              flaggedMessages.map((msg) => (
                <div key={msg.id} className="card border-amber-100 p-5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                      <span className="text-sm font-semibold text-stone-900">
                        Contact info detected — auto-masked
                      </span>
                    </div>
                    <span className="text-xs text-stone-400">{timeAgo(msg.sentAt)}</span>
                  </div>
                  <div className="rounded-lg bg-stone-50 p-3 text-sm text-stone-700 mb-3">
                    {msg.content}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-stone-400">
                      Sent by: <span className="font-medium text-stone-600">{msg.senderAlias}</span> in request{" "}
                      <span className="font-mono text-amber-600">RQ-2024-0042</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-600 hover:bg-stone-50">
                        Review thread
                      </button>
                      <button className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100">
                        Warn user
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Disputes */}
        {activeTab === "disputes" && (
          <div className="space-y-4">
            {mockDisputes.map((d) => (
              <div key={d.id} className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${d.status === "open" ? "bg-rose-50" : "bg-stone-100"}`}>
                      <AlertTriangle className={`h-5 w-5 ${d.status === "open" ? "text-rose-500" : "text-stone-400"}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-amber-600">{d.requestId}</span>
                        <span className={d.status === "open" ? "badge-pending" : "badge-closed"}>{d.status}</span>
                      </div>
                      <p className="text-sm text-stone-700 mt-0.5">{d.type}</p>
                      <p className="text-xs text-stone-400 mt-0.5">Opened {formatDate(d.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-ghost text-sm py-1.5 flex items-center gap-1.5">
                      <MessageSquare className="h-3.5 w-3.5" /> Open thread
                    </button>
                    {d.status === "open" && (
                      <button className="rounded-xl bg-emerald-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-emerald-700">
                        Resolve
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

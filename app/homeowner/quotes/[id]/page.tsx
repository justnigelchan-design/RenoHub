"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Edit3,
  MessageSquare,
  Shield,
  Star,
  ThumbsUp,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { mockQuotes, mockIDProfiles } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

const STATUS_COLORS = {
  submitted: "badge-pending",
  shortlisted: "badge-info",
  accepted: "badge-active",
  rejected: "badge-closed",
};

export default function QuoteComparisonPage() {
  const [selected, setSelected] = useState<string[]>(["quote_001", "quote_003"]);
  const [expandedQuote, setExpandedQuote] = useState<string | null>("quote_001");
  const [noteModal, setNoteModal] = useState<{ quoteId: string; type: "homeowner" | "partner" } | null>(null);
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState<Record<string, { homeowner?: string; partner?: string }>>({
    quote_001: { homeowner: "Love the concept! Kitchen island is exactly what we wanted. Price is on the higher end though.", partner: "Agree the concept is great. Let's negotiate on the timeline." },
    quote_003: { homeowner: "This aesthetic is perfect for us. Wish common bathroom was included." },
  });

  const quotes = mockQuotes;
  const comparing = quotes.filter((q) => selected.includes(q.id));

  const toggleSelect = (id: string) => {
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id].slice(0, 3)
    );
  };

  const saveNote = () => {
    if (!noteModal) return;
    setNotes((n) => ({
      ...n,
      [noteModal.quoteId]: {
        ...n[noteModal.quoteId],
        [noteModal.type]: noteText,
      },
    }));
    setNoteModal(null);
    setNoteText("");
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar role="homeowner" />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <Link href="/homeowner/dashboard" className="btn-ghost mb-2 inline-flex items-center gap-1.5 text-sm pl-0">
              <ArrowLeft className="h-4 w-4" /> Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-stone-900">Quote Comparison</h1>
            <p className="mt-0.5 text-sm text-stone-500">
              <span className="font-mono font-semibold text-amber-600">RQ-2024-0042</span> · {quotes.length} quotes received
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-stone-400 bg-white border border-stone-200 rounded-xl px-3 py-2">
            <Shield className="h-3.5 w-3.5 text-emerald-500" />
            Designer identities verified · Your info hidden
          </div>
        </div>

        {/* Quote cards grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {quotes.map((quote) => {
            const isSelected = selected.includes(quote.id);
            const quoteNotes = notes[quote.id] || {};

            return (
              <div
                key={quote.id}
                className={cn(
                  "card overflow-hidden transition-all",
                  isSelected && "ring-2 ring-amber-500 shadow-md"
                )}
              >
                {/* Header */}
                <div className="p-4 border-b border-stone-100">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="text-sm font-bold text-stone-900 leading-tight">{quote.idCompanyName}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-semibold text-stone-700">{quote.idRating}</span>
                        <span className="text-xs text-stone-400">({quote.idReviewCount} reviews)</span>
                      </div>
                    </div>
                    <span className={STATUS_COLORS[quote.status]}>{quote.status}</span>
                  </div>
                  <div className="text-xl font-extrabold text-stone-900">
                    {formatCurrency(quote.totalPrice)}
                  </div>
                  <div className="flex items-center gap-1 mt-0.5 text-xs text-stone-400">
                    <Clock className="h-3 w-3" />
                    {quote.timelineWeeks} weeks · {quote.warrantyMonths}mo warranty
                  </div>
                </div>

                {/* Style */}
                <div className="px-4 py-2.5 bg-stone-50 border-b border-stone-100">
                  <span className="text-xs font-medium text-stone-500">Style: </span>
                  <span className="text-xs font-semibold text-stone-700">{quote.designStyle}</span>
                </div>

                {/* Expand / details */}
                <div className="p-4">
                  <button
                    onClick={() => setExpandedQuote(expandedQuote === quote.id ? null : quote.id)}
                    className="flex items-center justify-between w-full text-xs font-medium text-stone-500 hover:text-stone-700 mb-3"
                  >
                    View details
                    {expandedQuote === quote.id ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>

                  {expandedQuote === quote.id && (
                    <div className="space-y-3 mb-3 text-xs">
                      <div>
                        <p className="font-semibold text-stone-700 mb-1">Included works</p>
                        <ul className="space-y-0.5">
                          {quote.includedWorks.slice(0, 5).map((w) => (
                            <li key={w} className="flex items-start gap-1 text-stone-500">
                              <CheckCircle2 className="h-3 w-3 mt-0.5 shrink-0 text-emerald-500" />
                              {w}
                            </li>
                          ))}
                          {quote.includedWorks.length > 5 && (
                            <li className="text-stone-400">+{quote.includedWorks.length - 5} more</li>
                          )}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-stone-700 mb-1">Exclusions</p>
                        <ul className="space-y-0.5">
                          {quote.exclusions.map((e) => (
                            <li key={e} className="flex items-start gap-1 text-stone-400">
                              <X className="h-3 w-3 mt-0.5 shrink-0 text-rose-400" />
                              {e}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-stone-700 mb-1.5">Concept</p>
                        <p className="text-stone-500 leading-relaxed">{quote.conceptDescription.slice(0, 120)}…</p>
                      </div>
                    </div>
                  )}

                  {/* Private notes */}
                  {(quoteNotes.homeowner || quoteNotes.partner) && (
                    <div className="rounded-lg bg-amber-50 p-2.5 mb-3 text-xs">
                      {quoteNotes.homeowner && (
                        <p className="text-amber-700"><strong>You:</strong> {quoteNotes.homeowner}</p>
                      )}
                      {quoteNotes.partner && (
                        <p className="text-amber-700 mt-1"><strong>Partner:</strong> {quoteNotes.partner}</p>
                      )}
                    </div>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <button
                      onClick={() => { setNoteModal({ quoteId: quote.id, type: "homeowner" }); setNoteText(quoteNotes.homeowner || ""); }}
                      className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-stone-600 transition-colors"
                    >
                      <Edit3 className="h-3 w-3" /> {quoteNotes.homeowner ? "Edit my note" : "Add private note"}
                    </button>

                    <div className="flex gap-1.5 mt-1">
                      <button
                        onClick={() => toggleSelect(quote.id)}
                        className={cn(
                          "flex-1 rounded-lg border py-1.5 text-xs font-semibold transition-all",
                          isSelected
                            ? "border-amber-500 bg-amber-50 text-amber-700"
                            : "border-stone-200 bg-white text-stone-600 hover:border-amber-300"
                        )}
                      >
                        {isSelected ? <><CheckCircle2 className="inline h-3 w-3 mr-1" />Selected</> : "Compare"}
                      </button>
                      {quote.status === "shortlisted" && (
                        <Link
                          href="/homeowner/chat/req_001"
                          className="flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100 transition-colors"
                        >
                          <MessageSquare className="h-3 w-3" /> Chat
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Side-by-side comparison table */}
        {comparing.length >= 2 && (
          <div className="card overflow-hidden">
            <div className="border-b border-stone-100 px-6 py-4">
              <h2 className="text-base font-bold text-stone-900">
                Side-by-side comparison ({comparing.length} quotes)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-stone-100 bg-stone-50">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-stone-400 w-36">Criteria</th>
                    {comparing.map((q) => (
                      <th key={q.id} className="px-4 py-3 text-left text-xs font-semibold text-stone-700 min-w-[180px]">
                        {q.idCompanyName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: "Total price",
                      render: (q: typeof comparing[0]) => (
                        <span className="font-bold text-stone-900">{formatCurrency(q.totalPrice)}</span>
                      ),
                    },
                    {
                      label: "Timeline",
                      render: (q: typeof comparing[0]) => `${q.timelineWeeks} weeks`,
                    },
                    {
                      label: "Design style",
                      render: (q: typeof comparing[0]) => q.designStyle,
                    },
                    {
                      label: "Warranty",
                      render: (q: typeof comparing[0]) => `${q.warrantyMonths} months`,
                    },
                    {
                      label: "Rating",
                      render: (q: typeof comparing[0]) => (
                        <span className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {q.idRating} ({q.idReviewCount})
                        </span>
                      ),
                    },
                    {
                      label: "Price/sqft",
                      render: (q: typeof comparing[0]) => `~${formatCurrency(Math.round(q.totalPrice / 1000))}/sqft`,
                    },
                  ].map(({ label, render }) => (
                    <tr key={label} className="border-b border-stone-50 hover:bg-stone-50/50">
                      <td className="px-6 py-3.5 text-xs font-medium text-stone-400">{label}</td>
                      {comparing.map((q) => (
                        <td key={q.id} className="px-4 py-3.5 text-sm text-stone-700">
                          {render(q)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Accept CTA */}
            <div className="border-t border-stone-100 bg-stone-50 px-6 py-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-stone-500">
                  Ready to move forward? Accept a quote to start the process.
                  Your contact details will be shared only after you pay the platform deposit.
                </p>
                <div className="flex gap-2">
                  {comparing.map((q) => (
                    <button
                      key={q.id}
                      className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <ThumbsUp className="inline h-3.5 w-3.5 mr-1" />
                      Accept {q.idCompanyName.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Note modal */}
      {noteModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40">
          <div className="w-full max-w-md card p-6">
            <h3 className="text-base font-bold text-stone-900 mb-1">
              {noteModal.type === "homeowner" ? "Your private note" : "Partner note"}
            </h3>
            <p className="text-xs text-stone-400 mb-4">
              Only you and your partner can see this. Designers cannot read private notes.
            </p>
            <textarea
              rows={4}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="e.g. Love the concept — let's discuss timeline in chat…"
              className="input-field resize-none mb-4"
            />
            <div className="flex gap-2">
              <button onClick={saveNote} className="btn-primary flex-1">Save note</button>
              <button onClick={() => setNoteModal(null)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

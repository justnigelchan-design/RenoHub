"use client";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useCallback, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Image,
  Loader2,
  Plus,
  Upload,
  X,
} from "lucide-react";
import { useDropzone } from "react-dropzone";
import Navbar from "@/components/Navbar";
import { mockRequests } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const WORK_CATEGORIES = [
  "Hacking / demolition",
  "Flooring",
  "Carpentry — kitchen",
  "Carpentry — wardrobes",
  "Carpentry — other",
  "False ceiling",
  "Lighting",
  "Electrical works",
  "Plumbing",
  "Bathroom renovation",
  "Painting",
  "Tiling",
  "Smart home",
  "Feature walls",
  "Custom furniture",
];

export default function SubmitQuotePage() {
  const router = useRouter();
  const params = useParams();
  const reqId = params.id as string;
  const request = mockRequests.find((r) => r.id === reqId) || mockRequests[0];

  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    totalPrice: "",
    timelineWeeks: "",
    warrantyMonths: "24",
    designStyle: "",
    conceptDescription: "",
    includedWorks: [] as string[],
    exclusions: "Furniture and furnishings\nAppliances\nCurtains and blinds",
    packages: [
      { category: "Living & Dining", items: "", price: "" },
      { category: "Kitchen", items: "", price: "" },
      { category: "Bedrooms", items: "", price: "" },
      { category: "Bathrooms", items: "", price: "" },
    ],
    moodboardFiles: [] as File[],
  });

  const toggleWork = (w: string) =>
    setForm((f) => ({
      ...f,
      includedWorks: f.includedWorks.includes(w)
        ? f.includedWorks.filter((x) => x !== w)
        : [...f.includedWorks, w],
    }));

  const onDrop = useCallback((accepted: File[]) => {
    setForm((f) => ({ ...f, moodboardFiles: [...f.moodboardFiles, ...accepted].slice(0, 8) }));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 8,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    setSubmitting(false);
    router.push("/id/dashboard");
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar role="id" />

      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <Link href="/id/dashboard" className="btn-ghost mb-6 inline-flex items-center gap-1.5 text-sm pl-0">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-stone-900">Submit Quote</h1>
          <p className="mt-0.5 text-sm text-stone-500">
            For anonymous request{" "}
            <span className="font-mono font-semibold text-amber-600">{request.anonymousId}</span>
          </p>
        </div>

        {/* Request summary card */}
        <div className="card p-4 mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-stone-400 mb-3">Request summary</h2>
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div>
              <p className="text-xs text-stone-400">Property</p>
              <p className="font-medium text-stone-900">{request.propertyType} · {request.propertySize} sqft</p>
            </div>
            <div>
              <p className="text-xs text-stone-400">Budget</p>
              <p className="font-medium text-stone-900">{formatCurrency(request.budgetMin)}–{formatCurrency(request.budgetMax)}</p>
            </div>
            <div>
              <p className="text-xs text-stone-400">Style</p>
              <p className="font-medium text-stone-900">{request.preferredStyles.join(", ")}</p>
            </div>
            <div>
              <p className="text-xs text-stone-400">Timeline</p>
              <p className="font-medium text-stone-900">{request.timeline}</p>
            </div>
          </div>
          {request.specialRequirements && (
            <div className="mt-3 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-700">
              <strong>Special requirements:</strong> {request.specialRequirements}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Pricing */}
          <div className="card p-6">
            <h2 className="mb-4 text-base font-bold text-stone-900">Pricing & timeline</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1">
                <label className="label">Total price (SGD)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-stone-400">S$</span>
                  <input type="number" required placeholder="65000" value={form.totalPrice}
                    onChange={(e) => setForm((f) => ({ ...f, totalPrice: e.target.value }))}
                    className="input-field pl-9" />
                </div>
              </div>
              <div>
                <label className="label">Timeline (weeks)</label>
                <input type="number" required placeholder="12" value={form.timelineWeeks}
                  onChange={(e) => setForm((f) => ({ ...f, timelineWeeks: e.target.value }))}
                  className="input-field" />
              </div>
              <div>
                <label className="label">Warranty (months)</label>
                <select value={form.warrantyMonths}
                  onChange={(e) => setForm((f) => ({ ...f, warrantyMonths: e.target.value }))}
                  className="input-field">
                  {["12", "18", "24", "36"].map((m) => (
                    <option key={m} value={m}>{m} months</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Design concept */}
          <div className="card p-6">
            <h2 className="mb-4 text-base font-bold text-stone-900">Design concept</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Design style</label>
                <input type="text" required placeholder="e.g. Japandi, Modern Luxe, Scandinavian Minimalist"
                  value={form.designStyle}
                  onChange={(e) => setForm((f) => ({ ...f, designStyle: e.target.value }))}
                  className="input-field" />
              </div>
              <div>
                <label className="label">Concept description</label>
                <textarea rows={5} required
                  placeholder="Describe your design vision for this home. What story will the space tell? What materials, colours, and moods are you proposing?…"
                  value={form.conceptDescription}
                  onChange={(e) => setForm((f) => ({ ...f, conceptDescription: e.target.value }))}
                  className="input-field resize-none" />
                <p className="mt-1 text-xs text-stone-400">
                  {form.conceptDescription.length}/500 characters · Homeowners shortlist based on concept quality
                </p>
              </div>
            </div>
          </div>

          {/* Package breakdown */}
          <div className="card p-6">
            <h2 className="mb-1 text-base font-bold text-stone-900">Package breakdown</h2>
            <p className="mb-4 text-xs text-stone-400">Break down your quote by area. Helps homeowners understand where the budget goes.</p>
            <div className="space-y-4">
              {form.packages.map((pkg, i) => (
                <div key={pkg.category} className="rounded-xl border border-stone-100 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-stone-700">{pkg.category}</h3>
                    <div className="relative w-28">
                      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-stone-400">S$</span>
                      <input type="number" placeholder="0"
                        value={pkg.price}
                        onChange={(e) => setForm((f) => {
                          const pkgs = [...f.packages];
                          pkgs[i] = { ...pkgs[i], price: e.target.value };
                          return { ...f, packages: pkgs };
                        })}
                        className="input-field pl-7 py-2 text-xs" />
                    </div>
                  </div>
                  <textarea rows={2} placeholder="e.g. Feature TV wall with storage, vinyl flooring, false ceiling, cove lighting"
                    value={pkg.items}
                    onChange={(e) => setForm((f) => {
                      const pkgs = [...f.packages];
                      pkgs[i] = { ...pkgs[i], items: e.target.value };
                      return { ...f, packages: pkgs };
                    })}
                    className="input-field resize-none text-xs" />
                </div>
              ))}
              {/* Price summary */}
              {form.packages.some((p) => p.price) && (
                <div className="rounded-xl bg-stone-50 p-3 flex justify-between items-center">
                  <span className="text-sm font-medium text-stone-600">Packages subtotal</span>
                  <span className="text-sm font-bold text-stone-900">
                    {formatCurrency(form.packages.reduce((a, p) => a + (Number(p.price) || 0), 0))}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Included works */}
          <div className="card p-6">
            <h2 className="mb-4 text-base font-bold text-stone-900">Included works</h2>
            <div className="flex flex-wrap gap-2">
              {WORK_CATEGORIES.map((w) => (
                <button type="button" key={w} onClick={() => toggleWork(w)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    form.includedWorks.includes(w)
                      ? "border-sky-500 bg-sky-50 text-sky-700"
                      : "border-stone-200 bg-white text-stone-500 hover:border-stone-300"
                  }`}>
                  {form.includedWorks.includes(w) && <CheckCircle2 className="inline h-3 w-3 mr-1" />}
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Exclusions */}
          <div className="card p-6">
            <h2 className="mb-1 text-base font-bold text-stone-900">Exclusions</h2>
            <p className="mb-3 text-xs text-stone-400">What is NOT included in this quote?</p>
            <textarea rows={4} value={form.exclusions}
              onChange={(e) => setForm((f) => ({ ...f, exclusions: e.target.value }))}
              className="input-field resize-none text-sm" />
          </div>

          {/* Moodboard */}
          <div className="card p-6">
            <h2 className="mb-1 text-base font-bold text-stone-900">Moodboard <span className="text-stone-400 font-normal text-sm">(optional)</span></h2>
            <p className="mb-4 text-xs text-stone-400">
              Upload inspiration images, material samples, or renders. Studios with moodboards get 2× more shortlists.
            </p>

            <div {...getRootProps()}
              className={`rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-all ${
                isDragActive ? "border-sky-400 bg-sky-50" : "border-stone-200 bg-stone-50 hover:border-sky-300 hover:bg-sky-50/50"
              }`}>
              <input {...getInputProps()} />
              <Upload className="mx-auto mb-2 h-8 w-8 text-stone-300" />
              <p className="text-sm font-medium text-stone-600">
                {isDragActive ? "Drop images…" : "Upload moodboard images"}
              </p>
              <p className="mt-1 text-xs text-stone-400">JPG, PNG · Max 8 images</p>
            </div>

            {form.moodboardFiles.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {form.moodboardFiles.map((file, i) => (
                  <div key={i} className="relative rounded-lg border border-stone-200 bg-white p-2">
                    <button type="button" onClick={() => setForm((f) => ({ ...f, moodboardFiles: f.moodboardFiles.filter((_, idx) => idx !== i) }))}
                      className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-stone-700 text-white">
                      <X className="h-2.5 w-2.5" />
                    </button>
                    <Image className="mx-auto h-6 w-6 text-stone-300" />
                    <p className="mt-1 truncate text-center text-[10px] text-stone-400">{file.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <button type="submit" disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 py-3.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50 transition-all">
            {submitting ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Submitting quote…</>
            ) : (
              <>Submit quote to homeowner <ArrowRight className="h-4 w-4" /></>
            )}
          </button>

          <p className="text-center text-xs text-stone-400">
            By submitting, you agree to RenoHub&apos;s designer code of conduct. Contact details remain
            hidden until formal acceptance and deposit.
          </p>
        </form>
      </div>
    </div>
  );
}

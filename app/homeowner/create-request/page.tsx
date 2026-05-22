"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  EyeOff,
  Image,
  Info,
  Loader2,
  Plus,
  Upload,
  X,
} from "lucide-react";
import { useDropzone } from "react-dropzone";
import Navbar from "@/components/Navbar";
import { BUDGET_RANGES, SCOPES, STYLES, TIMELINES } from "@/lib/mock-data";
import { createClient } from "@/lib/supabase";

const STEPS = [
  { id: 1, label: "Property" },
  { id: 2, label: "Scope" },
  { id: 3, label: "Floor Plans" },
  { id: 4, label: "Review" },
];

const PROPERTY_TYPES = ["HDB", "Condo", "Landed", "Commercial"];

export default function CreateRequest() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    propertyType: "",
    propertySize: "",
    budgetRange: "",
    preferredStyles: [] as string[],
    renovationScope: [] as string[],
    timeline: "",
    specialRequirements: "",
    files: [] as File[],
  });

  const toggleMulti = (key: "preferredStyles" | "renovationScope", value: string) => {
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(value)
        ? f[key].filter((v) => v !== value)
        : [...f[key], value],
    }));
  };

  const onDrop = useCallback((accepted: File[]) => {
    setForm((f) => ({ ...f, files: [...f.files, ...accepted].slice(0, 6) }));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [], "application/pdf": [] },
    maxFiles: 6,
  });

  const removeFile = (i: number) =>
    setForm((f) => ({ ...f, files: f.files.filter((_, idx) => idx !== i) }));

  const handleSubmit = async () => {
    setSubmitting(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const budgetRange = BUDGET_RANGES.find((b) => b.label === form.budgetRange);

    if (user) {
      // Upload floor plan files to Supabase Storage
      const floorPlanUrls: string[] = [];
      for (const file of form.files) {
        const path = `${user.id}/${Date.now()}-${file.name}`;
        const { data } = await supabase.storage.from("floor-plans").upload(path, file);
        if (data) {
          const { data: urlData } = supabase.storage.from("floor-plans").getPublicUrl(path);
          floorPlanUrls.push(urlData.publicUrl);
        }
      }

      await supabase.from("renovation_requests").insert({
        homeowner_id: user.id,
        property_type: form.propertyType,
        property_size: parseInt(form.propertySize),
        budget_min: budgetRange?.min ?? 0,
        budget_max: budgetRange?.max ?? 0,
        preferred_styles: form.preferredStyles,
        renovation_scope: form.renovationScope,
        timeline: form.timeline,
        special_requirements: form.specialRequirements,
        floor_plan_urls: floorPlanUrls,
        status: "active",
      });
    }

    setSubmitting(false);
    router.push("/homeowner/dashboard");
  };

  const canNext =
    step === 1
      ? form.propertyType && form.propertySize && form.budgetRange
      : step === 2
      ? form.renovationScope.length > 0 && form.timeline
      : step === 3
      ? true
      : true;

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar role="homeowner" />

      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        {/* Back */}
        <Link href="/homeowner/dashboard" className="btn-ghost mb-6 inline-flex items-center gap-1.5 text-sm pl-0">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>

        {/* Title */}
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-stone-900">New Renovation Request</h1>
          <p className="mt-1 text-sm text-stone-500">
            Your identity remains anonymous to designers throughout this process.
          </p>
        </div>

        {/* Privacy notice */}
        <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 p-3.5 text-xs text-emerald-700">
          <EyeOff className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <strong>Privacy protected:</strong> Your name, phone number, email, address, and
            unit number are never visible to interior designers.
          </div>
        </div>

        {/* Step progress */}
        <div className="mb-8 flex items-center gap-2">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2 flex-1">
              <div className="flex items-center gap-2 flex-1">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    step > s.id
                      ? "bg-emerald-500 text-white"
                      : step === s.id
                      ? "bg-amber-600 text-white"
                      : "bg-stone-200 text-stone-400"
                  }`}
                >
                  {step > s.id ? <CheckCircle2 className="h-4 w-4" /> : s.id}
                </div>
                <span
                  className={`hidden sm:block text-xs font-medium ${
                    step === s.id ? "text-stone-900" : "text-stone-400"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`h-px flex-1 ${step > s.id ? "bg-emerald-300" : "bg-stone-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step content */}
        <div className="card p-6">
          {/* Step 1 — Property details */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-stone-900">Property details</h2>

              <div>
                <label className="label">Property type</label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {PROPERTY_TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setForm((f) => ({ ...f, propertyType: t }))}
                      className={`rounded-xl border-2 py-3 text-sm font-semibold transition-all ${
                        form.propertyType === t
                          ? "border-amber-500 bg-amber-50 text-amber-700"
                          : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Property size (sqft)</label>
                <input
                  type="number"
                  placeholder="e.g. 1000"
                  value={form.propertySize}
                  onChange={(e) => setForm((f) => ({ ...f, propertySize: e.target.value }))}
                  className="input-field"
                />
                <p className="mt-1.5 text-xs text-stone-400">
                  Approximate is fine — helps designers quote accurately.
                </p>
              </div>

              <div>
                <label className="label">Budget range</label>
                <div className="grid gap-2">
                  {BUDGET_RANGES.map((b) => (
                    <button
                      key={b.label}
                      onClick={() => setForm((f) => ({ ...f, budgetRange: b.label }))}
                      className={`rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all ${
                        form.budgetRange === b.label
                          ? "border-amber-500 bg-amber-50 text-amber-700"
                          : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex items-start gap-1.5 text-xs text-stone-400">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Only the range is shown to designers — your exact budget is never displayed.
                </div>
              </div>
            </div>
          )}

          {/* Step 2 — Scope & style */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-stone-900">Renovation scope & preferences</h2>

              <div>
                <label className="label">Renovation scope <span className="text-stone-400 font-normal">(select all that apply)</span></label>
                <div className="flex flex-wrap gap-2">
                  {SCOPES.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleMulti("renovationScope", s)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        form.renovationScope.includes(s)
                          ? "border-amber-500 bg-amber-50 text-amber-700"
                          : "border-stone-200 bg-white text-stone-500 hover:border-stone-300"
                      }`}
                    >
                      {form.renovationScope.includes(s) && (
                        <CheckCircle2 className="mr-1 inline h-3 w-3" />
                      )}
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Preferred design style <span className="text-stone-400 font-normal">(select up to 3)</span></label>
                <div className="flex flex-wrap gap-2">
                  {STYLES.map((s) => (
                    <button
                      key={s}
                      disabled={form.preferredStyles.length >= 3 && !form.preferredStyles.includes(s)}
                      onClick={() => toggleMulti("preferredStyles", s)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all disabled:opacity-40 ${
                        form.preferredStyles.includes(s)
                          ? "border-amber-500 bg-amber-50 text-amber-700"
                          : "border-stone-200 bg-white text-stone-500 hover:border-stone-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Preferred timeline</label>
                <div className="grid gap-2">
                  {TIMELINES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setForm((f) => ({ ...f, timeline: t }))}
                      className={`rounded-xl border-2 px-4 py-2.5 text-left text-sm font-medium transition-all ${
                        form.timeline === t
                          ? "border-amber-500 bg-amber-50 text-amber-700"
                          : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Special requirements <span className="text-stone-400 font-normal">(optional)</span></label>
                <textarea
                  rows={4}
                  placeholder="e.g. Child-safe materials, pet-friendly flooring, smart home integration, accessibility needs…"
                  value={form.specialRequirements}
                  onChange={(e) => setForm((f) => ({ ...f, specialRequirements: e.target.value }))}
                  className="input-field resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 3 — Floor plans */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-stone-900">Upload floor plans</h2>
                <p className="mt-1 text-sm text-stone-400">
                  Upload your floor plan images, PDFs, or screenshots. Max 6 files.
                </p>
              </div>

              <div
                {...getRootProps()}
                className={`rounded-2xl border-2 border-dashed p-10 text-center transition-all cursor-pointer ${
                  isDragActive
                    ? "border-amber-400 bg-amber-50"
                    : "border-stone-200 bg-stone-50 hover:border-amber-300 hover:bg-amber-50/50"
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="mx-auto mb-3 h-10 w-10 text-stone-300" />
                <p className="text-sm font-medium text-stone-600">
                  {isDragActive ? "Drop files here…" : "Drag & drop files here"}
                </p>
                <p className="mt-1 text-xs text-stone-400">or click to browse</p>
                <p className="mt-2 text-xs text-stone-300">
                  Supports JPG, PNG, PDF, HEIC · Max 6 files · 20MB each
                </p>
              </div>

              {/* File previews */}
              {form.files.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {form.files.map((file, i) => (
                    <div key={i} className="relative rounded-xl border border-stone-200 bg-white p-3">
                      <button
                        onClick={() => removeFile(i)}
                        className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-stone-700 text-white hover:bg-stone-900"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      <Image className="mx-auto mb-2 h-8 w-8 text-stone-300" />
                      <p className="truncate text-center text-xs text-stone-500">{file.name}</p>
                      <p className="text-center text-xs text-stone-300">
                        {(file.size / 1024 / 1024).toFixed(1)} MB
                      </p>
                    </div>
                  ))}
                  {form.files.length < 6 && (
                    <button
                      onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}
                      className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-200 p-3 text-stone-300 hover:border-amber-300 hover:text-amber-400 transition-colors"
                    >
                      <Plus className="h-6 w-6" />
                      <span className="mt-1 text-xs">Add more</span>
                    </button>
                  )}
                </div>
              )}

              <div className="rounded-xl bg-amber-50 p-3.5 text-xs text-amber-700">
                <strong>Privacy note:</strong> Floor plans help designers quote accurately. No
                personal information should be visible in your uploaded files — please blur or crop
                out any names, phone numbers, or addresses before uploading.
              </div>
            </div>
          )}

          {/* Step 4 — Review */}
          {step === 4 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-stone-900">Review your request</h2>
              <p className="text-sm text-stone-500">
                Your request will be assigned an anonymous ID. Designers will only see the
                information below.
              </p>

              {[
                { label: "Property type", value: form.propertyType },
                { label: "Property size", value: `${form.propertySize} sqft` },
                { label: "Budget range", value: form.budgetRange },
                { label: "Preferred styles", value: form.preferredStyles.join(", ") || "Not specified" },
                { label: "Renovation scope", value: form.renovationScope.join(", ") || "Not specified" },
                { label: "Timeline", value: form.timeline },
                { label: "Floor plans", value: `${form.files.length} file(s) uploaded` },
                {
                  label: "Special requirements",
                  value: form.specialRequirements || "None",
                },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-0.5 border-b border-stone-100 pb-3 last:border-0 last:pb-0">
                  <span className="text-xs font-medium text-stone-400 uppercase tracking-wide">{label}</span>
                  <span className="text-sm text-stone-900">{value}</span>
                </div>
              ))}

              <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 mb-1">
                  <EyeOff className="h-4 w-4" /> What designers will NOT see
                </div>
                <ul className="space-y-1 text-xs text-emerald-600">
                  {["Your name or email", "Your phone number", "Your unit number or address", "Any other personal details"].map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3 w-3" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-6 flex justify-between gap-3">
          <button
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1}
            className="btn-secondary disabled:opacity-0"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>

          {step < 4 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext}
              className="btn-primary disabled:opacity-40"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="btn-primary"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
                </>
              ) : (
                <>
                  Submit request <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

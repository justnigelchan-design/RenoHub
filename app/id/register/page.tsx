"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Home,
  Loader2,
  Shield,
  Upload,
} from "lucide-react";
import { STYLES } from "@/lib/mock-data";

const STEPS = [
  { id: 1, label: "Business info" },
  { id: 2, label: "Expertise" },
  { id: 3, label: "Portfolio" },
  { id: 4, label: "Submit" },
];

const CERTIFICATIONS = [
  "NIDRA Certified",
  "BCA Green Mark",
  "HDB Registered Contractor",
  "CaseTrust Accredited",
  "RCMA Member",
];

export default function IDRegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    companyName: "",
    uen: "",
    contactName: "",
    email: "",
    phone: "",
    yearsExperience: "",
    projectsCompleted: "",
    specialties: [] as string[],
    certifications: [] as string[],
    bio: "",
    portfolioLinks: ["", "", ""],
    termsAccepted: false,
  });

  const toggleArr = (key: "specialties" | "certifications", val: string) =>
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(val) ? f[key].filter((v) => v !== val) : [...f[key], val],
    }));

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col">
        <div className="border-b border-stone-100 bg-white px-4 py-4">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600">
              <Home className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-stone-900">Reno<span className="text-amber-600">Hub</span></span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-4 py-16">
          <div className="w-full max-w-md text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-sky-50 border-4 border-sky-100">
              <CheckCircle2 className="h-10 w-10 text-sky-500" />
            </div>
            <h1 className="mb-3 text-2xl font-bold text-stone-900">Application submitted!</h1>
            <p className="mb-2 text-stone-500">Your studio profile is under review.</p>
            <p className="mb-8 text-sm text-stone-400">
              Our team will review your application within 1–2 business days. You&apos;ll receive a magic
              link email once approved.
            </p>
            <div className="card p-5 mb-6 text-left space-y-3">
              {[
                { icon: Clock, text: "Review takes 1–2 business days", color: "text-amber-500" },
                { icon: Shield, text: "We verify UEN and company details", color: "text-sky-500" },
                { icon: Award, text: "Approved studios get verified badge", color: "text-emerald-500" },
              ].map(({ icon: Icon, text, color }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon className={`h-4 w-4 ${color}`} />
                  <span className="text-sm text-stone-600">{text}</span>
                </div>
              ))}
            </div>
            <Link href="/" className="btn-secondary">Back to homepage</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="border-b border-stone-100 bg-white px-4 py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600">
              <Home className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-stone-900">Reno<span className="text-amber-600">Hub</span></span>
          </Link>
          <Link href="/" className="btn-ghost flex items-center gap-1.5 text-sm">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-stone-900">Apply as an Interior Designer</h1>
          <p className="mt-2 text-sm text-stone-500">
            Join Singapore&apos;s privacy-first renovation marketplace. Reach serious homeowners without cold-calling.
          </p>
        </div>

        {/* Step progress */}
        <div className="mb-8 flex items-center gap-2">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2 flex-1">
              <div className="flex items-center gap-2">
                <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all ${
                  step > s.id ? "bg-sky-500 text-white" : step === s.id ? "bg-sky-600 text-white" : "bg-stone-200 text-stone-400"
                }`}>
                  {step > s.id ? <CheckCircle2 className="h-4 w-4" /> : s.id}
                </div>
                <span className={`hidden sm:block text-xs font-medium ${step === s.id ? "text-stone-900" : "text-stone-400"}`}>
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && <div className={`h-px flex-1 ${step > s.id ? "bg-sky-300" : "bg-stone-200"}`} />}
            </div>
          ))}
        </div>

        <div className="card p-6">
          {/* Step 1: Business info */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-stone-900">Business information</h2>
              {[
                { label: "Company / Studio name", key: "companyName", placeholder: "e.g. Atelier Studio Pte Ltd" },
                { label: "UEN (Unique Entity Number)", key: "uen", placeholder: "e.g. 202312345A" },
                { label: "Your name", key: "contactName", placeholder: "Full name" },
                { label: "Business email", key: "email", placeholder: "studio@yourfirm.com", type: "email" },
                { label: "Business phone", key: "phone", placeholder: "+65 9xxx xxxx", type: "tel" },
              ].map(({ label, key, placeholder, type = "text" }) => (
                <div key={key}>
                  <label className="label">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={(form as Record<string, unknown>)[key] as string}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="input-field"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Step 2: Expertise */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-stone-900">Your expertise</h2>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Years in business</label>
                  <input type="number" placeholder="e.g. 8" value={form.yearsExperience} onChange={(e) => setForm((f) => ({ ...f, yearsExperience: e.target.value }))} className="input-field" />
                </div>
                <div>
                  <label className="label">Projects completed</label>
                  <input type="number" placeholder="e.g. 120" value={form.projectsCompleted} onChange={(e) => setForm((f) => ({ ...f, projectsCompleted: e.target.value }))} className="input-field" />
                </div>
              </div>

              <div>
                <label className="label">Design specialties <span className="text-stone-400 font-normal">(select all that apply)</span></label>
                <div className="flex flex-wrap gap-2">
                  {STYLES.map((s) => (
                    <button key={s} onClick={() => toggleArr("specialties", s)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        form.specialties.includes(s) ? "border-sky-500 bg-sky-50 text-sky-700" : "border-stone-200 bg-white text-stone-500 hover:border-stone-300"
                      }`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Certifications <span className="text-stone-400 font-normal">(select all that apply)</span></label>
                <div className="flex flex-wrap gap-2">
                  {CERTIFICATIONS.map((c) => (
                    <button key={c} onClick={() => toggleArr("certifications", c)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        form.certifications.includes(c) ? "border-sky-500 bg-sky-50 text-sky-700" : "border-stone-200 bg-white text-stone-500 hover:border-stone-300"
                      }`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Studio bio <span className="text-stone-400 font-normal">(shown to homeowners)</span></label>
                <textarea rows={4} placeholder="Tell homeowners what makes your studio unique…" value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} className="input-field resize-none" />
                <p className="mt-1 text-xs text-stone-400">{form.bio.length}/300 characters</p>
              </div>
            </div>
          )}

          {/* Step 3: Portfolio */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-stone-900">Portfolio</h2>
              <p className="text-sm text-stone-500">Share links to your portfolio or previous work. This helps homeowners evaluate your style.</p>

              <div className="rounded-xl border-2 border-dashed border-stone-200 p-8 text-center cursor-pointer hover:border-sky-300 transition-colors">
                <Upload className="mx-auto mb-3 h-8 w-8 text-stone-300" />
                <p className="text-sm font-medium text-stone-600">Upload portfolio images</p>
                <p className="mt-1 text-xs text-stone-400">JPG, PNG · Max 10 images · 20MB each</p>
                <button className="mt-3 btn-secondary text-xs py-2">Browse files</button>
              </div>

              <div className="space-y-3">
                <label className="label">Portfolio / website links</label>
                {form.portfolioLinks.map((link, i) => (
                  <input key={i} type="url" placeholder={`https://your-portfolio-${i + 1}.com`} value={link}
                    onChange={(e) => setForm((f) => {
                      const links = [...f.portfolioLinks];
                      links[i] = e.target.value;
                      return { ...f, portfolioLinks: links };
                    })} className="input-field" />
                ))}
              </div>

              <div className="rounded-xl bg-sky-50 p-3.5 text-xs text-sky-700">
                <strong>Tip:</strong> Studios with 5+ portfolio images receive 3× more shortlists.
                Add your best work — each image is shown to homeowners browsing quotes.
              </div>
            </div>
          )}

          {/* Step 4: Submit */}
          {step === 4 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-stone-900">Ready to submit</h2>
              <p className="text-sm text-stone-500">Review your application before submitting for admin approval.</p>

              {[
                { label: "Company", value: form.companyName || "—" },
                { label: "UEN", value: form.uen || "—" },
                { label: "Contact", value: form.contactName || "—" },
                { label: "Email", value: form.email || "—" },
                { label: "Experience", value: form.yearsExperience ? `${form.yearsExperience} years · ${form.projectsCompleted} projects` : "—" },
                { label: "Specialties", value: form.specialties.join(", ") || "—" },
                { label: "Certifications", value: form.certifications.join(", ") || "None" },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-4 border-b border-stone-100 pb-2.5 last:border-0">
                  <span className="text-xs font-medium text-stone-400">{label}</span>
                  <span className="text-sm text-stone-900 text-right">{value}</span>
                </div>
              ))}

              <div className="rounded-xl border border-stone-200 p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.termsAccepted} onChange={(e) => setForm((f) => ({ ...f, termsAccepted: e.target.checked }))} className="mt-0.5 h-4 w-4 rounded accent-sky-600" />
                  <span className="text-xs text-stone-500">
                    I agree to RenoHub&apos;s{" "}
                    <Link href="#" className="text-sky-600 hover:underline">Terms of Service</Link> and{" "}
                    <Link href="#" className="text-sky-600 hover:underline">Designer Code of Conduct</Link>.
                    I understand that attempting to bypass the platform (sharing contact details with homeowners
                    before formal acceptance) will result in immediate account suspension.
                  </span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Nav buttons */}
        <div className="mt-6 flex justify-between gap-3">
          <button onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1} className="btn-secondary disabled:opacity-0">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          {step < 4 ? (
            <button onClick={() => setStep((s) => s + 1)} className="btn-primary" style={{ background: "#0284c7" }}>
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={submitting || !form.termsAccepted}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-40 transition-all">
              {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</> : <>Submit application <ArrowRight className="h-4 w-4" /></>}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

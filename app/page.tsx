"use client";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  MessageSquare,
  Search,
  Shield,
  Star,
  TrendingUp,
  Upload,
  Users,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const stats = [
  { label: "Renovation requests", value: "2,400+" },
  { label: "Approved designers", value: "180+" },
  { label: "Avg. quotes per request", value: "5" },
  { label: "Homeowner satisfaction", value: "4.8★" },
];

const howItWorks = [
  {
    step: "01",
    icon: Upload,
    title: "Upload your floor plan",
    description:
      "Share your floor plan, property size, budget range, and preferred styles. Your name, address, and contact details remain completely hidden.",
  },
  {
    step: "02",
    icon: Search,
    title: "Designers find your project",
    description:
      "Verified interior designers browse anonymous renovation requests and submit detailed quotes — with moodboards, timelines, and package breakdowns.",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Compare and shortlist",
    description:
      "Review quotes side by side. Chat with shortlisted designers through our platform. Your identity stays protected throughout.",
  },
  {
    step: "04",
    icon: CheckCircle2,
    title: "Accept and connect",
    description:
      "Once you're ready, accept a quote and pay a platform deposit. Only then do full contact details exchange — securely and officially.",
  },
];

const features = [
  {
    icon: EyeOff,
    title: "Anonymous by default",
    description:
      "Your name, phone, email, and unit number are never shown to designers. Browse and receive quotes in full privacy.",
  },
  {
    icon: Shield,
    title: "Verified designers only",
    description:
      "Every interior designer is reviewed and approved by our admin team before they can access projects or submit quotes.",
  },
  {
    icon: MessageSquare,
    title: "Safe in-platform chat",
    description:
      "All communication happens in our platform. Contact sharing is automatically blocked. No bypassing.",
  },
  {
    icon: Users,
    title: "Partner collaboration",
    description:
      "Invite your partner or family member to review quotes and chat together — without sharing extra contact details.",
  },
  {
    icon: TrendingUp,
    title: "Side-by-side comparison",
    description:
      "Compare quotes across price, timeline, scope, warranty, and designer rating in one clean view.",
  },
  {
    icon: Lock,
    title: "Deposit protection",
    description:
      "Platform deposit held securely. Released to designer only after renovation begins. Full refund if designer cancels.",
  },
];

const testimonials = [
  {
    name: "Sarah & Marcus",
    property: "5-Room HDB, Bishan",
    quote:
      "We were nervous about cold-calling designers. RenoHub let us receive 6 quotes without anyone knowing who we were. The comparison tool made the decision so much easier.",
    rating: 5,
    avatar: "SM",
  },
  {
    name: "Priya T.",
    property: "Condo, Tanjong Pagar",
    quote:
      "My partner lives overseas so we tagged each other and reviewed quotes together. The chat was clean and nothing felt pushy. We found our designer in 2 weeks.",
    rating: 5,
    avatar: "PT",
  },
  {
    name: "Wei Liang",
    property: "Landed, Serangoon",
    quote:
      "I liked that my budget range was visible but my actual number wasn't. Got very targeted proposals that respected our ceiling.",
    rating: 5,
    avatar: "WL",
  },
];

const forIDs = [
  "Access verified renovation leads from serious homeowners",
  "No cold-calling — homeowners come to you",
  "Submit moodboards and concept pitches, not just numbers",
  "Build your RenoHub portfolio with verified client reviews",
  "Direct shortlisting notifications — no agency middleman",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar role="guest" />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 px-4 py-24 sm:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-amber-400 blur-3xl" />
          <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-amber-600 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-300">
            <Zap className="h-3.5 w-3.5" />
            Singapore&apos;s first anonymous renovation marketplace
          </div>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Get renovation quotes
            <br />
            <span className="text-amber-400">without revealing who you are</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-stone-300">
            Upload your floor plan. Receive detailed quotes from Singapore&apos;s top
            interior designers. Compare, chat, and decide — your name, address, and
            contact details stay completely private.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/auth/login?register=true"
              className="btn-primary gap-2 px-7 py-3.5 text-base shadow-lg shadow-amber-900/30"
            >
              Start for free <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/#how-it-works" className="flex items-center gap-2 text-sm font-medium text-stone-300 hover:text-white transition-colors">
              How it works <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="mt-0.5 text-xs text-stone-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-stone-50 px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-stone-900">How RenoHub works</h2>
            <p className="mt-3 text-stone-500">Four steps from floor plan to your dream home</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item) => (
              <div key={item.step} className="relative">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-600">
                    <item.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-3xl font-black text-stone-100">{item.step}</span>
                </div>
                <h3 className="mb-2 text-base font-semibold text-stone-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-stone-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-stone-900">Built for privacy and trust</h2>
            <p className="mt-3 text-stone-500">
              Every feature is designed to keep you in control
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-stone-100 p-6 hover:border-amber-200 hover:shadow-md transition-all">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
                  <f.icon className="h-5 w-5 text-amber-600" />
                </div>
                <h3 className="mb-2 text-sm font-semibold text-stone-900">{f.title}</h3>
                <p className="text-sm leading-relaxed text-stone-500">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-stone-50 px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-stone-900">Loved by Singapore homeowners</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-6">
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-stone-600">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-stone-900">{t.name}</div>
                    <div className="text-xs text-stone-400">{t.property}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For IDs section */}
      <section id="for-ids" className="bg-white px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
                For Interior Designers
              </div>
              <h2 className="mb-4 text-3xl font-bold text-stone-900">
                Grow your renovation business on RenoHub
              </h2>
              <p className="mb-6 text-stone-500">
                Access a stream of qualified renovation leads without cold-calling or
                agency commissions. Build your reputation and let your portfolio speak
                for itself.
              </p>
              <ul className="mb-8 space-y-3">
                {forIDs.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-stone-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/id/register" className="btn-secondary">
                Apply as a designer <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Avg. response time", value: "2 days" },
                { label: "Shortlist rate", value: "62%" },
                { label: "Avg. project value", value: "S$65K" },
                { label: "Repeat clients", value: "41%" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-stone-100 p-5 text-center">
                  <div className="text-2xl font-bold text-stone-900">{s.value}</div>
                  <div className="mt-1 text-xs text-stone-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber-600 px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">
            Ready to find your perfect designer?
          </h2>
          <p className="mb-8 text-amber-100">
            Create your first renovation request in under 5 minutes. No personal
            details shared until you&apos;re ready.
          </p>
          <Link
            href="/auth/login?register=true"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-amber-700 shadow-lg transition-all hover:bg-amber-50"
          >
            Get started — it&apos;s free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-100 bg-white px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-600">
                <span className="text-xs font-bold text-white">R</span>
              </div>
              <span className="font-bold text-stone-900">RenoHub</span>
              <span className="text-xs text-stone-400 ml-1">Singapore</span>
            </div>
            <div className="flex gap-6 text-xs text-stone-400">
              <Link href="#" className="hover:text-stone-600">Privacy Policy</Link>
              <Link href="#" className="hover:text-stone-600">Terms of Service</Link>
              <Link href="#" className="hover:text-stone-600">Contact</Link>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-stone-400">
            © 2024 RenoHub Pte. Ltd. · Registered in Singapore · UEN 202412345Z
          </p>
        </div>
      </footer>
    </div>
  );
}

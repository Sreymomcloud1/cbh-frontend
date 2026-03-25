"use client";
import React from "react";
import Link from "next/link";
import {
  Target, Users, Globe, TrendingUp, ArrowRight,
  Linkedin, Twitter, Mail, Building2, Award, Heart
} from "lucide-react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { avatarColor, cn } from "@/lib/utils";

const FOUNDERS = [
  {
    initials: "SK",
    name: "Sophea Keo",
    title: "Co-Founder & CEO",
    bio: "Sophea is a serial entrepreneur and former investment banker with 12 years of experience across Southeast Asia. Before founding CBH, she led the startup programs at a leading Cambodian VC firm, connecting over 80 early-stage companies with capital. She holds an MBA from INSEAD and is passionate about building the infrastructure Cambodia's next generation of founders needs to compete on the global stage.",
    linkedin: "#",
    twitter: "#",
    email: "sophea@cbh.com",
    bg: "bg-orange-100 text-orange-700",
    facts: ["Ex-Goldman Sachs Southeast Asia", "Led 80+ startup investments", "Forbes 30 Under 30 Asia 2022"],
  },
  {
    initials: "DR",
    name: "Dara Ros",
    title: "Co-Founder & CTO",
    bio: "Dara is a software engineer and product leader who previously built fintech infrastructure at Grab and Wave Money. He has deep expertise in building scalable platforms for emerging markets and speaks regularly at tech conferences across ASEAN on topics ranging from financial inclusion to startup ecosystems. He studied Computer Science at the Royal University of Phnom Penh and later received a Master's in HCI from Carnegie Mellon.",
    linkedin: "#",
    twitter: "#",
    email: "dara@cbh.com",
    bg: "bg-blue-100 text-blue-700",
    facts: ["Ex-Grab & Wave Money", "Keynote speaker at ASEAN Tech Summit", "Open-source contributor with 8k+ GitHub stars"],
  },
];

const STATS = [
  { label: "Startups Listed", value: "200+", icon: Building2 },
  { label: "Countries Reached", value: "24", icon: Globe },
  { label: "Connections Made", value: "500+", icon: Users },
  { label: "Success Stories", value: "80+", icon: Award },
];

const VALUES = [
  {
    title: "Trust First",
    desc: "Every startup on CBH is manually reviewed. We verify documents, check legitimacy, and only award the verified badge when standards are met.",
    icon: Award,
    color: "text-amber-600 bg-amber-50 border-amber-200",
  },
  {
    title: "Impact Over Volume",
    desc: "We prioritize quality connections over quantity. A meaningful introduction between a startup and an investor is worth more than a thousand empty page views.",
    icon: Target,
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
  },
  {
    title: "Cambodia First",
    desc: "We are proud Cambodians building for Cambodia. Our platform celebrates local ingenuity and helps Cambodian founders compete on the world stage.",
    icon: Heart,
    color: "text-rose-600 bg-rose-50 border-rose-200",
  },
  {
    title: "Growth Mindset",
    desc: "We are constantly iterating, listening to our community, and building features that unlock the next stage of growth for every startup on the platform.",
    icon: TrendingUp,
    color: "text-blue-600 bg-blue-50 border-blue-200",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>

        {/* ── Hero ───────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-stone-900 px-4 py-24 lg:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#c84b0020_0%,_transparent_60%)]" />
          <div className="relative mx-auto max-w-4xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-stone-700 bg-stone-800 px-4 py-1.5 text-xs font-medium text-stone-300">
              <Building2 size={12} className="text-[var(--primary)]" /> Founded in Phnom Penh, Cambodia
            </div>
            <h1 className="font-heading mb-5 text-4xl font-bold text-white md:text-5xl">
              Building the Bridge Between Cambodian{" "}
              <span className="text-[var(--primary)]">Ambition</span> and Global Opportunity
            </h1>
            <p className="mx-auto max-w-2xl text-base text-stone-400 md:text-lg">
              Cambodia Business Hub is the country's premier B2B platform for verified startups, connecting founders with
              investors, collaborators, and customers across Southeast Asia and beyond.
            </p>
          </div>
        </section>

        {/* ── Stats ─────────────────────────────────────────────────────────── */}
        <section className="border-b border-[var(--border)] bg-white px-4 py-12">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map(s => (
              <div key={s.label} className="flex flex-col items-center text-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                  <s.icon size={18} />
                </div>
                <p className="font-heading text-3xl font-bold">{s.value}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Mission ───────────────────────────────────────────────────────── */}
        <section className="px-4 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              {/* Text */}
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">Our Mission</p>
                <h2 className="font-heading mb-5 text-3xl font-bold">
                  Cambodia's startup ecosystem deserves a world-class platform
                </h2>
                <p className="mb-4 text-[var(--muted-foreground)] leading-relaxed">
                  We founded CBH in 2023 after watching talented Cambodian founders struggle to connect with the right
                  partners — not because they lacked ambition or ideas, but because the infrastructure didn't exist. Investors
                  couldn't find verified, trustworthy profiles. Founders had no credible place to showcase their work.
                </p>
                <p className="mb-6 text-[var(--muted-foreground)] leading-relaxed">
                  CBH changes that. By combining rigorous verification, a clean discovery experience, and a direct
                  messaging system, we ensure that every connection made on the platform is meaningful — and every startup
                  listed has been vetted by our team.
                </p>
                <Link
                  href="/startups"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors"
                >
                  Explore Our Startups <ArrowRight size={15} />
                </Link>
              </div>
              {/* Visual cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Year Founded", value: "2023", sub: "Phnom Penh, Cambodia" },
                  { label: "Verification Rate", value: "100%", sub: "Every profile reviewed" },
                  { label: "Avg. Time to First Connection", value: "< 7 days", sub: "For verified startups" },
                  { label: "Industries Covered", value: "8+", sub: "And growing monthly" },
                ].map(card => (
                  <div key={card.label} className="rounded-xl border border-[var(--border)] bg-white p-5">
                    <p className="font-heading text-2xl font-bold text-[var(--primary)] mb-1">{card.value}</p>
                    <p className="text-xs font-semibold mb-0.5">{card.label}</p>
                    <p className="text-[11px] text-[var(--muted-foreground)]">{card.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Values ────────────────────────────────────────────────────────── */}
        <section className="bg-[var(--muted)] px-4 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">What We Stand For</p>
              <h2 className="font-heading text-3xl font-bold">Our Core Values</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {VALUES.map(v => (
                <div key={v.title} className={cn("rounded-xl border p-6", v.color)}>
                  <v.icon size={22} className="mb-3" />
                  <h3 className="font-heading mb-2 font-semibold">{v.title}</h3>
                  <p className="text-xs leading-relaxed opacity-80">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Founders ──────────────────────────────────────────────────────── */}
        <section className="px-4 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">The Team</p>
              <h2 className="font-heading text-3xl font-bold">Meet the Founders</h2>
              <p className="mt-3 text-[var(--muted-foreground)]">Two Cambodians on a mission to put their country on the global startup map.</p>
            </div>

            <div className="grid gap-10 lg:grid-cols-2">
              {FOUNDERS.map(f => (
                <div key={f.name} className="rounded-2xl border border-[var(--border)] bg-white overflow-hidden">
                  {/* Founder header */}
                  <div className="flex items-start gap-5 p-8 pb-6 border-b border-[var(--border)]">
                    {/* Avatar placeholder — styled initials as stand-in for real photo */}
                    <div className={cn(
                      "flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold shadow-sm",
                      f.bg
                    )}>
                      {f.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading text-xl font-bold">{f.name}</h3>
                      <p className="text-sm text-[var(--primary)] font-semibold mb-3">{f.title}</p>
                      {/* Social links */}
                      <div className="flex gap-3">
                        <a href={f.linkedin} className="flex items-center justify-center h-7 w-7 rounded-lg border border-[var(--border)] hover:bg-[var(--muted)] transition-colors" aria-label="LinkedIn">
                          <Linkedin size={13} />
                        </a>
                        <a href={f.twitter} className="flex items-center justify-center h-7 w-7 rounded-lg border border-[var(--border)] hover:bg-[var(--muted)] transition-colors" aria-label="Twitter">
                          <Twitter size={13} />
                        </a>
                        <a href={`mailto:${f.email}`} className="flex items-center justify-center h-7 w-7 rounded-lg border border-[var(--border)] hover:bg-[var(--muted)] transition-colors" aria-label="Email">
                          <Mail size={13} />
                        </a>
                      </div>
                    </div>
                  </div>
                  {/* Bio */}
                  <div className="p-8 pt-6">
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-5">{f.bio}</p>
                    {/* Quick facts */}
                    <div className="flex flex-col gap-2">
                      {f.facts.map(fact => (
                        <div key={fact} className="flex items-center gap-2.5 text-xs text-[var(--muted-foreground)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)] shrink-0" />
                          {fact}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────────── */}
        <section className="bg-stone-900 px-4 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading mb-4 text-3xl font-bold text-white">
              Ready to join Cambodia's fastest-growing startup network?
            </h2>
            <p className="mb-8 text-stone-400">
              Whether you're a founder looking for investors, or an investor searching for your next opportunity — CBH is your platform.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/dashboard/register"
                className="rounded-xl bg-[var(--primary)] px-7 py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors">
                Register Your Startup
              </Link>
              <Link href="/contact"
                className="rounded-xl border border-stone-700 px-7 py-3 text-sm font-semibold text-stone-300 hover:bg-stone-800 transition-colors">
                Get in Touch
              </Link>
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}

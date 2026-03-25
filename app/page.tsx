"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Monitor, UtensilsCrossed, GraduationCap,
  Landmark, ShoppingBag, Heart, Sprout, Building2,
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { HeroSection, FeaturedStartups, PricingSection } from "@/components/home";
import { Avatar } from "@/components/ui/Avatar";
import { startupService } from "@/services/startupService";
import { TESTIMONIALS, CATEGORIES } from "@/data";
import { cn, avatarColor } from "@/lib/utils";
import type { Startup } from "@/types";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Monitor, UtensilsCrossed, GraduationCap, Landmark, ShoppingBag, Heart, Sprout, Building2,
};

const HOW_IT_WORKS = [
  { step: "01", title: "Create Your Profile",   desc: "Register your startup or business. Fill in your industry, services, team and funding stage." },
  { step: "02", title: "Get Verified",           desc: "Submit your documents for review. A verified badge increases trust and visibility on the platform." },
  { step: "03", title: "Receive Connections",    desc: "Investors, collaborators, and customers find your profile and send requests directly to you." },
];

export default function HomePage() {
  const [featured, setFeatured] = useState<Startup[]>([]);

  useEffect(() => {
    const params = new URLSearchParams({ limit: "3", verified: "true" });
    startupService.list(params).then((res) => {
      const items = Array.isArray(res.data) ? res.data : (res as any).data ?? [];
      setFeatured(items.slice(0, 3));
    }).catch(() => {});
  }, []);

  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />

        {/* How It Works */}
        <section className="px-4 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className="font-heading mb-3 text-2xl font-bold md:text-3xl">How It Works</h2>
              <p className="text-[var(--muted-foreground)]">Get connected in three simple steps</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((card) => (
                <div key={card.step} className="rounded-xl border border-[var(--border)] bg-white p-7">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary)]/10 font-heading text-sm font-bold text-[var(--primary)]">
                    {card.step}
                  </div>
                  <h3 className="font-heading mb-2 font-semibold">{card.title}</h3>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FeaturedStartups startups={featured} />

        {/* Browse by Industry */}
        <section className="px-4 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <h2 className="font-heading mb-3 text-2xl font-bold md:text-3xl">Browse by Industry</h2>
              <p className="text-[var(--muted-foreground)]">Find startups in your sector of interest</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {CATEGORIES.map((cat) => {
                const Icon = ICON_MAP[cat.icon] ?? Building2;
                return (
                  <Link key={cat.name} href={`/startups?industry=${encodeURIComponent(cat.name)}`}
                    className="flex flex-col items-center gap-2 rounded-xl border border-[var(--border)] bg-white p-4 text-center hover:border-orange-200 hover:shadow-sm transition-all group">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--muted)] text-[var(--primary)] group-hover:bg-[var(--primary)]/10 transition-colors">
                      <Icon size={18} />
                    </div>
                    <p className="text-xs font-medium leading-tight">{cat.name}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-[var(--muted)] px-4 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <h2 className="font-heading mb-3 text-2xl font-bold md:text-3xl">Trusted by Founders & Investors</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="rounded-xl border border-[var(--border)] bg-white p-7">
                  <p className="mb-5 text-sm text-[var(--muted-foreground)] leading-relaxed italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <Avatar initials={t.avatar} size="md" />
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PricingSection />

        {/* CTA */}
        <section className="bg-[var(--primary)] px-4 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading mb-4 text-3xl font-bold text-white md:text-4xl">Ready to grow your business?</h2>
            <p className="mb-8 text-orange-100">Join hundreds of Cambodian startups already connecting with global opportunities.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/dashboard/register" className="rounded-xl bg-white px-7 py-3 text-sm font-semibold text-[var(--primary)] hover:bg-orange-50 transition-colors">Register Startup</Link>
              <Link href="/customer/register" className="rounded-xl border border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors">Investor / Customer</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

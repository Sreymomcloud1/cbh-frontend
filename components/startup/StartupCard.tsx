// components/startup/StartupCard.tsx
// Verification badge comes entirely from backend data — no hardcoded logic.
// verified=true (Approved) → green badge
// verified=false (Pending) → amber "Pending Review" badge

import Link from "next/link";
import { BadgeCheck, MapPin, Clock } from "lucide-react";
import { avatarColor, cn, truncate } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import type { Startup } from "@/types";

interface StartupCardProps {
  startup: Startup;
}

export function StartupCard({ startup }: StartupCardProps) {
  const href = `/startups/${startup.slug ?? startup.id}`;

  return (
    <Link
      href={href}
      className="group flex flex-col rounded-xl border border-[var(--border)] bg-white p-5 transition-all hover:border-orange-200 hover:shadow-md"
    >
      <div className="flex items-start gap-3 mb-3">
        <Avatar initials={startup.logo} size="lg" shape="rounded" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-heading font-semibold text-sm group-hover:text-[var(--primary)] transition-colors truncate">
              {startup.name}
            </h3>
            {/* BadgeCheck shown ONLY when backend says verified=true (Approved) */}
            {startup.verified && (
              <BadgeCheck size={13} className="shrink-0 text-emerald-500" />
            )}
          </div>
          <div className="flex items-center gap-1 text-[11px] text-[var(--muted-foreground)]">
            <MapPin size={9} />
            {startup.location}
          </div>
        </div>
      </div>

      <p className="flex-1 text-xs text-[var(--muted-foreground)] leading-relaxed mb-4">
        {truncate(startup.tagline, 80)}
      </p>

      <div className="flex flex-wrap gap-1.5">
        <span className="rounded-md border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
          {startup.industry}
        </span>
        <span className="rounded-md bg-[var(--muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
          {startup.fundingStage}
        </span>

        {/* Status badge — driven entirely by backend verified field */}
        {startup.verified ? (
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
            ✓ Verified
          </span>
        ) : (
          <span className="flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
            <Clock size={9} /> Pending Review
          </span>
        )}
      </div>
    </Link>
  );
}

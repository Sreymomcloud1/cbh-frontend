"use client";
import { Toggle } from "@/components/ui/Toggle";
import { cn } from "@/lib/utils";
import { INDUSTRIES, FUNDING_STAGES } from "@/data";

interface StartupFiltersProps {
  industries: string[];
  stages: string[];
  verifiedOnly: boolean;
  onToggleIndustry: (v: string) => void;
  onToggleStage: (v: string) => void;
  onToggleVerified: () => void;
}

export function StartupFilters({
  industries, stages, verifiedOnly,
  onToggleIndustry, onToggleStage, onToggleVerified,
}: StartupFiltersProps) {
  return (
    <div className="flex flex-col gap-6">
      <Toggle checked={verifiedOnly} onChange={onToggleVerified} label="Verified Only" />

      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
          Industry
        </h4>
        <div className="flex flex-col gap-2">
          {INDUSTRIES.map((ind) => (
            <label
              key={ind}
              onClick={() => onToggleIndustry(ind)}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <div
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                  industries.includes(ind)
                    ? "border-[var(--primary)] bg-[var(--primary)]"
                    : "border-stone-300 bg-white"
                )}
              >
                {industries.includes(ind) && (
                  <svg viewBox="0 0 10 8" className="h-2.5 w-2.5">
                    <path d="M1 4l3 3 5-6" strokeWidth="1.5" stroke="white" fill="none" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span className="text-sm">{ind}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
          Funding Stage
        </h4>
        <div className="flex flex-col gap-2">
          {FUNDING_STAGES.map((stage) => (
            <label
              key={stage}
              onClick={() => onToggleStage(stage)}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <div
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                  stages.includes(stage)
                    ? "border-[var(--primary)] bg-[var(--primary)]"
                    : "border-stone-300 bg-white"
                )}
              >
                {stages.includes(stage) && (
                  <svg viewBox="0 0 10 8" className="h-2.5 w-2.5">
                    <path d="M1 4l3 3 5-6" strokeWidth="1.5" stroke="white" fill="none" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span className="text-sm">{stage}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

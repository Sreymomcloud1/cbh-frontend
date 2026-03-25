"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { StartupCard, StartupFilters } from "@/components/startup";
import { PageSpinner } from "@/components/ui/Spinner";
import { startupService } from "@/services/startupService";
import { useDebounce } from "@/hooks/useDebounce";
import { INDUSTRIES, FUNDING_STAGES } from "@/data";
import type { Startup } from "@/types";

interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export default function StartupsPage() {
  return (
    <Suspense fallback={<PageSpinner />}>
      <StartupsInner />
    </Suspense>
  );
}

function StartupsInner() {
  const searchParams    = useSearchParams();
  const initialIndustry = searchParams.get("industry") ?? "";

  const [startups, setStartups]         = useState<Startup[]>([]);
  const [allFetched, setAllFetched]     = useState<Startup[]>([]);
  const [pagination, setPagination]     = useState<PaginationMeta | null>(null);
  const [loading, setLoading]           = useState(true);
  const [search, setSearch]             = useState("");
  const [industries, setIndustries]     = useState<string[]>(initialIndustry ? [initialIndustry] : []);
  const [stages, setStages]             = useState<string[]>([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [showFilters, setShowFilters]   = useState(false);
  const [page, setPage]                 = useState(1);
  const [error, setError]               = useState("");

  const debouncedSearch = useDebounce(search, 300);

  const applyClientFilters = useCallback(
    (items: Startup[]) =>
      items.filter((s) => {
        const iMatch = industries.length === 0 || industries.includes(s.industry);
        const sMatch = stages.length === 0 || stages.includes(s.fundingStage);
        const vMatch = !verifiedOnly || s.verified === true;
        return iMatch && sMatch && vMatch;
      }),
    [industries, stages, verifiedOnly]
  );

  const fetchStartups = useCallback(async () => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", "20");
    if (debouncedSearch)         params.set("search", debouncedSearch);
    if (industries.length === 1) params.set("industry", industries[0]!);
    if (stages.length === 1)     params.set("fundingStage", stages[0]!);

    try {
      const res = await startupService.list(params);
      const items: Startup[] = Array.isArray(res.data) ? res.data : [];
      setAllFetched(items);
      setStartups(applyClientFilters(items));
      setPagination((res as any).pagination ?? null);
    } catch {
      setError("Could not load startups. Make sure the backend is running.");
      setStartups([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, industries, stages, page, applyClientFilters]);

  useEffect(() => { fetchStartups(); }, [fetchStartups]);

  useEffect(() => {
    setStartups(applyClientFilters(allFetched));
  }, [verifiedOnly, applyClientFilters, allFetched]);

  function toggle<T>(arr: T[], item: T, set: (v: T[]) => void) {
    setPage(1);
    set(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  }

  function clearAll() {
    setIndustries([]);
    setStages([]);
    setVerifiedOnly(false);
    setSearch("");
    setPage(1);
  }

  const activeFilters = [...industries, ...stages, ...(verifiedOnly ? ["Verified Only"] : [])];

  const FilterPanel = () => (
    <StartupFilters
      industries={industries}
      stages={stages}
      verifiedOnly={verifiedOnly}
      onToggleIndustry={(v) => toggle(industries, v, setIndustries)}
      onToggleStage={(v) => toggle(stages, v, setStages)}
      onToggleVerified={() => setVerifiedOnly((x) => !x)}
    />
  );

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-8">
          <h1 className="font-heading mb-1 text-3xl font-bold">Explore Startups</h1>
          <p className="text-[var(--muted-foreground)]">
            {pagination
              ? `${pagination.total} startup${pagination.total !== 1 ? "s" : ""} in Cambodia's ecosystem`
              : `${startups.length} startup${startups.length !== 1 ? "s" : ""} found`}
          </p>
        </div>

        <div className="mb-4 flex gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full rounded-xl border border-[var(--border)] bg-white py-2.5 pl-9 pr-9 text-sm outline-none focus:border-[var(--primary)] transition-colors"
              placeholder="Search startups, industries, services…"
            />
            {search && (
              <button
                onClick={() => { setSearch(""); setPage(1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters((s) => !s)}
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm font-medium hover:bg-[var(--muted)] transition-colors lg:hidden"
          >
            <SlidersHorizontal size={15} /> Filters
            {activeFilters.length > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white">
                {activeFilters.length}
              </span>
            )}
          </button>
        </div>

        {activeFilters.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {activeFilters.map((f) => (
              <button
                key={f}
                onClick={() => {
                  if (INDUSTRIES.includes(f)) toggle(industries, f, setIndustries);
                  else if (FUNDING_STAGES.includes(f)) toggle(stages, f, setStages);
                  else setVerifiedOnly(false);
                }}
                className="flex items-center gap-1.5 rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-medium text-[var(--primary)] hover:bg-[var(--primary)]/20 transition-colors"
              >
                {f} <X size={10} />
              </button>
            ))}
            <button
              onClick={clearAll}
              className="text-xs text-[var(--muted-foreground)] underline hover:text-[var(--foreground)]"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="flex gap-7">
          <aside className="hidden w-52 shrink-0 lg:block">
            <div className="sticky top-24 rounded-xl border border-[var(--border)] bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-heading text-sm font-semibold">Filters</h3>
                {activeFilters.length > 0 && (
                  <button onClick={clearAll} className="text-xs text-[var(--primary)] hover:underline">
                    Clear
                  </button>
                )}
              </div>
              <FilterPanel />
            </div>
          </aside>

          {showFilters && (
            <div className="fixed inset-0 z-50 flex lg:hidden" onClick={() => setShowFilters(false)}>
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <div
                className="relative ml-auto h-full w-72 overflow-y-auto bg-white p-6 shadow-xl animate-slide-in"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-heading font-semibold">Filters</h3>
                  <button onClick={() => setShowFilters(false)} className="rounded-lg p-1.5 hover:bg-[var(--muted)]">
                    <X size={18} />
                  </button>
                </div>
                <FilterPanel />
                <button
                  onClick={() => setShowFilters(false)}
                  className="mt-6 w-full rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white"
                >
                  Show {startups.length} result{startups.length !== 1 ? "s" : ""}
                </button>
              </div>
            </div>
          )}

          <div className="flex-1 min-w-0">
            {error && (
              <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            {loading ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-44 rounded-xl border border-[var(--border)] bg-white animate-pulse" />
                ))}
              </div>
            ) : startups.length === 0 ? (
              <div className="flex flex-col items-center gap-4 rounded-xl border border-[var(--border)] bg-white py-20 text-center">
                <Search size={36} className="text-[var(--muted-foreground)]" />
                <div>
                  <h3 className="font-heading font-semibold mb-1">No startups found</h3>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    Try adjusting your search or removing filters
                  </p>
                </div>
                <button
                  onClick={clearAll}
                  className="rounded-lg bg-[var(--primary)] px-5 py-2 text-sm font-medium text-white"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <p className="mb-4 text-sm text-[var(--muted-foreground)]">
                  Showing <strong className="text-[var(--foreground)]">{startups.length}</strong>
                  {pagination && pagination.total > allFetched.length
                    ? ` of ${pagination.total}`
                    : ""}{" "}
                  results
                </p>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {startups.map((s) => (
                    <StartupCard key={s.id} startup={s} />
                  ))}
                </div>
                {pagination && pagination.totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <button
                      disabled={page === 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[var(--muted)] disabled:opacity-40 transition-colors"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-[var(--muted-foreground)]">
                      Page {page} of {pagination.totalPages}
                    </span>
                    <button
                      disabled={page === pagination.totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[var(--muted)] disabled:opacity-40 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

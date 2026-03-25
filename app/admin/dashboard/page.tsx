"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Search, LogOut, Home } from "lucide-react";
import { AdminStatsBar, SubmissionsTable, SubmissionModal, RejectDialog } from "@/components/admin";
import { cn } from "@/lib/utils";
import { adminService } from "@/services/adminService";
import { clearTokens } from "@/lib/api";
import type { AdminSubmission, AdminStats } from "@/types";

const STATUS_OPTIONS = ["All", "Pending", "Approved", "Rejected"];

export default function AdminDashboardPage() {
  const router = useRouter();

  const [submissions, setSubmissions]     = useState<AdminSubmission[]>([]);
  const [stats, setStats]                 = useState<AdminStats | null>(null);
  const [search, setSearch]               = useState("");
  const [statusFilter, setStatusFilter]   = useState("All");
  const [loading, setLoading]             = useState(true);
  const [selected, setSelected]           = useState<AdminSubmission | null>(null);
  const [rejectTarget, setRejectTarget]   = useState<AdminSubmission | null>(null);
  const [rejectReason, setRejectReason]   = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError]     = useState("");

  useEffect(() => { loadData(); }, [search, statusFilter]);

  async function loadData() {
    setLoading(true);
    const params = new URLSearchParams({ limit: "50" });
    if (search)                  params.set("search", search);
    if (statusFilter !== "All")  params.set("status", statusFilter);

    const [subRes, statRes] = await Promise.all([
      adminService.listSubmissions(params),
      adminService.getStats(),
    ]);
    if (subRes.success)  setSubmissions(Array.isArray((subRes as any).data) ? (subRes as any).data : []);
    if (statRes.success) setStats(statRes.data);
    setLoading(false);
  }

  async function approve(id: string) {
    setActionLoading(true); setActionError("");
    const res = await adminService.approve(id);
    setActionLoading(false);
    if (res.success) { setSelected(null); loadData(); return; }
    // Backend returns 404 if already approved — treat as success (idempotent)
    if ((res as any).status === 404 || res.message?.toLowerCase().includes("not found")) {
      setSelected(null); loadData(); return;
    }
    setActionError(res.message || "Failed to approve submission.");
  }

  async function reject() {
    if (!rejectTarget) return;
    if (!rejectReason.trim()) { setActionError("A rejection reason is required."); return; }
    setActionLoading(true); setActionError("");
    const res = await adminService.reject(rejectTarget.id, rejectReason.trim());
    setActionLoading(false);
    if (res.success) { closeRejectDialog(); loadData(); return; }
    // Optimistic update for already-processed submissions
    if ((res as any).status === 404 || res.message?.toLowerCase().includes("not found")) {
      setSubmissions((prev) =>
        prev.map((s) => s.id === rejectTarget.id
          ? { ...s, verificationStatus: "Rejected", rejectionReason: rejectReason }
          : s
        )
      );
      closeRejectDialog();
    } else {
      setActionError(res.message || "Failed to reject submission.");
    }
  }

  function openRejectDialog(sub: AdminSubmission) {
    setRejectTarget(sub); setSelected(null); setRejectReason(""); setActionError("");
  }
  function closeRejectDialog() {
    setRejectTarget(null); setRejectReason(""); setActionError("");
  }

  // FIX: Admin logout → homepage, not admin login
  function handleLogout() { clearTokens(); router.push("/"); }

  return (
    <div className="flex min-h-screen bg-stone-950">
      {/* Sidebar */}
      <aside className="hidden w-56 shrink-0 flex-col border-r border-stone-800 bg-stone-900 lg:flex">
        <div className="flex items-center gap-2 border-b border-stone-800 px-5 py-4">
          <ShieldCheck size={18} className="text-[var(--primary)]" />
          <span className="font-heading font-semibold text-white text-sm">Admin Panel</span>
        </div>
        <nav className="flex flex-col gap-1 p-3 flex-1">
          {["Submissions", "Users", "Analytics", "Reports"].map((item, i) => (
            <div key={item}
              className={cn(
                "rounded-lg px-3 py-2.5 text-sm font-medium cursor-pointer transition-colors",
                i === 0
                  ? "bg-[var(--primary)]/20 text-[var(--primary)]"
                  : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
              )}>
              {item}
            </div>
          ))}
        </nav>
        <div className="border-t border-stone-800 p-3 flex flex-col gap-1">
          <div className="mb-2 px-3">
            <p className="text-xs font-medium text-stone-300">CBH Admin</p>
            <p className="text-[11px] text-stone-500">admin@cbh.com</p>
          </div>
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-400 hover:bg-stone-800 hover:text-stone-200 transition-colors"
          >
            <Home size={14} /> Back to Site
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-400 hover:bg-rose-950 hover:text-rose-400 transition-colors"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        {/* Mobile header */}
        <div className="border-b border-stone-800 bg-stone-900 px-4 py-3 flex items-center justify-between lg:hidden">
          <p className="font-heading font-semibold text-white text-sm">Admin Dashboard</p>
          <button onClick={handleLogout} className="text-stone-400 hover:text-rose-400">
            <LogOut size={16} />
          </button>
        </div>

        <div className="p-6 lg:p-8">
          <h1 className="font-heading mb-6 text-2xl font-bold text-white">Business Submissions</h1>

          <div className="mb-6">
            <AdminStatsBar stats={stats} loading={loading} />
          </div>

          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-stone-700 bg-stone-800 py-2.5 pl-9 pr-4 text-sm text-white outline-none focus:border-[var(--primary)] placeholder:text-stone-500 transition-colors"
                placeholder="Search by business name or owner…"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-stone-700 bg-stone-800 px-4 py-2.5 text-sm text-stone-200 outline-none focus:border-[var(--primary)] transition-colors"
            >
              {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s === "All" ? "All Status" : s}</option>)}
            </select>
          </div>

          <SubmissionsTable
            submissions={submissions}
            loading={loading}
            onView={setSelected}
            onApprove={approve}
            onReject={openRejectDialog}
          />
        </div>
      </main>

      {selected && (
        <SubmissionModal
          submission={selected}
          actionLoading={actionLoading}
          actionError={actionError}
          onClose={() => { setSelected(null); setActionError(""); }}
          onApprove={approve}
          onReject={openRejectDialog}
        />
      )}

      {rejectTarget && (
        <RejectDialog
          submission={rejectTarget}
          reason={rejectReason}
          actionLoading={actionLoading}
          actionError={actionError}
          onReasonChange={setRejectReason}
          onConfirm={reject}
          onClose={closeRejectDialog}
        />
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Send, CheckCircle2, Lock, ArrowLeft } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Spinner } from "@/components/ui/Spinner";
import { useAuth } from "@/lib/auth-context";
import { connectionService } from "@/services/connectionService";

interface ConnectionModalProps {
  startupId: string;
  startupName: string;
  onClose: () => void;
  defaultPurpose?: string;
}

const PURPOSES = ["Collaborate", "Invest", "Become Customer"] as const;

export function ConnectionModal({
  startupId,
  startupName,
  onClose,
  defaultPurpose = "",
}: ConnectionModalProps) {
  const { user, isLoggedIn } = useAuth();
  const pathname = usePathname(); // e.g. /startups/khmer-tech

  const [form, setForm] = useState({
    fullName:    user?.name    ?? "",
    companyName: user?.company ?? "",
    role:        user?.title   ?? "",
    email:       user?.email   ?? "",
    phone:       user?.phone   ?? "",
    purpose:     defaultPurpose,
    budget:      "",
    message:     "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]     = useState("");

  function setField(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.purpose)                   { setError("Please select a purpose."); return; }
    if (!form.message.trim())            { setError("Message is required."); return; }
    if (form.message.trim().length < 10) { setError("Message must be at least 10 characters."); return; }
    if (!form.email.trim())              { setError("Email is required."); return; }
    if (!form.fullName.trim())           { setError("Full name is required."); return; }

    setLoading(true);
    setError("");
    const res = await connectionService.send({
      startupId,
      fullName:    form.fullName,
      companyName: form.companyName || undefined,
      role:        form.role        || undefined,
      email:       form.email,
      phone:       form.phone       || undefined,
      purpose:     form.purpose,
      budget:      form.budget      || undefined,
      message:     form.message,
    });
    setLoading(false);
    if (!res.success) { setError(res.message || "Failed to send request. Please try again."); return; }
    setSuccess(true);
  }

  // Build the sign-in URL with redirect context so the login page
  // can send the user back here with the modal already open.
  const signInHref = `/dashboard?redirect=${encodeURIComponent(pathname)}&purpose=${encodeURIComponent(defaultPurpose)}`;

  const inp = "w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)] transition-colors";

  return (
    <Modal
      title={isLoggedIn ? `Connect with ${startupName}` : undefined}
      onClose={onClose}
    >
      {/* ── Unauthenticated gate ───────────────────────────────────────── */}
      {!isLoggedIn ? (
        <div className="flex flex-col items-center gap-5 px-6 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <Lock size={26} />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold mb-1">Sign in to connect</h3>
            <p className="text-sm text-[var(--muted-foreground)] max-w-xs">
              You need an account to send a {defaultPurpose || "connection"} request to{" "}
              <strong>{startupName}</strong>. It only takes a minute.
            </p>
          </div>
          <div className="flex flex-col w-full gap-2 max-w-xs">
            {/* Sign In link — carries redirect and purpose in the URL */}
            <Link
              href={signInHref}
              onClick={onClose}
              className="rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors text-center"
            >
              Sign In
            </Link>
            <Link
              href={`/customer/register`}
              onClick={onClose}
              className="rounded-lg border border-[var(--border)] px-6 py-2.5 text-sm font-semibold hover:bg-[var(--muted)] transition-colors text-center"
            >
              Create Free Account
            </Link>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          >
            <ArrowLeft size={12} /> Back to profile
          </button>
        </div>

      ) : success ? (
        /* ── Success state ──────────────────────────────────────────────── */
        <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 size={28} />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold mb-1">Request Sent!</h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              Your connection request has been delivered to {startupName}. You'll hear back within 2–3 business days.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors"
          >
            Close
          </button>
        </div>

      ) : (
        /* ── Connection form ────────────────────────────────────────────── */
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold">Full Name *</label>
              <input value={form.fullName} onChange={(e) => setField("fullName", e.target.value)} className={inp} placeholder="Your name" required />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Company</label>
              <input value={form.companyName} onChange={(e) => setField("companyName", e.target.value)} className={inp} placeholder="Your company" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold">Email *</label>
              <input type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} className={inp} placeholder="you@email.com" required />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Phone</label>
              <input value={form.phone} onChange={(e) => setField("phone", e.target.value)} className={inp} placeholder="+855 12 345 678" />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Purpose *</label>
            <div className="grid grid-cols-3 gap-2">
              {PURPOSES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setField("purpose", p)}
                  className={`rounded-lg border-2 py-2 text-xs font-semibold transition-all ${
                    form.purpose === p
                      ? "border-[var(--primary)] bg-[var(--primary)]/5 text-[var(--primary)]"
                      : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)]/40"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {form.purpose === "Invest" && (
            <div>
              <label className="mb-1 block text-xs font-semibold">Budget Range</label>
              <input value={form.budget} onChange={(e) => setField("budget", e.target.value)} className={inp} placeholder="e.g. $50,000 – $200,000" />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold">Message *</label>
            <textarea
              value={form.message}
              onChange={(e) => setField("message", e.target.value)}
              rows={4}
              className={inp + " resize-none"}
              placeholder="Introduce yourself and describe what you're looking for…"
              required
            />
            <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">{form.message.length}/1000</p>
          </div>

          <ErrorAlert message={error} />

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors disabled:opacity-60"
          >
            {loading ? <Spinner size="sm" /> : <Send size={14} />}
            {loading ? "Sending…" : "Send Request"}
          </button>
        </form>
      )}
    </Modal>
  );
}

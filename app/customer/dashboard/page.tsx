"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Building2, Eye, EyeOff, AlertCircle } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { useAuth } from "@/lib/auth-context";
import type { UserRole } from "@/types";

// Wrapped in Suspense because useSearchParams() requires it in Next.js App Router
export default function SignInPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <span className="h-6 w-6 rounded-full border-2 border-[var(--primary)]/30 border-t-[var(--primary)] animate-spin" />
      </div>
    }>
      <SignInInner />
    </Suspense>
  );
}

function SignInInner() {
  const [role, setRole]       = useState<"startup" | "customer">("startup");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw]   = useState(false);
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const { login, isLoggedIn, user, loading: authLoading } = useAuth();
  const router      = useRouter();
  const searchParams = useSearchParams();

  // Read redirect context set by ConnectionModal
  // e.g. /dashboard?redirect=/startups/khmer-tech&purpose=Collaborate
  const redirectTo = searchParams.get("redirect") ?? "";
  const purpose    = searchParams.get("purpose")  ?? "";

  useEffect(() => {
    if (!authLoading && isLoggedIn && user) {
      // If we have a redirect target (came from ConnectionModal), go back there
      // with the purpose so the startup page can auto-open the modal
      if (redirectTo) {
        const dest = purpose
          ? `${redirectTo}?openModal=${encodeURIComponent(purpose)}`
          : redirectTo;
        router.replace(dest);
        return;
      }

      // Default redirect by role
      const dest =
        user.role === "admin"    ? "/admin/dashboard"
        : user.role === "startup" ? "/dashboard/overview"
        : "/customer/dashboard";
      router.replace(dest);
    }
  }, [authLoading, isLoggedIn, user, router, redirectTo, purpose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim()) { setError("Email is required."); return; }
    if (!password)     { setError("Password is required."); return; }

    setLoading(true);
    const result = await login(email.trim(), password, role as UserRole);
    setLoading(false);

    if (!result.ok) {
      const msg = result.message ?? "";
      if (msg.toLowerCase().includes("session") || msg.toLowerCase().includes("expired")) {
        setError("Incorrect email or password. Please try again.");
      } else {
        setError(result.message);
      }
    }
    // On success the useEffect above handles the redirect
  }

  if (authLoading) return (
    <div className="flex min-h-screen items-center justify-center">
      <span className="h-6 w-6 rounded-full border-2 border-[var(--primary)]/30 border-t-[var(--primary)] animate-spin" />
    </div>
  );

  const inp = "w-full rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors";

  return (
    <>
      <SiteHeader />
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[var(--background)] px-4 py-12">
        <div className="w-full max-w-md">

          <Link href="/" className="mb-8 flex flex-col items-center gap-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary)] text-white mb-2">
              <Building2 size={22} />
            </div>
            <h1 className="font-heading text-2xl font-bold">Welcome back</h1>
            {/* Show context message if user came from a startup page */}
            {redirectTo && purpose ? (
              <p className="text-sm text-[var(--muted-foreground)] text-center">
                Sign in to send your <strong>{purpose}</strong> request
              </p>
            ) : (
              <p className="text-sm text-[var(--muted-foreground)]">Sign in to your CBH account</p>
            )}
          </Link>

          <div className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-sm">
            {/* Role tabs */}
            <div className="mb-6 flex rounded-xl border border-[var(--border)] p-1 bg-[var(--muted)]">
              {(["startup", "customer"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => { setRole(r); setError(""); }}
                  className={`flex-1 rounded-lg py-2 text-sm font-semibold capitalize transition-all ${
                    role === r
                      ? "bg-white text-[var(--foreground)] shadow-sm"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="mb-1 block text-xs font-semibold">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  className={inp}
                  placeholder={role === "startup" ? "startup@demo.com" : "customer@demo.com"}
                  autoComplete="email"
                  autoFocus
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Password</label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(""); }}
                    className={inp + " pr-10"}
                    placeholder="Your password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  >
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-rose-50 border border-rose-200 px-3 py-2.5">
                  <AlertCircle size={14} className="shrink-0 text-rose-500" />
                  <p className="text-xs font-medium text-rose-700">{error}</p>
                </div>
              )}

              <div className="rounded-lg bg-[var(--muted)] px-3 py-2.5 text-xs text-[var(--muted-foreground)]">
                <strong className="text-[var(--foreground)]">Demo: </strong>
                {role === "startup" ? "startup@demo.com" : "customer@demo.com"} / demo1234
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors disabled:opacity-60"
              >
                {loading
                  ? <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  : "Sign In"}
              </button>
            </form>

            <div className="mt-5 text-center text-xs text-[var(--muted-foreground)]">
              Don't have an account?{" "}
              <Link href="/dashboard/register" className="font-medium text-[var(--primary)] hover:underline">Register as Startup</Link>
              {" "}or{" "}
              <Link href="/customer/register" className="font-medium text-[var(--primary)] hover:underline">as Customer</Link>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-[var(--muted-foreground)]">
            Are you an admin?{" "}
            <Link href="/admin" className="font-medium text-[var(--primary)] hover:underline">Admin login →</Link>
          </p>
        </div>
      </div>
    </>
  );
}

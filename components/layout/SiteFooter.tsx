// components/layout/SiteFooter.tsx
// Cleaned up — only brand info and legal links

import React from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">

        {/* Brand row */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
              <Building2 size={16} />
            </div>
            <span className="font-heading text-base font-semibold text-white">CBH</span>
          </div>
          <p className="text-xs text-stone-500 text-center sm:text-left">
            Cambodia's premier startup directory connecting founders, investors, and customers.
          </p>
        </div>

        {/* Divider + legal */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Cambodia Business Hub. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-stone-300 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-stone-300 transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

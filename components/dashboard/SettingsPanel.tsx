"use client";
import { useRouter } from "next/navigation";
import { Toggle } from "@/components/ui/Toggle";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { usePasswordChange } from "@/hooks/usePasswordChange";
import { userService } from "@/services/userService";
import { useAuth } from "@/lib/auth-context";
import type { NotificationPrefs } from "@/types";

const inp = "w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)]";

interface SettingsPanelProps {
  notifs: NotificationPrefs;
  onNotifsChange: (key: keyof NotificationPrefs) => void;
  onSaveNotifs: () => void;
}

export function SettingsPanel({ notifs, onNotifsChange, onSaveNotifs }: SettingsPanelProps) {
  const { logout } = useAuth();
  const router = useRouter();
  const pw = usePasswordChange();

  const NOTIF_LABELS: Record<keyof NotificationPrefs, string> = {
    newRequests:     "New Requests",
    messages:        "Messages",
    platformUpdates: "Platform Updates",
  };

  async function handleDeactivate() {
    if (confirm("Deactivate your account? You can contact support to reactivate.")) {
      await userService.deactivate();
      logout();
      router.push("/");
    }
  }

  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      <h1 className="font-heading text-2xl font-bold">Settings</h1>

      {/* Notifications */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading font-semibold text-sm">Notifications</h2>
          <button
            onClick={onSaveNotifs}
            className="rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--primary)]/90"
          >
            Save
          </button>
        </div>
        {(Object.keys(notifs) as (keyof NotificationPrefs)[]).map((key) => (
          <div key={key} className="flex items-center justify-between border-b border-[var(--border)] py-3 last:border-0">
            <span className="text-sm">{NOTIF_LABELS[key]}</span>
            <Toggle checked={notifs[key]} onChange={() => onNotifsChange(key)} />
          </div>
        ))}
      </div>

      {/* Change password */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-6">
        <h2 className="font-heading mb-4 font-semibold text-sm">Change Password</h2>
        <div className="flex flex-col gap-3 max-w-sm">
          <input
            type="password"
            value={pw.form.current}
            onChange={(e) => pw.setField("current", e.target.value)}
            className={inp}
            placeholder="Current password"
          />
          <input
            type="password"
            value={pw.form.next}
            onChange={(e) => pw.setField("next", e.target.value)}
            className={inp}
            placeholder="New password (min 8 chars)"
          />
          <input
            type="password"
            value={pw.form.confirm}
            onChange={(e) => pw.setField("confirm", e.target.value)}
            className={inp}
            placeholder="Confirm new password"
          />
          <ErrorAlert message={pw.error} />
          {pw.success && <p className="text-xs font-medium text-emerald-600">{pw.success}</p>}
          <button
            onClick={pw.submit}
            disabled={pw.loading}
            className="w-fit rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[var(--muted)] transition-colors disabled:opacity-60"
          >
            {pw.loading ? "Updating…" : "Update Password"}
          </button>
        </div>
      </div>

      {/* Danger zone */}
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6">
        <h2 className="font-heading mb-1 font-semibold text-sm text-rose-700">Danger Zone</h2>
        <p className="text-xs text-rose-600 mb-4">These actions cannot be undone.</p>
        <button
          onClick={handleDeactivate}
          className="rounded-lg border border-rose-300 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-100 transition-colors"
        >
          Deactivate Account
        </button>
      </div>
    </div>
  );
}

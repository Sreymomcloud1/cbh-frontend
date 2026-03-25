import { api } from "@/lib/api";
import type { AdminSubmission, AdminStats } from "@/types";

export const adminService = {
  /** Load submissions with optional filters */
  listSubmissions: (params: URLSearchParams) =>
    api.get<AdminSubmission[]>(`/api/v1/admin/submissions?${params.toString()}`),

  /** Dashboard aggregate stats */
  getStats: () =>
    api.get<AdminStats>("/api/v1/admin/stats"),

  /** Approve a pending submission */
  approve: (id: string) =>
    api.patch(`/api/v1/admin/submissions/${id}/approve`, {}),

  /** Reject a pending submission with a reason */
  reject: (id: string, rejectionReason: string) =>
    api.patch(`/api/v1/admin/submissions/${id}/reject`, { rejectionReason }),
};

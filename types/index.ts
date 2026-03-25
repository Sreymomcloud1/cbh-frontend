// ─── Startup ──────────────────────────────────────────────────────────────────

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface Service {
  id: string;
  name: string;
}

export interface Startup {
  id: string;
  slug?: string;
  name: string;
  tagline: string;
  description: string;
  industry: string;
  fundingStage: string;
  location: string;
  verified: boolean;
  logo: string;
  services: (string | Service)[];
  team: TeamMember[];
  founded: string;
  employees: string;
  website: string;
  verificationStatus?: string;
  plan?: string;
}

// ─── User / Auth ──────────────────────────────────────────────────────────────

export type UserRole = "startup" | "customer" | "admin";

export interface User {
  id?: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  company?: string;
  phone?: string;
  title?: string;
  startupId?: string;
}

// ─── Connections / Messages ───────────────────────────────────────────────────

export interface ConnectionRequest {
  id: string;
  type: string;
  from: { name: string; company: string; avatar: string };
  to: { name: string; company: string; avatar: string };
  purpose: string;
  status: string;
  date: string;
  subject: string;
  message: string;
  startupReply?: string;
  budgetRange?: string;
  senderEmail?: string;
}

export type MessageTab = "all" | "sent" | "received" | "updates";

// Alias for inbox page (same shape as ConnectionRequest)
export type InboxItem = ConnectionRequest & {
  role?: "startup" | "customer" | "both";
};

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface StartupStats {
  profileViews: number;
  newRequests: number;
  thisMonth: number;
  responseRate: number;
}

export interface CustomerStats {
  requestsSent: number;
  responsesReceived: number;
  newNotifications: number;
}

export interface StartupProfile {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  industry: string;
  fundingStage: string;
  location: string;
  website: string;
  founded: string;
  employees: string;
  logo: string;
  verificationStatus: string;
  plan: string;
  services: Service[];
}

export interface Analytics {
  requestsByPurpose: Record<string, number>;
  requestsByStatus: Record<string, number>;
  thisMonth: number;
  responseRate: number;
  totalRequests: number;
}

export interface NotificationPrefs {
  newRequests: boolean;
  messages: boolean;
  platformUpdates: boolean;
}

export interface CustomerNotifPrefs {
  responses: boolean;
  updates: boolean;
  newsletter: boolean;
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export type VerificationStatus = "Pending" | "Approved" | "Rejected";

export interface AdminSubmission {
  id: string;
  slug: string;
  businessName: string;
  ownerName: string;
  ownerEmail: string;
  phone: string;
  industry: string;
  fundingStage: string;
  location: string;
  tagline: string;
  description: string;
  website: string;
  logo: string;
  verificationStatus: string;
  verifiedAt?: string;
  rejectionReason?: string;
  registeredAt: string;
  documents: string[];
}

// Alias for data/index.ts compatibility
export type BusinessSubmission = AdminSubmission;

export interface AdminStats {
  totalSubmissions: number;
  pending: number;
  approved: number;
  rejected: number;
  totalUsers: number;
  totalRequests: number;
}

// ─── Static data types ────────────────────────────────────────────────────────

export interface Category {
  name: string;
  icon: string;
  count: number;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface PricingPlan {
  name: string;
  price: number;
  period: string;
  popular?: boolean;
  features: string[];
}

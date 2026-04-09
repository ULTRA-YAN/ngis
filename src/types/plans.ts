export type PlanId = "free" | "pro" | "teams" | "nonprofit" | "student";

export interface PlanLimits {
  name: string;
  signatures: number; // -1 = unlimited
  templates: number; // -1 = unlimited
  tracking: boolean;
  brandKit: boolean;
  watermark: boolean;
  dailyTrackedEmails: number;
}

export const PLANS: Record<PlanId, PlanLimits> = {
  free: {
    name: "Free",
    signatures: 1,
    templates: 5,
    tracking: false,
    brandKit: false,
    watermark: true,
    dailyTrackedEmails: 0,
  },
  pro: {
    name: "Pro",
    signatures: -1,
    templates: -1,
    tracking: true,
    brandKit: true,
    watermark: false,
    dailyTrackedEmails: 50,
  },
  teams: {
    name: "Teams",
    signatures: -1,
    templates: -1,
    tracking: true,
    brandKit: true,
    watermark: false,
    dailyTrackedEmails: 200,
  },
  nonprofit: {
    name: "Nonprofit",
    signatures: -1,
    templates: -1,
    tracking: true,
    brandKit: true,
    watermark: false,
    dailyTrackedEmails: 200,
  },
  student: {
    name: "Student",
    signatures: -1,
    templates: -1,
    tracking: true,
    brandKit: true,
    watermark: false,
    dailyTrackedEmails: 50,
  },
};

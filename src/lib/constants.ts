import { PLANS, type PlanId } from "@/types/plans";

export const APP_NAME = "SigCraft";
export const APP_DESCRIPTION = "Create stunning, cross-client email signatures in minutes.";

export type Action =
  | "create_signature"
  | "use_premium_template"
  | "use_brand_kit"
  | "use_tracking"
  | "remove_watermark";

export function canUserDo(plan: PlanId, action: Action, currentCount?: number): boolean {
  const limits = PLANS[plan];

  switch (action) {
    case "create_signature":
      if (limits.signatures === -1) return true;
      return (currentCount ?? 0) < limits.signatures;
    case "use_premium_template":
      return limits.templates === -1;
    case "use_brand_kit":
      return limits.brandKit;
    case "use_tracking":
      return limits.tracking;
    case "remove_watermark":
      return !limits.watermark;
    default:
      return false;
  }
}

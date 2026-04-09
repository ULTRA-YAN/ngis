import { getServerEnv } from "@/lib/env";

export function getStripePrices() {
  const env = getServerEnv();
  return {
    proMonthly: env.STRIPE_PRICE_PRO_MONTHLY,
    proAnnual: env.STRIPE_PRICE_PRO_ANNUAL,
    teams: env.STRIPE_PRICE_TEAMS,
  } as const;
}

export const PRICE_DISPLAY = {
  pro: {
    monthly: "$8",
    annual: "$6",
    annualTotal: "$72",
  },
  teams: {
    perUser: "$3",
    minUsers: 3,
  },
} as const;

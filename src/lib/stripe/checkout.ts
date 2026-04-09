import { getStripe } from "./client";
import { getStripePrices } from "./config";
import { clientEnv } from "@/lib/env";

type PricePlan = "pro_monthly" | "pro_annual" | "teams";

export async function createCheckoutSession(
  customerId: string,
  plan: PricePlan,
  quantity?: number
) {
  const stripe = getStripe();
  const prices = getStripePrices();

  const priceId =
    plan === "pro_monthly"
      ? prices.proMonthly
      : plan === "pro_annual"
        ? prices.proAnnual
        : prices.teams;

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    line_items: [
      {
        price: priceId,
        quantity: plan === "teams" ? (quantity ?? 3) : 1,
      },
    ],
    success_url: `${clientEnv.appUrl}/dashboard?upgraded=true`,
    cancel_url: `${clientEnv.appUrl}/pricing`,
    allow_promotion_codes: true,
  });

  return session;
}

export async function getOrCreateStripeCustomer(
  email: string,
  name?: string | null,
  existingCustomerId?: string | null
): Promise<string> {
  const stripe = getStripe();

  if (existingCustomerId) {
    return existingCustomerId;
  }

  const customer = await stripe.customers.create({
    email,
    name: name ?? undefined,
    metadata: { source: "sigcraft" },
  });

  return customer.id;
}

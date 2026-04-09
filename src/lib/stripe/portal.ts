import { getStripe } from "./client";
import { clientEnv } from "@/lib/env";

export async function createPortalSession(customerId: string) {
  const stripe = getStripe();

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${clientEnv.appUrl}/settings/billing`,
  });

  return session;
}

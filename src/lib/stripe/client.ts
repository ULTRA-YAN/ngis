import Stripe from "stripe";
import { getServerEnv } from "@/lib/env";

let _stripe: Stripe | null = null;

export function getStripe() {
  if (!_stripe) {
    const env = getServerEnv();
    _stripe = new Stripe(env.STRIPE_SECRET_KEY, {
      typescript: true,
    });
  }
  return _stripe;
}

import { z } from "zod";

// Server-only env validation — import this only from server-side code
const serverSchema = z.object({
  CLERK_SECRET_KEY: z.string().min(1),
  CLERK_WEBHOOK_SECRET: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  STRIPE_SECRET_KEY: z.string().min(1),
  STRIPE_WEBHOOK_SECRET: z.string().min(1),
  STRIPE_PRICE_PRO_MONTHLY: z.string().min(1),
  STRIPE_PRICE_PRO_ANNUAL: z.string().min(1),
  STRIPE_PRICE_TEAMS: z.string().min(1),
});

// Lazy validation — only validates when first accessed
let _env: z.infer<typeof serverSchema> | null = null;

export function getServerEnv() {
  if (!_env) {
    const result = serverSchema.safeParse(process.env);
    if (!result.success) {
      console.error("Missing server environment variables:", result.error.flatten().fieldErrors);
      throw new Error("Missing required server environment variables. Check .env.local");
    }
    _env = result.data;
  }
  return _env;
}

// Client env — accessed directly via process.env.NEXT_PUBLIC_*
export const clientEnv = {
  clerkPublishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "",
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  stripePublishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
} as const;

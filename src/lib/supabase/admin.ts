import { createClient } from "@supabase/supabase-js";
import { getServerEnv } from "@/lib/env";

// Service-role client — bypasses RLS. Use only in webhooks and server actions.
export function createAdminClient() {
  const env = getServerEnv();
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    env.SUPABASE_SERVICE_ROLE_KEY
  );
}

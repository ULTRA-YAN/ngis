import { Webhook } from "svix";
import { headers } from "next/headers";
import { syncUserToSupabase, deleteUserFromSupabase } from "@/lib/clerk/sync";
import { getServerEnv } from "@/lib/env";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const env = getServerEnv();
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Missing svix headers", { status: 400 });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(env.CLERK_WEBHOOK_SECRET);
  let event: { type: string; data: Record<string, unknown> };

  try {
    event = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as typeof event;
  } catch (err) {
    console.error("Clerk webhook verification failed:", err);
    return new Response("Invalid signature", { status: 400 });
  }

  try {
    switch (event.type) {
      case "user.created":
      case "user.updated":
        await syncUserToSupabase(event.data as unknown as Parameters<typeof syncUserToSupabase>[0]);
        break;
      case "user.deleted":
        if (event.data.id) {
          await deleteUserFromSupabase(event.data.id as string);
        }
        break;
      default:
        // Ignore other event types
        break;
    }
  } catch (err) {
    console.error(`Clerk webhook handler error for ${event.type}:`, err);
    return new Response("Webhook handler failed", { status: 500 });
  }

  return new Response("OK", { status: 200 });
}

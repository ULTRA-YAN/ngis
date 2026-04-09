import { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// 1x1 transparent GIF — 43 bytes, the smallest valid GIF
const TRANSPARENT_GIF = Buffer.from(
  "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  "base64"
);

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: pixelId } = await params;

  // Log the open event asynchronously — don't block the response
  logOpenEvent(pixelId, req).catch(() => {});

  return new Response(TRANSPARENT_GIF, {
    status: 200,
    headers: {
      "Content-Type": "image/gif",
      "Content-Length": String(TRANSPARENT_GIF.length),
      // Prevent caching so each open triggers a request
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  });
}

async function logOpenEvent(pixelId: string, req: NextRequest) {
  try {
    const supabase = createAdminClient();

    // Extract metadata from request
    const userAgent = req.headers.get("user-agent") ?? undefined;
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim();

    // Simple country detection from Vercel headers (free on Vercel)
    const country = req.headers.get("x-vercel-ip-country") ?? undefined;

    await supabase.from("tracking_events").insert({
      pixel_id: pixelId,
      event_type: "open",
      ip_country: country,
      user_agent: userAgent,
    });
  } catch (err) {
    console.error("Failed to log open event:", err);
  }
}

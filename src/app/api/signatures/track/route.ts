import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  injectTrackingPixel,
  wrapLinksForTracking,
  extractLinksFromHtml,
} from "@/lib/tracking/inject";

export const runtime = "nodejs";

const requestSchema = z.object({
  signatureHtml: z.string().min(1).max(51200),
  signatureId: z.string().uuid(),
  userId: z.string().uuid(),
});

/**
 * POST /api/signatures/track
 * Takes compiled signature HTML and returns a version with tracking injected.
 * Creates tracking_pixel and tracked_links records in Supabase.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { signatureHtml, signatureId, userId } = parsed.data;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001";
  const supabase = createAdminClient();

  // 1. Create a tracking pixel record
  const { data: pixel, error: pixelError } = await supabase
    .from("tracking_pixels")
    .insert({
      signature_id: signatureId,
      user_id: userId,
      pixel_url: "", // will be updated below
    })
    .select("id")
    .single();

  if (pixelError || !pixel) {
    return NextResponse.json(
      { error: "Failed to create tracking pixel" },
      { status: 500 }
    );
  }

  // Update pixel URL
  const pixelUrl = `${baseUrl}/api/t/${pixel.id}`;
  await supabase
    .from("tracking_pixels")
    .update({ pixel_url: pixelUrl })
    .eq("id", pixel.id);

  // 2. Create tracked link records for each unique URL in the signature
  const urls = extractLinksFromHtml(signatureHtml);
  const linkMappings = new Map<string, string>();

  if (urls.length > 0) {
    const linkRecords = urls.map((url) => ({
      signature_id: signatureId,
      user_id: userId,
      original_url: url,
    }));

    const { data: links, error: linksError } = await supabase
      .from("tracked_links")
      .insert(linkRecords)
      .select("id, original_url");

    if (!linksError && links) {
      for (const link of links) {
        linkMappings.set(link.original_url, link.id);
      }
    }
  }

  // 3. Inject tracking into the HTML
  let trackedHtml = injectTrackingPixel(signatureHtml, pixel.id, baseUrl);
  trackedHtml = wrapLinksForTracking(trackedHtml, linkMappings, baseUrl);

  return NextResponse.json({
    html: trackedHtml,
    pixelId: pixel.id,
    trackedLinks: urls.length,
  });
}

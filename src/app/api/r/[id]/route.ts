import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: linkId } = await params;

  // Look up the original URL and log the click
  try {
    const supabase = createAdminClient();

    // Fetch the original URL from the link_clicks table
    // We store the original_url when generating the tracked link
    const { data } = await supabase
      .from("tracked_links")
      .select("original_url, signature_id, user_id")
      .eq("id", linkId)
      .single();

    if (!data?.original_url) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // Log the click asynchronously
    supabase
      .from("link_clicks")
      .insert({
        signature_id: data.signature_id,
        user_id: data.user_id,
        original_url: data.original_url,
      })
      .then(() => {}, (err) => console.error("Failed to log click:", err));

    return NextResponse.redirect(data.original_url, 302);
  } catch {
    // Fallback: redirect to homepage if anything fails
    return NextResponse.redirect(new URL("/", req.url));
  }
}

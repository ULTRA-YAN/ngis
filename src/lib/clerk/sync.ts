import { createAdminClient } from "@/lib/supabase/admin";

interface ClerkUserData {
  id: string;
  email_addresses: Array<{ email_address: string }>;
  first_name: string | null;
  last_name: string | null;
  image_url: string | null;
}

export async function syncUserToSupabase(user: ClerkUserData) {
  const supabase = createAdminClient();

  const email = user.email_addresses[0]?.email_address ?? "";
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || null;

  const { error } = await supabase.from("users").upsert(
    {
      clerk_id: user.id,
      email,
      name,
      avatar_url: user.image_url,
    },
    { onConflict: "clerk_id" }
  );

  if (error) {
    console.error("Failed to sync user to Supabase:", error);
    throw error;
  }
}

export async function deleteUserFromSupabase(clerkId: string) {
  const supabase = createAdminClient();

  const { error } = await supabase
    .from("users")
    .delete()
    .eq("clerk_id", clerkId);

  if (error) {
    console.error("Failed to delete user from Supabase:", error);
    throw error;
  }
}

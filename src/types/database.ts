import type { PlanId } from "./plans";

export interface DbUser {
  id: string;
  clerk_id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  plan: PlanId;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbOrganization {
  id: string;
  name: string;
  owner_id: string;
  plan: "teams" | "nonprofit";
  max_users: number;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbOrgMember {
  id: string;
  org_id: string;
  user_id: string;
  role: "owner" | "admin" | "member";
  created_at: string;
}

export interface DbTemplate {
  id: string;
  name: string;
  category: string;
  mjml_template: string;
  preview_url: string | null;
  is_premium: boolean;
  sort_order: number;
  created_at: string;
}

export interface DbBrandKit {
  id: string;
  user_id: string;
  org_id: string | null;
  name: string;
  colors_json: Record<string, string>;
  fonts_json: Record<string, string>;
  logo_url: string | null;
  social_links_json: Record<string, string>;
  created_at: string;
  updated_at: string;
}

export interface DbSignature {
  id: string;
  user_id: string;
  org_id: string | null;
  name: string;
  template_id: string | null;
  data_json: SignatureData;
  mjml: string | null;
  compiled_html: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SignatureData {
  fullName: string;
  jobTitle: string;
  company: string;
  phone: string;
  email: string;
  website: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  photoUrl: string;
  logoUrl: string;
}

export interface DbTrackingPixel {
  id: string;
  signature_id: string;
  user_id: string;
  pixel_url: string;
  created_at: string;
}

export interface DbTrackingEvent {
  id: string;
  pixel_id: string;
  event_type: "open" | "click";
  recipient_hash: string | null;
  ip_country: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface DbLinkClick {
  id: string;
  signature_id: string;
  user_id: string;
  original_url: string;
  recipient_hash: string | null;
  created_at: string;
}

export interface DbTrackedLink {
  id: string;
  signature_id: string;
  user_id: string;
  original_url: string;
  created_at: string;
}

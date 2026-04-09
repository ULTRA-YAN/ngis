export type BlockType =
  | "photo"
  | "nameplate"
  | "contact-info"
  | "social-icons"
  | "logo"
  | "divider"
  | "cta-banner";

export type LayoutMode = "single-column" | "two-column";

export interface SignatureBlock {
  id: string;
  type: BlockType;
  enabled: boolean;
  config: BlockConfig;
}

export type BlockConfig =
  | PhotoBlockConfig
  | NameplateBlockConfig
  | ContactBlockConfig
  | SocialBlockConfig
  | LogoBlockConfig
  | DividerBlockConfig
  | CtaBannerBlockConfig;

export interface PhotoBlockConfig {
  type: "photo";
  url: string;
  size: number;
  shape: "circle" | "square" | "rounded";
}

export interface NameplateBlockConfig {
  type: "nameplate";
  fullName: string;
  jobTitle: string;
  company: string;
}

export interface ContactBlockConfig {
  type: "contact-info";
  phone: string;
  email: string;
  website: string;
  layout: "inline" | "stacked";
}

export interface SocialBlockConfig {
  type: "social-icons";
  instagram: string;
  facebook: string;
  linkedin: string;
  iconSize: number;
}

export interface LogoBlockConfig {
  type: "logo";
  url: string;
  height: number;
}

export interface DividerBlockConfig {
  type: "divider";
  style: "solid" | "dashed" | "dotted";
  width: "full" | "half" | "third";
  color: string;
}

export interface CtaBannerBlockConfig {
  type: "cta-banner";
  text: string;
  url: string;
  backgroundColor: string;
  textColor: string;
}

// Helper type to get config by block type
export type ConfigForType<T extends BlockType> = Extract<BlockConfig, { type: T }>;

// Block metadata for UI
export const BLOCK_META: Record<BlockType, { label: string; icon: string }> = {
  photo: { label: "Photo", icon: "Camera" },
  nameplate: { label: "Name & Title", icon: "User" },
  "contact-info": { label: "Contact Info", icon: "Phone" },
  "social-icons": { label: "Social Links", icon: "Share2" },
  logo: { label: "Logo", icon: "Image" },
  divider: { label: "Divider", icon: "Minus" },
  "cta-banner": { label: "CTA Banner", icon: "Megaphone" },
};

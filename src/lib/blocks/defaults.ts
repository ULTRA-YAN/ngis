import type { SignatureBlock } from "@/types/blocks";

let _counter = 0;
function uid(): string {
  return `block_${Date.now()}_${++_counter}`;
}

export function createDefaultBlocks(): SignatureBlock[] {
  return [
    {
      id: uid(),
      type: "photo",
      enabled: true,
      config: { type: "photo", url: "", size: 76, shape: "circle" },
    },
    {
      id: uid(),
      type: "nameplate",
      enabled: true,
      config: { type: "nameplate", fullName: "", jobTitle: "", company: "" },
    },
    {
      id: uid(),
      type: "divider",
      enabled: true,
      config: { type: "divider", style: "solid", width: "full", color: "" },
    },
    {
      id: uid(),
      type: "contact-info",
      enabled: true,
      config: { type: "contact-info", phone: "", email: "", website: "", layout: "inline" },
    },
    {
      id: uid(),
      type: "social-icons",
      enabled: true,
      config: { type: "social-icons", instagram: "", facebook: "", linkedin: "", iconSize: 18 },
    },
    {
      id: uid(),
      type: "logo",
      enabled: false,
      config: { type: "logo", url: "", height: 28 },
    },
    {
      id: uid(),
      type: "cta-banner",
      enabled: false,
      config: { type: "cta-banner", text: "Book a meeting", url: "", backgroundColor: "#2563eb", textColor: "#ffffff" },
    },
  ];
}

export function createDemoBlocks(): SignatureBlock[] {
  return [
    {
      id: uid(),
      type: "photo",
      enabled: true,
      config: { type: "photo", url: "", size: 76, shape: "circle" },
    },
    {
      id: uid(),
      type: "nameplate",
      enabled: true,
      config: { type: "nameplate", fullName: "Jane Smith", jobTitle: "Photographer", company: "Smith Photography" },
    },
    {
      id: uid(),
      type: "divider",
      enabled: true,
      config: { type: "divider", style: "solid", width: "full", color: "" },
    },
    {
      id: uid(),
      type: "contact-info",
      enabled: true,
      config: { type: "contact-info", phone: "+1 (555) 123-4567", email: "jane@smithphotography.com", website: "https://smithphotography.com", layout: "inline" },
    },
    {
      id: uid(),
      type: "social-icons",
      enabled: true,
      config: { type: "social-icons", instagram: "https://instagram.com/janesmithphoto", facebook: "", linkedin: "https://linkedin.com/in/janesmith", iconSize: 18 },
    },
    {
      id: uid(),
      type: "logo",
      enabled: false,
      config: { type: "logo", url: "", height: 28 },
    },
    {
      id: uid(),
      type: "cta-banner",
      enabled: false,
      config: { type: "cta-banner", text: "Book a meeting", url: "", backgroundColor: "#2563eb", textColor: "#ffffff" },
    },
  ];
}

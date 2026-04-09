import type { BlockType, LayoutMode } from "@/types/blocks";

export type TemplateId = "classic" | "minimal" | "bold" | "elegant" | "corporate";

interface TemplatePreset {
  name: string;
  layout: LayoutMode;
  blockOrder: BlockType[];
  disabledBlocks: BlockType[];
  fontFamily: string;
  centerAlign: boolean;
}

export const TEMPLATE_PRESETS: Record<TemplateId, TemplatePreset> = {
  classic: {
    name: "Classic",
    layout: "two-column",
    blockOrder: ["photo", "nameplate", "contact-info", "social-icons", "logo", "divider", "cta-banner"],
    disabledBlocks: ["divider", "cta-banner"],
    fontFamily: "Arial, Helvetica, sans-serif",
    centerAlign: false,
  },
  minimal: {
    name: "Minimal",
    layout: "single-column",
    blockOrder: ["nameplate", "divider", "contact-info", "social-icons", "logo", "photo", "cta-banner"],
    disabledBlocks: ["photo", "logo", "cta-banner"],
    fontFamily: "Arial, Helvetica, sans-serif",
    centerAlign: false,
  },
  bold: {
    name: "Bold",
    layout: "two-column",
    blockOrder: ["photo", "nameplate", "contact-info", "social-icons", "logo", "divider", "cta-banner"],
    disabledBlocks: ["divider", "cta-banner"],
    fontFamily: "Arial, Helvetica, sans-serif",
    centerAlign: false,
  },
  elegant: {
    name: "Elegant",
    layout: "single-column",
    blockOrder: ["photo", "nameplate", "divider", "contact-info", "social-icons", "logo", "cta-banner"],
    disabledBlocks: ["cta-banner"],
    fontFamily: "Georgia, 'Times New Roman', serif",
    centerAlign: true,
  },
  corporate: {
    name: "Corporate",
    layout: "two-column",
    blockOrder: ["photo", "nameplate", "contact-info", "social-icons", "logo", "divider", "cta-banner"],
    disabledBlocks: ["divider", "cta-banner"],
    fontFamily: "Arial, Helvetica, sans-serif",
    centerAlign: false,
  },
};

export const TEMPLATE_LIST: Array<{ id: TemplateId; name: string }> = Object.entries(TEMPLATE_PRESETS).map(
  ([id, preset]) => ({ id: id as TemplateId, name: preset.name })
);

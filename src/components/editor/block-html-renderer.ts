import type {
  SignatureBlock,
  LayoutMode,
  PhotoBlockConfig,
  NameplateBlockConfig,
  ContactBlockConfig,
  SocialBlockConfig,
  LogoBlockConfig,
  DividerBlockConfig,
  CtaBannerBlockConfig,
} from "@/types/blocks";
import type { SignatureColors } from "@/types/signature";
import { TEMPLATE_PRESETS, type TemplateId } from "@/lib/blocks/presets";
import { esc, photoHtml, logoHtml, socialIconsHtml, contactLineHtml } from "./html-utils";

function renderPhotoBlock(c: PhotoBlockConfig, np: NameplateBlockConfig | undefined): string {
  return photoHtml(c.url, np?.fullName ?? "", c.size, c.shape);
}

function renderNameplateBlock(c: NameplateBlockConfig, colors: SignatureColors, font: string, center: boolean): string {
  const { accentColor: _a, textColor: t, mutedColor: m } = colors;
  const align = center ? "text-align:center;" : "";
  return `<tr><td style="${align}font-size:17px;font-weight:700;color:${t};font-family:${font};padding-bottom:1px;">
    ${esc(c.fullName || "Your Name")}
  </td></tr>
  <tr><td style="${align}font-size:11px;color:${m};text-transform:uppercase;letter-spacing:0.5px;padding-bottom:8px;font-family:${font};">
    ${esc(c.jobTitle || "Your Title")}${c.company ? ` &mdash; ${esc(c.company)}` : ""}
  </td></tr>`;
}

function renderContactBlock(c: ContactBlockConfig, colors: SignatureColors, center: boolean): string {
  const { accentColor: a, mutedColor: m } = colors;
  const align = center ? "text-align:center;" : "";
  return `<tr><td style="${align}font-size:12px;">
    ${contactLineHtml(c.phone, c.email, c.website, a, m, c.layout)}
  </td></tr>`;
}

function renderSocialBlock(c: SocialBlockConfig, center: boolean): string {
  const html = socialIconsHtml(c.instagram, c.facebook, c.linkedin, c.iconSize);
  if (!html) return "";
  const align = center ? "text-align:center;" : "";
  return `<tr><td style="${align}padding-top:8px;">${html}</td></tr>`;
}

function renderLogoBlock(c: LogoBlockConfig, center: boolean): string {
  const html = logoHtml(c.url, "", c.height);
  if (!html) return "";
  const align = center ? "text-align:center;" : "";
  return `<tr><td style="${align}padding-top:10px;">${html}</td></tr>`;
}

function renderDividerBlock(c: DividerBlockConfig, colors: SignatureColors): string {
  const color = c.color || colors.accentColor;
  const w = c.width === "full" ? "100%" : c.width === "half" ? "50%" : "33%";
  return `<tr><td style="padding:6px 0;">
    <div style="border-top:1px ${c.style} ${color};width:${w};"></div>
  </td></tr>`;
}

function renderCtaBannerBlock(c: CtaBannerBlockConfig): string {
  if (!c.text || !c.url) return "";
  return `<tr><td style="padding-top:10px;">
    <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:${c.backgroundColor};color:${c.textColor};text-decoration:none;padding:8px 16px;border-radius:6px;font-size:12px;font-weight:600;">
      ${esc(c.text)}
    </a>
  </td></tr>`;
}

function renderBlockRow(
  block: SignatureBlock,
  colors: SignatureColors,
  font: string,
  center: boolean,
  allBlocks: SignatureBlock[]
): string {
  const c = block.config;
  switch (c.type) {
    case "nameplate":
      return renderNameplateBlock(c, colors, font, center);
    case "contact-info":
      return renderContactBlock(c, colors, center);
    case "social-icons":
      return renderSocialBlock(c, center);
    case "logo":
      return renderLogoBlock(c, center);
    case "divider":
      return renderDividerBlock(c, colors);
    case "cta-banner":
      return renderCtaBannerBlock(c);
    case "photo": {
      // In single-column, render photo as a row
      const np = allBlocks.find((b) => b.config.type === "nameplate")?.config as NameplateBlockConfig | undefined;
      const align = center ? "text-align:center;" : "";
      return `<tr><td style="${align}padding-bottom:10px;">${renderPhotoBlock(c, np)}</td></tr>`;
    }
    default:
      return "";
  }
}

export function renderBlocksToHtml(
  blocks: SignatureBlock[],
  layout: LayoutMode,
  colors: SignatureColors,
  templateId: TemplateId
): string {
  const preset = TEMPLATE_PRESETS[templateId];
  const font = preset.fontFamily;
  const center = preset.centerAlign;
  const enabled = blocks.filter((b) => b.enabled);
  const { textColor: t } = colors;

  if (layout === "two-column") {
    // First "photo" block goes in the left column; rest in right column
    const photoBlock = enabled.find((b) => b.type === "photo");
    const rightBlocks = enabled.filter((b) => b.type !== "photo");
    const np = enabled.find((b) => b.config.type === "nameplate")?.config as NameplateBlockConfig | undefined;

    const leftTd = photoBlock
      ? `<td style="vertical-align:top;padding-right:14px;">
          ${renderPhotoBlock(photoBlock.config as PhotoBlockConfig, np)}
        </td>`
      : "";

    // Bold template uses accent header
    const isBold = templateId === "bold";
    const rightRows = rightBlocks.map((b) => renderBlockRow(b, colors, font, false, enabled)).join("\n");

    if (isBold) {
      const { accentColor: a } = colors;
      // Bold: header row with accent bg, then details below
      const npBlock = rightBlocks.find((b) => b.type === "nameplate");
      const otherBlocks = rightBlocks.filter((b) => b.type !== "nameplate");

      const headerContent = npBlock
        ? `<div style="font-size:17px;font-weight:700;color:#ffffff;">${esc((npBlock.config as NameplateBlockConfig).fullName || "Your Name")}</div>
           <div style="font-size:10px;color:rgba(255,255,255,0.75);text-transform:uppercase;letter-spacing:0.5px;margin-top:2px;">${esc((npBlock.config as NameplateBlockConfig).jobTitle || "Your Title")}${(npBlock.config as NameplateBlockConfig).company ? ` &mdash; ${esc((npBlock.config as NameplateBlockConfig).company)}` : ""}</div>`
        : "";

      const bodyRows = otherBlocks.map((b) => renderBlockRow(b, colors, font, false, enabled)).join("\n");

      return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${font};font-size:13px;line-height:1.4;max-width:400px;">
  <tr><td style="background:${a};padding:14px 16px;border-radius:8px 8px 0 0;">
    <table cellpadding="0" cellspacing="0" border="0"><tr>
      ${leftTd}
      <td style="vertical-align:middle;">${headerContent}</td>
    </tr></table>
  </td></tr>
  <tr><td style="padding:10px 16px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 8px 8px;font-size:12px;">
    <table cellpadding="0" cellspacing="0" border="0">${bodyRows}</table>
  </td></tr>
</table>`;
    }

    // Corporate: top border accent line
    const topBorder = templateId === "corporate" ? `border-top:4px solid ${colors.accentColor};padding-top:12px;` : "";
    const leftBorder = templateId === "classic" ? `border-left:3px solid ${colors.accentColor};padding-left:14px;` : "";

    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${font};font-size:13px;line-height:1.4;color:${t};${topBorder}">
  <tr>
    ${leftTd}
    <td style="vertical-align:top;${leftBorder}">
      <table cellpadding="0" cellspacing="0" border="0">${rightRows}</table>
    </td>
  </tr>
</table>`;
  }

  // Single column
  const rows = enabled.map((b) => renderBlockRow(b, colors, font, center, enabled)).join("\n");

  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${font};font-size:13px;line-height:1.4;color:${t};${center ? "max-width:440px;" : ""}">
  ${rows}
</table>`;
}

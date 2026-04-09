import type { SignatureConfig, SignatureColors } from "@/types/signature";

function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function socialIcons(config: SignatureConfig): string {
  const icons: string[] = [];
  if (config.instagram) {
    icons.push(
      `<a href="${esc(config.instagram)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-right:6px;text-decoration:none;">
        <img src="https://cdn-icons-png.flaticon.com/24/174/174855.png" alt="Instagram" width="18" height="18" style="border:0;display:block;" />
      </a>`
    );
  }
  if (config.facebook) {
    icons.push(
      `<a href="${esc(config.facebook)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-right:6px;text-decoration:none;">
        <img src="https://cdn-icons-png.flaticon.com/24/124/124010.png" alt="Facebook" width="18" height="18" style="border:0;display:block;" />
      </a>`
    );
  }
  if (config.linkedin) {
    icons.push(
      `<a href="${esc(config.linkedin)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-right:6px;text-decoration:none;">
        <img src="https://cdn-icons-png.flaticon.com/24/174/174857.png" alt="LinkedIn" width="18" height="18" style="border:0;display:block;" />
      </a>`
    );
  }
  return icons.length
    ? `<tr><td style="padding-top:8px;">${icons.join("")}</td></tr>`
    : "";
}

function photoHtml(config: SignatureConfig, size: number): string {
  if (config.photoUrl) {
    return `<img src="${esc(config.photoUrl)}" alt="${esc(config.fullName)}" width="${size}" height="${size}" style="border-radius:50%;display:block;border:0;object-fit:cover;width:${size}px;height:${size}px;" />`;
  }
  return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:linear-gradient(135deg,#e2e8f0,#cbd5e1);display:table-cell;vertical-align:middle;text-align:center;">
    <span style="color:#94a3b8;font-size:${Math.round(size * 0.35)}px;font-family:Arial,sans-serif;font-weight:600;">${config.fullName ? esc(config.fullName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)) : "?"}</span>
  </div>`;
}

function logoHtml(config: SignatureConfig): string {
  if (!config.logoUrl) return "";
  return `<tr><td style="padding-top:10px;">
    <img src="${esc(config.logoUrl)}" alt="${esc(config.company)}" height="28" style="border:0;display:block;height:28px;width:auto;" />
  </td></tr>`;
}

function contactLine(config: SignatureConfig, accent: string, muted: string): string {
  const parts: string[] = [];
  if (config.phone) parts.push(`<span style="color:${muted};">${esc(config.phone)}</span>`);
  if (config.email) parts.push(`<a href="mailto:${esc(config.email)}" style="color:${accent};text-decoration:none;">${esc(config.email)}</a>`);
  if (config.website) {
    const display = config.website.replace(/^https?:\/\//, "");
    parts.push(`<a href="${esc(config.website)}" target="_blank" rel="noopener noreferrer" style="color:${accent};text-decoration:none;">${esc(display)}</a>`);
  }
  return parts.join(`<span style="color:${muted};margin:0 6px;">|</span>`);
}

// ─── Classic ────────────────────────────────────────────────────────────────

export function generateClassic(config: SignatureConfig, colors: SignatureColors): string {
  const { accentColor: a, textColor: t, mutedColor: m } = colors;
  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.4;color:${t};">
  <tr>
    <td style="vertical-align:top;padding-right:14px;">
      ${photoHtml(config, 76)}
    </td>
    <td style="border-left:3px solid ${a};padding-left:14px;vertical-align:top;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr><td style="font-size:17px;font-weight:700;color:${t};padding-bottom:1px;">${esc(config.fullName || "Your Name")}</td></tr>
        <tr><td style="font-size:11px;color:${m};text-transform:uppercase;letter-spacing:0.5px;padding-bottom:8px;">${esc(config.jobTitle || "Your Title")}${config.company ? ` — ${esc(config.company)}` : ""}</td></tr>
        <tr><td style="font-size:12px;">${contactLine(config, a, m)}</td></tr>
        ${socialIcons(config)}
        ${logoHtml(config)}
      </table>
    </td>
  </tr>
</table>`;
}

// ─── Minimal ────────────────────────────────────────────────────────────────

export function generateMinimal(config: SignatureConfig, colors: SignatureColors): string {
  const { accentColor: a, textColor: t, mutedColor: m } = colors;
  const contactParts: string[] = [];
  if (config.phone) contactParts.push(esc(config.phone));
  if (config.email) contactParts.push(`<a href="mailto:${esc(config.email)}" style="color:${a};text-decoration:none;">${esc(config.email)}</a>`);
  if (config.website) {
    const d = config.website.replace(/^https?:\/\//, "");
    contactParts.push(`<a href="${esc(config.website)}" target="_blank" style="color:${a};text-decoration:none;">${esc(d)}</a>`);
  }

  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:${t};">
  <tr><td style="padding-bottom:4px;">
    <strong style="font-size:14px;color:${t};">${esc(config.fullName || "Your Name")}</strong>
    ${config.jobTitle ? `<span style="color:${m};"> | ${esc(config.jobTitle)}</span>` : ""}
    ${config.company ? `<span style="color:${m};"> | ${esc(config.company)}</span>` : ""}
  </td></tr>
  <tr><td style="border-top:1px solid ${a};padding-top:6px;color:${m};">
    ${contactParts.join(`<span style="margin:0 5px;color:${m};">&middot;</span>`)}
  </td></tr>
  ${socialIcons(config)}
  ${logoHtml(config)}
</table>`;
}

// ─── Bold ───────────────────────────────────────────────────────────────────

export function generateBold(config: SignatureConfig, colors: SignatureColors): string {
  const { accentColor: a, mutedColor: m } = colors;
  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.4;max-width:400px;">
  <tr>
    <td style="background:${a};padding:14px 16px;border-radius:8px 8px 0 0;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align:middle;padding-right:12px;">${photoHtml(config, 52)}</td>
          <td style="vertical-align:middle;">
            <div style="font-size:17px;font-weight:700;color:#ffffff;">${esc(config.fullName || "Your Name")}</div>
            <div style="font-size:10px;color:rgba(255,255,255,0.75);text-transform:uppercase;letter-spacing:0.5px;margin-top:2px;">${esc(config.jobTitle || "Your Title")}${config.company ? ` — ${esc(config.company)}` : ""}</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="padding:10px 16px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 8px 8px;font-size:12px;">
      <table cellpadding="0" cellspacing="0" border="0">
        ${config.phone ? `<tr><td style="color:${m};padding-bottom:2px;">${esc(config.phone)}</td></tr>` : ""}
        ${config.email ? `<tr><td style="padding-bottom:2px;"><a href="mailto:${esc(config.email)}" style="color:${a};text-decoration:none;">${esc(config.email)}</a></td></tr>` : ""}
        ${config.website ? `<tr><td style="padding-bottom:2px;"><a href="${esc(config.website)}" target="_blank" style="color:${a};text-decoration:none;">${esc(config.website.replace(/^https?:\/\//, ""))}</a></td></tr>` : ""}
        ${socialIcons(config)}
        ${logoHtml(config)}
      </table>
    </td>
  </tr>
</table>`;
}

// ─── Elegant ────────────────────────────────────────────────────────────────

export function generateElegant(config: SignatureConfig, colors: SignatureColors): string {
  const { accentColor: a, textColor: t, mutedColor: m } = colors;
  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Georgia,'Times New Roman',serif;font-size:13px;line-height:1.5;color:${t};max-width:440px;">
  <tr>
    <td style="text-align:center;padding-bottom:12px;">
      ${config.photoUrl ? photoHtml(config, 72) : ""}
    </td>
  </tr>
  <tr>
    <td style="text-align:center;padding-bottom:4px;">
      <span style="font-size:20px;font-weight:700;letter-spacing:1px;color:${t};">${esc((config.fullName || "Your Name").toUpperCase())}</span>
    </td>
  </tr>
  <tr>
    <td style="text-align:center;padding-bottom:10px;">
      <span style="font-size:11px;color:${m};text-transform:uppercase;letter-spacing:2px;">${esc(config.jobTitle || "Your Title")}${config.company ? ` &nbsp;&bull;&nbsp; ${esc(config.company)}` : ""}</span>
    </td>
  </tr>
  <tr>
    <td style="padding:0 40px;">
      <div style="border-top:1px solid ${a};margin-bottom:10px;"></div>
    </td>
  </tr>
  <tr>
    <td style="text-align:center;font-size:12px;font-family:Arial,sans-serif;color:${m};">
      ${contactLine(config, a, m)}
    </td>
  </tr>
  ${socialIcons(config) ? `<tr><td style="text-align:center;padding-top:8px;"><table cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">${socialIcons(config)}</table></td></tr>` : ""}
  ${logoHtml(config) ? `<tr><td style="text-align:center;">${logoHtml(config)}</td></tr>` : ""}
</table>`;
}

// ─── Corporate ──────────────────────────────────────────────────────────────

export function generateCorporate(config: SignatureConfig, colors: SignatureColors): string {
  const { accentColor: a, textColor: t, mutedColor: m } = colors;
  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.4;color:${t};border-top:4px solid ${a};padding-top:12px;">
  <tr>
    <td style="vertical-align:top;padding-right:16px;">
      ${photoHtml(config, 64)}
    </td>
    <td style="vertical-align:top;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr><td style="font-size:16px;font-weight:700;color:${t};padding-bottom:1px;">${esc(config.fullName || "Your Name")}</td></tr>
        <tr><td style="font-size:12px;color:${a};padding-bottom:6px;">${esc(config.jobTitle || "Your Title")}${config.company ? ` | ${esc(config.company)}` : ""}</td></tr>
        <tr><td style="font-size:11px;color:${m};">
          ${config.phone ? `${esc(config.phone)}<br/>` : ""}
          ${config.email ? `<a href="mailto:${esc(config.email)}" style="color:${a};text-decoration:none;">${esc(config.email)}</a><br/>` : ""}
          ${config.website ? `<a href="${esc(config.website)}" target="_blank" style="color:${a};text-decoration:none;">${esc(config.website.replace(/^https?:\/\//, ""))}</a>` : ""}
        </td></tr>
        ${socialIcons(config)}
        ${logoHtml(config)}
      </table>
    </td>
  </tr>
</table>`;
}

// ─── Template map ───────────────────────────────────────────────────────────

export type TemplateId = "classic" | "minimal" | "bold" | "elegant" | "corporate";

export const TEMPLATE_LIST: Array<{ id: TemplateId; name: string }> = [
  { id: "classic", name: "Classic" },
  { id: "minimal", name: "Minimal" },
  { id: "bold", name: "Bold" },
  { id: "elegant", name: "Elegant" },
  { id: "corporate", name: "Corporate" },
];

export const generators: Record<TemplateId, (config: SignatureConfig, colors: SignatureColors) => string> = {
  classic: generateClassic,
  minimal: generateMinimal,
  bold: generateBold,
  elegant: generateElegant,
  corporate: generateCorporate,
};

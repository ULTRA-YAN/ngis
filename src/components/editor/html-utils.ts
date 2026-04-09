export function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function photoHtml(url: string, name: string, size: number, shape: "circle" | "square" | "rounded" = "circle"): string {
  const radius = shape === "circle" ? "50%" : shape === "rounded" ? "8px" : "0";
  if (url) {
    return `<img src="${esc(url)}" alt="${esc(name)}" width="${size}" height="${size}" style="border-radius:${radius};display:block;border:0;object-fit:cover;width:${size}px;height:${size}px;" />`;
  }
  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";
  return `<div style="width:${size}px;height:${size}px;border-radius:${radius};background:linear-gradient(135deg,#e2e8f0,#cbd5e1);display:table-cell;vertical-align:middle;text-align:center;">
    <span style="color:#94a3b8;font-size:${Math.round(size * 0.35)}px;font-family:Arial,sans-serif;font-weight:600;">${esc(initials)}</span>
  </div>`;
}

export function logoHtml(url: string, company: string, height: number = 28): string {
  if (!url) return "";
  return `<img src="${esc(url)}" alt="${esc(company)}" height="${height}" style="border:0;display:block;height:${height}px;width:auto;" />`;
}

export function socialIconsHtml(instagram: string, facebook: string, linkedin: string, size: number = 18): string {
  const icons: string[] = [];
  if (instagram) {
    icons.push(`<a href="${esc(instagram)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-right:6px;text-decoration:none;">
      <img src="https://cdn-icons-png.flaticon.com/24/174/174855.png" alt="Instagram" width="${size}" height="${size}" style="border:0;display:block;" />
    </a>`);
  }
  if (facebook) {
    icons.push(`<a href="${esc(facebook)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-right:6px;text-decoration:none;">
      <img src="https://cdn-icons-png.flaticon.com/24/124/124010.png" alt="Facebook" width="${size}" height="${size}" style="border:0;display:block;" />
    </a>`);
  }
  if (linkedin) {
    icons.push(`<a href="${esc(linkedin)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-right:6px;text-decoration:none;">
      <img src="https://cdn-icons-png.flaticon.com/24/174/174857.png" alt="LinkedIn" width="${size}" height="${size}" style="border:0;display:block;" />
    </a>`);
  }
  return icons.join("");
}

export function contactLineHtml(
  phone: string,
  email: string,
  website: string,
  accent: string,
  muted: string,
  layout: "inline" | "stacked" = "inline"
): string {
  if (layout === "stacked") {
    const lines: string[] = [];
    if (phone) lines.push(`<tr><td style="color:${muted};padding-bottom:2px;">${esc(phone)}</td></tr>`);
    if (email) lines.push(`<tr><td style="padding-bottom:2px;"><a href="mailto:${esc(email)}" style="color:${accent};text-decoration:none;">${esc(email)}</a></td></tr>`);
    if (website) {
      const d = website.replace(/^https?:\/\//, "");
      lines.push(`<tr><td style="padding-bottom:2px;"><a href="${esc(website)}" target="_blank" style="color:${accent};text-decoration:none;">${esc(d)}</a></td></tr>`);
    }
    return `<table cellpadding="0" cellspacing="0" border="0">${lines.join("")}</table>`;
  }

  const parts: string[] = [];
  if (phone) parts.push(`<span style="color:${muted};">${esc(phone)}</span>`);
  if (email) parts.push(`<a href="mailto:${esc(email)}" style="color:${accent};text-decoration:none;">${esc(email)}</a>`);
  if (website) {
    const d = website.replace(/^https?:\/\//, "");
    parts.push(`<a href="${esc(website)}" target="_blank" style="color:${accent};text-decoration:none;">${esc(d)}</a>`);
  }
  return parts.join(`<span style="color:${muted};margin:0 6px;">|</span>`);
}

"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { ChevronRight, User, Phone, Globe, Share2, Image } from "lucide-react";
import type { SignatureConfig, SignatureColors } from "@/types/signature";

interface SignatureFormProps {
  config: SignatureConfig;
  colors: SignatureColors;
  template: string;
  templates: Array<{ id: string; name: string; preview: string }>;
  onConfigChange: (config: SignatureConfig) => void;
  onColorsChange: (colors: SignatureColors) => void;
  onTemplateChange: (id: string) => void;
}

function Section({
  icon: Icon,
  title,
  children,
  defaultOpen = true,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[var(--card-border)] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-5 py-3.5 text-left hover:bg-[var(--background)]/50 transition-colors"
      >
        <Icon className="h-4 w-4 text-[var(--accent)]" />
        <span className="text-sm font-semibold flex-1">{title}</span>
        <ChevronRight
          className={cn(
            "h-4 w-4 text-[var(--muted)] transition-transform",
            open && "rotate-90"
          )}
        />
      </button>
      {open && <div className="px-5 pb-5 space-y-4">{children}</div>}
    </div>
  );
}

export default function SignatureForm({
  config,
  colors,
  template,
  templates,
  onConfigChange,
  onColorsChange,
  onTemplateChange,
}: SignatureFormProps) {
  const update = (field: keyof SignatureConfig, value: string) => {
    onConfigChange({ ...config, [field]: value });
  };

  const updateColor = (field: keyof SignatureColors, value: string) => {
    onColorsChange({ ...colors, [field]: value });
  };

  // Compute completeness
  const filled = [
    config.fullName,
    config.jobTitle,
    config.company,
    config.phone,
    config.email,
    config.website,
  ].filter(Boolean).length;
  const total = 6;
  const pct = Math.round((filled / total) * 100);

  return (
    <div className="flex flex-col h-full">
      {/* Progress */}
      <div className="px-5 py-3 border-b border-[var(--card-border)]">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-[var(--muted)]">
            {pct === 100
              ? "Signature complete! Copy it below."
              : pct >= 66
                ? "Almost there!"
                : pct >= 33
                  ? "Looking good!"
                  : "Let's get started"}
          </span>
          <span className="text-xs text-[var(--muted)]">{filled}/{total}</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--background)] overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              pct === 100 ? "bg-[var(--success)]" : "bg-[var(--accent)]"
            )}
            style={{ width: `${pct}%` }}
          />
        </div>
        {pct < 100 && (
          <p className="mt-1.5 text-[10px] text-[var(--muted)]">
            {!config.fullName && "Add your name"}
            {config.fullName && !config.email && "Add your email"}
            {config.fullName && config.email && !config.phone && "Add a phone number"}
            {config.fullName && config.email && config.phone && !config.website && "Add your website"}
          </p>
        )}
      </div>

      {/* Template picker */}
      <div className="px-5 py-4 border-b border-[var(--card-border)]">
        <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide mb-3">
          Template
        </p>
        <div className="grid grid-cols-3 gap-2">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => onTemplateChange(t.id)}
              className={cn(
                "rounded-lg border-2 overflow-hidden text-left transition-all",
                template === t.id
                  ? "border-[var(--accent)] shadow-md shadow-[var(--accent)]/10"
                  : "border-[var(--card-border)] hover:border-[var(--muted)]"
              )}
            >
              <div className="h-14 overflow-hidden bg-white relative">
                <div
                  className="absolute top-0.5 left-0.5 w-[300%] origin-top-left scale-[0.32]"
                  dangerouslySetInnerHTML={{ __html: t.preview }}
                />
              </div>
              <div className="px-2 py-1 text-[10px] font-medium text-center bg-[var(--background)]">
                {t.name}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable form sections */}
      <div className="flex-1 overflow-y-auto">
        <Section icon={User} title="Personal Info">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Full Name"
              value={config.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              placeholder="Jane Smith"
            />
            <Input
              label="Job Title"
              value={config.jobTitle}
              onChange={(e) => update("jobTitle", e.target.value)}
              placeholder="Photographer"
            />
          </div>
          <Input
            label="Company"
            value={config.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder="Smith Photography"
          />
        </Section>

        <Section icon={Phone} title="Contact">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Phone"
              type="tel"
              value={config.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+1 (555) 123-4567"
            />
            <Input
              label="Email"
              type="email"
              value={config.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="jane@example.com"
            />
          </div>
          <Input
            label="Website"
            type="url"
            value={config.website}
            onChange={(e) => update("website", e.target.value)}
            placeholder="https://janephotography.com"
          />
        </Section>

        <Section icon={Share2} title="Social Links" defaultOpen={false}>
          <Input
            label="Instagram"
            type="url"
            value={config.instagram}
            onChange={(e) => update("instagram", e.target.value)}
            placeholder="https://instagram.com/yourhandle"
          />
          <Input
            label="Facebook"
            type="url"
            value={config.facebook}
            onChange={(e) => update("facebook", e.target.value)}
            placeholder="https://facebook.com/yourpage"
          />
          <Input
            label="LinkedIn"
            type="url"
            value={config.linkedin}
            onChange={(e) => update("linkedin", e.target.value)}
            placeholder="https://linkedin.com/in/yourprofile"
          />
        </Section>

        <Section icon={Image} title="Images" defaultOpen={false}>
          <Input
            label="Profile Photo URL"
            type="url"
            value={config.photoUrl}
            onChange={(e) => update("photoUrl", e.target.value)}
            placeholder="https://example.com/photo.jpg"
            helperText="Paste any image or animated GIF URL"
          />
          <Input
            label="Logo URL"
            type="url"
            value={config.logoUrl}
            onChange={(e) => update("logoUrl", e.target.value)}
            placeholder="https://example.com/logo.png"
            helperText="Your company logo (animated GIF supported)"
          />
        </Section>

        {/* Colors */}
        <Section icon={Globe} title="Colors" defaultOpen={false}>
          {([
            { key: "accentColor" as const, label: "Accent / Links" },
            { key: "textColor" as const, label: "Text" },
            { key: "mutedColor" as const, label: "Secondary text" },
          ]).map((c) => (
            <div key={c.key} className="flex items-center gap-3">
              <input
                type="color"
                value={colors[c.key]}
                onChange={(e) => updateColor(c.key, e.target.value)}
                className="h-8 w-8 cursor-pointer rounded-lg border border-[var(--card-border)] bg-transparent p-0.5"
              />
              <span className="text-sm flex-1">{c.label}</span>
              <span className="text-xs text-[var(--muted)] font-mono">
                {colors[c.key]}
              </span>
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}

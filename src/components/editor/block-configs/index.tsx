"use client";

import type { BlockConfig } from "@/types/blocks";
import { Input } from "@/components/ui/input";

interface BlockConfigFormProps {
  config: BlockConfig;
  onChange: (config: BlockConfig) => void;
}

export function BlockConfigForm({ config, onChange }: BlockConfigFormProps) {
  switch (config.type) {
    case "photo":
      return (
        <div className="space-y-3">
          <Input
            label="Photo URL"
            type="url"
            value={config.url}
            onChange={(e) => onChange({ ...config, url: e.target.value })}
            placeholder="https://example.com/photo.jpg"
            helperText="Paste any image or animated GIF URL"
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1.5">Size</label>
              <select
                value={config.size}
                onChange={(e) => onChange({ ...config, size: Number(e.target.value) })}
                className="input"
              >
                <option value={48}>Small (48px)</option>
                <option value={64}>Medium (64px)</option>
                <option value={76}>Large (76px)</option>
                <option value={96}>XL (96px)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Shape</label>
              <select
                value={config.shape}
                onChange={(e) => onChange({ ...config, shape: e.target.value as "circle" | "square" | "rounded" })}
                className="input"
              >
                <option value="circle">Circle</option>
                <option value="rounded">Rounded</option>
                <option value="square">Square</option>
              </select>
            </div>
          </div>
        </div>
      );

    case "nameplate":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Full Name"
              value={config.fullName}
              onChange={(e) => onChange({ ...config, fullName: e.target.value })}
              placeholder="Jane Smith"
            />
            <Input
              label="Job Title"
              value={config.jobTitle}
              onChange={(e) => onChange({ ...config, jobTitle: e.target.value })}
              placeholder="Photographer"
            />
          </div>
          <Input
            label="Company"
            value={config.company}
            onChange={(e) => onChange({ ...config, company: e.target.value })}
            placeholder="Smith Photography"
          />
        </div>
      );

    case "contact-info":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Phone"
              type="tel"
              value={config.phone}
              onChange={(e) => onChange({ ...config, phone: e.target.value })}
              placeholder="+1 (555) 123-4567"
            />
            <Input
              label="Email"
              type="email"
              value={config.email}
              onChange={(e) => onChange({ ...config, email: e.target.value })}
              placeholder="jane@example.com"
            />
          </div>
          <Input
            label="Website"
            type="url"
            value={config.website}
            onChange={(e) => onChange({ ...config, website: e.target.value })}
            placeholder="https://example.com"
          />
          <div>
            <label className="block text-sm font-medium mb-1.5">Layout</label>
            <select
              value={config.layout}
              onChange={(e) => onChange({ ...config, layout: e.target.value as "inline" | "stacked" })}
              className="input"
            >
              <option value="inline">Inline (pipe-separated)</option>
              <option value="stacked">Stacked (one per line)</option>
            </select>
          </div>
        </div>
      );

    case "social-icons":
      return (
        <div className="space-y-3">
          <Input
            label="Instagram"
            type="url"
            value={config.instagram}
            onChange={(e) => onChange({ ...config, instagram: e.target.value })}
            placeholder="https://instagram.com/handle"
          />
          <Input
            label="Facebook"
            type="url"
            value={config.facebook}
            onChange={(e) => onChange({ ...config, facebook: e.target.value })}
            placeholder="https://facebook.com/page"
          />
          <Input
            label="LinkedIn"
            type="url"
            value={config.linkedin}
            onChange={(e) => onChange({ ...config, linkedin: e.target.value })}
            placeholder="https://linkedin.com/in/profile"
          />
          <div>
            <label className="block text-sm font-medium mb-1.5">Icon Size</label>
            <select
              value={config.iconSize}
              onChange={(e) => onChange({ ...config, iconSize: Number(e.target.value) })}
              className="input"
            >
              <option value={16}>Small (16px)</option>
              <option value={18}>Medium (18px)</option>
              <option value={24}>Large (24px)</option>
            </select>
          </div>
        </div>
      );

    case "logo":
      return (
        <div className="space-y-3">
          <Input
            label="Logo URL"
            type="url"
            value={config.url}
            onChange={(e) => onChange({ ...config, url: e.target.value })}
            placeholder="https://example.com/logo.png"
            helperText="Your company logo (animated GIF supported)"
          />
          <div>
            <label className="block text-sm font-medium mb-1.5">Height</label>
            <select
              value={config.height}
              onChange={(e) => onChange({ ...config, height: Number(e.target.value) })}
              className="input"
            >
              <option value={24}>Small (24px)</option>
              <option value={28}>Medium (28px)</option>
              <option value={36}>Large (36px)</option>
              <option value={48}>XL (48px)</option>
            </select>
          </div>
        </div>
      );

    case "divider":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1.5">Style</label>
              <select
                value={config.style}
                onChange={(e) => onChange({ ...config, style: e.target.value as "solid" | "dashed" | "dotted" })}
                className="input"
              >
                <option value="solid">Solid</option>
                <option value="dashed">Dashed</option>
                <option value="dotted">Dotted</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Width</label>
              <select
                value={config.width}
                onChange={(e) => onChange({ ...config, width: e.target.value as "full" | "half" | "third" })}
                className="input"
              >
                <option value="full">Full</option>
                <option value="half">Half</option>
                <option value="third">Third</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={config.color || "#000000"}
              onChange={(e) => onChange({ ...config, color: e.target.value })}
              className="h-8 w-8 cursor-pointer rounded border border-[var(--card-border)] bg-transparent p-0.5"
            />
            <span className="text-sm">Color (leave default to use accent)</span>
          </div>
        </div>
      );

    case "cta-banner":
      return (
        <div className="space-y-3">
          <Input
            label="Button Text"
            value={config.text}
            onChange={(e) => onChange({ ...config, text: e.target.value })}
            placeholder="Book a meeting"
          />
          <Input
            label="Button URL"
            type="url"
            value={config.url}
            onChange={(e) => onChange({ ...config, url: e.target.value })}
            placeholder="https://calendly.com/you"
          />
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={config.backgroundColor}
                onChange={(e) => onChange({ ...config, backgroundColor: e.target.value })}
                className="h-8 w-8 cursor-pointer rounded border border-[var(--card-border)] bg-transparent p-0.5"
              />
              <span className="text-xs">Background</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={config.textColor}
                onChange={(e) => onChange({ ...config, textColor: e.target.value })}
                className="h-8 w-8 cursor-pointer rounded border border-[var(--card-border)] bg-transparent p-0.5"
              />
              <span className="text-xs">Text</span>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}

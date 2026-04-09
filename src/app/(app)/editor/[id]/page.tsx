"use client";

import { useState, useMemo, useCallback } from "react";
import { Copy, Check, Code, Eye, Download, Palette, ChevronRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import BlockList from "@/components/editor/block-list";
import LayoutSelector from "@/components/editor/layout-selector";
import SignaturePreview from "@/components/editor/signature-preview";
import WelcomeOverlay from "@/components/editor/welcome-overlay";
import TestEmailModal from "@/components/editor/test-email-modal";
import { renderBlocksToHtml } from "@/components/editor/block-html-renderer";
import { TEMPLATE_PRESETS, TEMPLATE_LIST, type TemplateId } from "@/lib/blocks/presets";
import { createDemoBlocks } from "@/lib/blocks/defaults";
import { cn, copyToClipboard } from "@/lib/utils";
import { useOnboarding } from "@/hooks/use-onboarding";
import { celebrateFirstCopy } from "@/lib/confetti";
import { DEFAULT_SIGNATURE_COLORS, type SignatureColors } from "@/types/signature";
import type { SignatureBlock, LayoutMode, BlockConfig } from "@/types/blocks";

export default function EditorPage() {
  const [blocks, setBlocks] = useState<SignatureBlock[]>(createDemoBlocks);
  const [layout, setLayout] = useState<LayoutMode>("two-column");
  const [colors, setColors] = useState<SignatureColors>(DEFAULT_SIGNATURE_COLORS);
  const [template, setTemplate] = useState<TemplateId>("classic");
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);
  const [colorsOpen, setColorsOpen] = useState(false);
  const [testModalOpen, setTestModalOpen] = useState(false);
  const onboarding = useOnboarding();

  const html = useMemo(
    () => renderBlocksToHtml(blocks, layout, colors, template),
    [blocks, layout, colors, template]
  );

  // Generate template previews using current block data
  const templatePreviews = useMemo(
    () =>
      TEMPLATE_LIST.map((t) => {
        const preset = TEMPLATE_PRESETS[t.id];
        return {
          ...t,
          preview: renderBlocksToHtml(blocks, preset.layout, colors, t.id),
        };
      }),
    [blocks, colors]
  );

  const handleTemplateChange = useCallback(
    (id: TemplateId) => {
      const preset = TEMPLATE_PRESETS[id];
      setTemplate(id);
      setLayout(preset.layout);

      // Rearrange blocks to match preset order, preserving user data
      setBlocks((prev) => {
        const blockMap = new Map(prev.map((b) => [b.type, b]));
        return prev
          .slice()
          .sort((a, b) => {
            const ai = preset.blockOrder.indexOf(a.type);
            const bi = preset.blockOrder.indexOf(b.type);
            return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
          })
          .map((block) => ({
            ...block,
            enabled: !preset.disabledBlocks.includes(block.type)
              ? true
              : blockMap.get(block.type)?.enabled ?? !preset.disabledBlocks.includes(block.type),
          }));
      });
    },
    []
  );

  const handleCopy = async () => {
    const ok = await copyToClipboard(html);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      if (!onboarding.state.hasCopiedFirstSignature) {
        onboarding.markFirstCopy();
        celebrateFirstCopy();
      }
    }
  };

  const updateColor = (field: keyof SignatureColors, value: string) => {
    setColors((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      {/* Test email modal */}
      <TestEmailModal
        open={testModalOpen}
        onClose={() => setTestModalOpen(false)}
        signatureHtml={html}
      />

      {onboarding.isShowingOverlay && onboarding.state.currentStep && (
        <WelcomeOverlay
          currentStep={onboarding.state.currentStep}
          onNext={onboarding.advanceStep}
          onSkip={onboarding.dismiss}
        />
      )}

      <div className="flex h-[calc(100vh-48px)] -m-6 lg:-m-8">
        {/* Left: Block editor sidebar */}
        <div className="w-[380px] shrink-0 border-r border-[var(--card-border)] bg-[var(--card)] flex flex-col overflow-hidden">
          {/* Template picker */}
          <div className="px-4 py-3 border-b border-[var(--card-border)]">
            <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide mb-2">
              Template
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {templatePreviews.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleTemplateChange(t.id)}
                  className={cn(
                    "rounded-lg border-2 overflow-hidden transition-all",
                    template === t.id
                      ? "border-[var(--accent)] shadow-sm"
                      : "border-[var(--card-border)] hover:border-[var(--muted)]"
                  )}
                >
                  <div className="h-10 overflow-hidden bg-white relative">
                    <div
                      className="absolute top-0 left-0 w-[350%] origin-top-left scale-[0.28]"
                      dangerouslySetInnerHTML={{ __html: t.preview }}
                    />
                  </div>
                  <div className="px-1 py-0.5 text-[8px] font-medium text-center truncate">
                    {t.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Layout selector */}
          <div className="px-4 py-3 border-b border-[var(--card-border)]">
            <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide mb-2">
              Layout
            </p>
            <LayoutSelector layout={layout} onChange={setLayout} />
          </div>

          {/* Block list (scrollable) */}
          <div className="flex-1 overflow-y-auto px-4 py-3">
            <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide mb-2">
              Blocks — drag to reorder
            </p>
            <BlockList blocks={blocks} onChange={setBlocks} />
          </div>

          {/* Colors */}
          <div className="border-t border-[var(--card-border)]">
            <button
              onClick={() => setColorsOpen(!colorsOpen)}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm hover:bg-[var(--background)]/50 transition-colors"
            >
              <Palette className="h-4 w-4 text-[var(--accent)]" />
              <span className="font-medium flex-1 text-left">Colors</span>
              <ChevronRight className={cn("h-4 w-4 text-[var(--muted)] transition-transform", colorsOpen && "rotate-90")} />
            </button>
            {colorsOpen && (
              <div className="px-4 pb-3 space-y-2">
                {([
                  { key: "accentColor" as const, label: "Accent" },
                  { key: "textColor" as const, label: "Text" },
                  { key: "mutedColor" as const, label: "Secondary" },
                ]).map((c) => (
                  <div key={c.key} className="flex items-center gap-3">
                    <input
                      type="color"
                      value={colors[c.key]}
                      onChange={(e) => updateColor(c.key, e.target.value)}
                      className="h-7 w-7 cursor-pointer rounded border border-[var(--card-border)] bg-transparent p-0.5"
                    />
                    <span className="text-xs flex-1">{c.label}</span>
                    <span className="text-[10px] text-[var(--muted)] font-mono">{colors[c.key]}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Preview + Actions */}
        <div className="flex-1 flex flex-col bg-[var(--background)]">
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-[var(--card-border)] px-6 py-3">
            <div className="flex items-center gap-1 rounded-lg bg-[var(--card)] p-1">
              <button
                onClick={() => setTab("preview")}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  tab === "preview"
                    ? "bg-[var(--background)] text-[var(--foreground)] shadow-sm"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                )}
              >
                <Eye className="h-3.5 w-3.5" />
                Preview
              </button>
              <button
                onClick={() => setTab("code")}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  tab === "code"
                    ? "bg-[var(--background)] text-[var(--foreground)] shadow-sm"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                )}
              >
                <Code className="h-3.5 w-3.5" />
                HTML
              </button>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setTestModalOpen(true)}>
                <Mail className="h-3.5 w-3.5" />
                Send test
              </Button>
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? (
                  <><Check className="h-3.5 w-3.5 text-[var(--success)]" /> Copied!</>
                ) : (
                  <><Copy className="h-3.5 w-3.5" /> Copy HTML</>
                )}
              </Button>
              <Button size="sm" onClick={handleCopy}>
                <Download className="h-3.5 w-3.5" />
                Export
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {tab === "preview" ? (
              <SignaturePreview html={html} />
            ) : (
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
                <div className="flex items-center justify-between border-b border-[var(--card-border)] px-4 py-2">
                  <span className="text-xs font-medium text-[var(--muted)]">
                    HTML — paste this into your email client settings
                  </span>
                  <button onClick={handleCopy} className="text-xs text-[var(--accent)] hover:underline">
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-[var(--muted)] overflow-x-auto whitespace-pre-wrap max-h-[60vh]">
                  {html}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

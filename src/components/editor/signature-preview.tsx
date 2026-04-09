"use client";

import { Monitor, Smartphone, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

type ViewMode = "desktop" | "mobile" | "dark";

interface SignaturePreviewProps {
  html: string;
}

export default function SignaturePreview({ html }: SignaturePreviewProps) {
  const [view, setView] = useState<ViewMode>("desktop");

  return (
    <div className="space-y-3">
      {/* View toggles */}
      <div className="flex items-center gap-1 rounded-lg bg-[var(--background)] p-1 w-fit">
        {([
          { mode: "desktop" as const, icon: Monitor, label: "Desktop" },
          { mode: "mobile" as const, icon: Smartphone, label: "Mobile" },
          { mode: "dark" as const, icon: Moon, label: "Dark Mode" },
        ]).map(({ mode, icon: Icon, label }) => (
          <button
            key={mode}
            onClick={() => setView(mode)}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              view === mode
                ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                : "text-[var(--muted)] hover:text-[var(--foreground)]"
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Preview frame */}
      <div
        className={cn(
          "rounded-xl border border-[var(--card-border)] overflow-hidden transition-all",
          view === "mobile" ? "max-w-[375px] mx-auto" : "",
        )}
      >
        {/* Email client chrome */}
        <div className={cn(
          "border-b px-4 py-2.5 text-xs",
          view === "dark"
            ? "bg-[#1a1a2e] border-[#2a2a40] text-[#8888aa]"
            : "bg-[#f5f5f5] border-[#e0e0e0] text-[#666]"
        )}>
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#27ca3f]" />
            </div>
            <span className="ml-2 font-medium">Email Preview</span>
          </div>
        </div>

        {/* Mock email header */}
        <div className={cn(
          "border-b px-4 py-3 text-xs space-y-1",
          view === "dark"
            ? "bg-[#12122a] border-[#2a2a40]"
            : "bg-white border-[#e8e8e8]"
        )}>
          <div className="flex gap-2">
            <span className={view === "dark" ? "text-[#666]" : "text-[#999]"}>From:</span>
            <span className={view === "dark" ? "text-[#ccc]" : "text-[#333]"}>you@yourcompany.com</span>
          </div>
          <div className="flex gap-2">
            <span className={view === "dark" ? "text-[#666]" : "text-[#999]"}>To:</span>
            <span className={view === "dark" ? "text-[#ccc]" : "text-[#333]"}>client@example.com</span>
          </div>
          <div className="flex gap-2">
            <span className={view === "dark" ? "text-[#666]" : "text-[#999]"}>Subject:</span>
            <span className={view === "dark" ? "text-[#ccc]" : "text-[#333]"}>Re: Project Update</span>
          </div>
        </div>

        {/* Email body with signature */}
        <div className={cn(
          "px-4 py-5",
          view === "dark" ? "bg-[#12122a]" : "bg-white"
        )}>
          {/* Fake email body */}
          <div className={cn(
            "text-sm mb-6 space-y-3",
            view === "dark" ? "text-[#ccc]" : "text-[#333]"
          )}>
            <p>Hi there,</p>
            <p>Thanks for reaching out! I&apos;d love to discuss this further. Let me know when you&apos;re available for a quick call.</p>
            <p>Best regards,</p>
          </div>

          {/* Signature separator */}
          <div className={cn(
            "border-t pt-4",
            view === "dark" ? "border-[#2a2a40]" : "border-[#e8e8e8]"
          )}>
            <div dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { type OnboardingStep } from "@/types/onboarding";
import { Button } from "@/components/ui/button";
import { Palette, UserPen, Copy, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface WelcomeOverlayProps {
  currentStep: OnboardingStep;
  onNext: () => void;
  onSkip: () => void;
}

const STEPS: Array<{
  id: OnboardingStep;
  icon: React.ElementType;
  title: string;
  desc: string;
}> = [
  {
    id: "choose-template",
    icon: Palette,
    title: "Pick a template",
    desc: "Choose a layout that matches your style. You can always switch later.",
  },
  {
    id: "enter-info",
    icon: UserPen,
    title: "Add your details",
    desc: "Fill in your name, contact info, and social links. The preview updates live.",
  },
  {
    id: "copy-paste",
    icon: Copy,
    title: "Copy and paste",
    desc: "Hit Copy HTML and paste it into your email client settings. Done!",
  },
];

export default function WelcomeOverlay({
  currentStep,
  onNext,
  onSkip,
}: WelcomeOverlayProps) {
  const stepIdx = STEPS.findIndex((s) => s.id === currentStep);
  const step = STEPS[stepIdx];
  if (!step) return null;

  const Icon = step.icon;
  const isLast = stepIdx === STEPS.length - 1;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center pointer-events-none">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30 pointer-events-auto" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-sm rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-8 shadow-2xl pointer-events-auto text-center">
        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === stepIdx
                  ? "w-8 bg-[var(--accent)]"
                  : i < stepIdx
                    ? "w-4 bg-[var(--accent)]/40"
                    : "w-4 bg-[var(--card-border)]"
              )}
            />
          ))}
        </div>

        {/* Icon */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)]/10">
          <Icon className="h-7 w-7 text-[var(--accent)]" />
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
        <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
          {step.desc}
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-2">
          <Button onClick={onNext} className="w-full">
            {isLast ? "Let's go!" : "Next"}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <button
            onClick={onSkip}
            className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Skip guide
          </button>
        </div>

        {/* Step count */}
        <p className="mt-4 text-xs text-[var(--muted)]">
          Step {stepIdx + 1} of {STEPS.length}
        </p>
      </div>
    </div>
  );
}

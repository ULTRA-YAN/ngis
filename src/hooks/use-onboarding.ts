"use client";

import { useState, useEffect, useCallback } from "react";
import {
  type OnboardingState,
  type OnboardingStep,
  INITIAL_ONBOARDING,
} from "@/types/onboarding";

const STORAGE_KEY = "sigcraft-onboarding";

const STEPS: OnboardingStep[] = ["choose-template", "enter-info", "copy-paste"];

export function useOnboarding() {
  const [state, setState] = useState<OnboardingState>(INITIAL_ONBOARDING);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setState(JSON.parse(stored));
      } catch {
        // ignore
      }
    }
    setLoaded(true);
  }, []);

  const persist = useCallback((next: OnboardingState) => {
    setState(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const advanceStep = useCallback(() => {
    setState((prev) => {
      const idx = prev.currentStep ? STEPS.indexOf(prev.currentStep) : -1;
      const nextIdx = idx + 1;
      const next: OnboardingState =
        nextIdx >= STEPS.length
          ? { ...prev, currentStep: null, hasCompletedOnboarding: true }
          : { ...prev, currentStep: STEPS[nextIdx] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const dismiss = useCallback(() => {
    persist({ ...state, currentStep: null, hasCompletedOnboarding: true });
  }, [state, persist]);

  const markTooltipSeen = useCallback(
    (id: string) => {
      persist({
        ...state,
        hasSeenTooltip: { ...state.hasSeenTooltip, [id]: true },
      });
    },
    [state, persist]
  );

  const markFirstCopy = useCallback(() => {
    persist({ ...state, hasCopiedFirstSignature: true });
  }, [state, persist]);

  return {
    state,
    loaded,
    advanceStep,
    dismiss,
    markTooltipSeen,
    markFirstCopy,
    isShowingOverlay:
      loaded && !state.hasCompletedOnboarding && state.currentStep !== null,
  };
}

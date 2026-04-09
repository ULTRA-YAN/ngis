export type OnboardingStep = "choose-template" | "enter-info" | "copy-paste";

export interface OnboardingState {
  hasCompletedOnboarding: boolean;
  hasSeenTooltip: Record<string, boolean>;
  hasCopiedFirstSignature: boolean;
  currentStep: OnboardingStep | null;
}

export const INITIAL_ONBOARDING: OnboardingState = {
  hasCompletedOnboarding: false,
  hasSeenTooltip: {},
  hasCopiedFirstSignature: false,
  currentStep: "choose-template",
};

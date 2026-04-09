export async function celebrateFirstCopy(): Promise<void> {
  const confetti = (await import("canvas-confetti")).default;
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#2563eb", "#3b82f6", "#60a5fa", "#8b5cf6", "#a78bfa"],
  });
}

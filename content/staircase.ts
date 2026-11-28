/** The scroll-driven staircase on Home and How I work. */
export const staircase = {
  caption: ["One application,", "then a platform"],
  stepsLabel: "Steps",
  stepButton: (n: number, title: string) => `Step ${n}: ${title}`,
  /** Accessible description of the six blocks at each step. */
  state: (step: number) =>
    `Staircase of six blocks. Step ${step} of 4. ` +
    (step >= 4
      ? "One application, then a platform: all six blocks filled."
      : step === 3
        ? "One application: the right-hand column is filled, with a teal block on top."
        : step === 2
          ? "The bottom-right block is placed."
          : "No blocks placed yet."),
} as const;

/** Accent palette cycled across cards so grids feel colourful but consistent. */
export const accents = [
  { grad: "from-[#076e88] to-[#1aa9a1]", soft: "bg-ocean-50", text: "text-ocean-ink", solid: "bg-ocean", glow: "shadow-[0_12px_30px_-12px_rgb(8_126_155/.7)]" },
  { grad: "from-[#0f9f8a] to-[#12a56f]", soft: "bg-emerald-50", text: "text-emerald-ink", solid: "bg-emerald", glow: "shadow-[0_12px_30px_-12px_rgb(15_159_110/.7)]" },
  { grad: "from-[#2b9fd8] to-[#38c6e8]", soft: "bg-sky-50", text: "text-[#0b6a93]", solid: "bg-sky", glow: "shadow-[0_12px_30px_-12px_rgb(56_182_232/.7)]" },
  { grad: "from-[#ff7a5c] to-[#ffa36c]", soft: "bg-orange-50", text: "text-coral-ink", solid: "bg-coral", glow: "shadow-[0_12px_30px_-12px_rgb(255_122_92/.7)]" },
  { grad: "from-[#16a5a0] to-[#5fd6cf]", soft: "bg-teal-50", text: "text-aqua-ink", solid: "bg-aqua", glow: "shadow-[0_12px_30px_-12px_rgb(32_184_176/.7)]" },
] as const;

export const accent = (i: number) => accents[((i % accents.length) + accents.length) % accents.length]!;

import type { Stat } from "@/types";

/**
 * SAMPLE FIGURES — shown with a visible "sample data" note while
 * `statsAreSample` is true. Replace with verified organisation figures and set
 * `statsAreSample` to false.
 */
export const statsAreSample = true;

export const stats: Stat[] = [
  { key: "years", label: { en: "Years of Experience" }, value: 15, suffix: { en: "+" } },
  { key: "species", label: { en: "Fish Species" }, value: 6 },
  { key: "production", label: { en: "Tonnes Produced Yearly" }, value: 1800, suffix: { en: "+" } },
  { key: "customers", label: { en: "Satisfied Customers" }, value: 2500, suffix: { en: "+" } },
];

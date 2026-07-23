/**
 * Design tokens — mirrors DESIGN-nike.md front matter.
 * Prefer Tailwind classes (bg-ink, text-mute, rounded-lg, p-section)
 * in components; use this for JS/inline styles when needed.
 */
export const colors = {
  primary: "#111111",
  onPrimary: "#ffffff",
  canvas: "#ffffff",
  softCloud: "#f5f5f5",
  ink: "#111111",
  charcoal: "#39393b",
  ash: "#4b4b4d",
  mute: "#707072",
  stone: "#9e9ea0",
  hairline: "#cacacb",
  hairlineSoft: "#e5e5e5",
  sale: "#d30005",
  saleDeep: "#780700",
  success: "#007d48",
  successBright: "#1eaa52",
  info: "#1151ff",
  infoDeep: "#0034e3",
  accentPink: "#ed1aa0",
  accentPinkSoft: "#ffb0dd",
  accentPurpleSoft: "#beaffd",
  accentPurplePale: "#d6d1ff",
  accentTeal: "#0a7281",
  accentPinkDeep: "#4c012d",
} as const;

export const rounded = {
  none: "0px",
  sm: "18px",
  md: "24px",
  lg: "30px",
  full: "9999px",
} as const;

export const spacing = {
  xxs: "2px",
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "18px",
  xl: "24px",
  xxl: "30px",
  section: "48px",
} as const;

export const containerMax = "1440px";

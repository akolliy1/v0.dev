export type Mode = "dark" | "light"

export interface Theme {
  mode: Mode
  background: string
  card: string
  elevated: string
  border: string
  borderHover: string
  text: string
  textSecondary: string
  textMuted: string
  violet: string // text/labels
  violetFill: string // button fills
  amber: string
  emerald: string
  red: string
  track: string // progress bar track
  cardShadow: string
  cardShadowHover: string
}

export const themes: Record<Mode, Theme> = {
  dark: {
    mode: "dark",
    background: "#0d0b12",
    card: "#13101a",
    elevated: "#1a1625",
    border: "#2a2438",
    borderHover: "#3d3156",
    text: "#f4f2f8",
    textSecondary: "#a39db3",
    textMuted: "#6f6880",
    violet: "#a78bfa",
    violetFill: "#7c3aed",
    amber: "#f59e0b",
    emerald: "#34d399",
    red: "#f87171",
    track: "#231d31",
    cardShadow: "0 1px 2px rgba(0,0,0,0.4)",
    cardShadowHover: "0 1px 2px rgba(0,0,0,0.4)",
  },
  light: {
    mode: "light",
    background: "#faf8ff",
    card: "#f5f3ff",
    elevated: "#ffffff",
    border: "#ddd6fe",
    borderHover: "#c4b5fd",
    text: "#09090b",
    textSecondary: "#71717a",
    textMuted: "#a1a1aa",
    violet: "#6d28d9",
    violetFill: "#7c3aed",
    amber: "#d97706",
    emerald: "#059669",
    red: "#dc2626",
    track: "#ece8fb",
    cardShadow: "0 1px 3px rgba(109,40,217,0.06)",
    cardShadowHover: "0 4px 12px rgba(109,40,217,0.10)",
  },
}

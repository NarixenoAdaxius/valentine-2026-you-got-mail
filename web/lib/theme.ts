import type { ExperienceTheme } from "@/types/experience";

export const themePresets: Record<string, ExperienceTheme> = {
  "pink-grid": {
    background: "pink-grid",
    paperStyle: "lined",
    accentColor: "#e91e8c",
    fontFamily: "serif",
  },
  floral: {
    background: "floral",
    paperStyle: "vintage",
    accentColor: "#d4577a",
    fontFamily: "serif",
  },
  pastel: {
    background: "pastel",
    paperStyle: "plain",
    accentColor: "#b48ed2",
    fontFamily: "sans-serif",
  },
};

/**
 * Returns Tailwind-compatible background classes based on theme
 */
export function getBackgroundClass(bg: string): string {
  switch (bg) {
    case "pink-grid":
      return "bg-pink-100";
    case "floral":
      return "bg-rose-50";
    case "pastel":
      return "bg-purple-50";
    default:
      return "bg-pink-100";
  }
}

/**
 * Returns paper texture class
 */
export function getPaperClass(style: string): string {
  switch (style) {
    case "lined":
      return "paper-lined";
    case "vintage":
      return "paper-vintage";
    case "plain":
      return "paper-plain";
    default:
      return "paper-lined";
  }
}

export type ThemeMode = "light" | "dark" | "system";
export type Scheme = "light" | "dark";
export type AccentId = "indigo" | "emerald" | "rose" | "amber" | "sky";

export type SurfaceTokens = {
  app: string;
  card: string;
  subtle: string;
  line: string;
  ink: string;
  body: string;
  muted: string;
  faint: string;
  ghost: string;
};

export const SURFACES: Record<Scheme, SurfaceTokens> = {
  dark: {
    app: "#020617",
    card: "#0F172A",
    subtle: "#1E293B",
    line: "#1E293B",
    ink: "#FFFFFF",
    body: "#CBD5E1",
    muted: "#94A3B8",
    faint: "#64748B",
    ghost: "#334155",
  },
  light: {
    app: "#F8FAFC",
    card: "#FFFFFF",
    subtle: "#E2E8F0",
    line: "#E2E8F0",
    ink: "#0F172A",
    body: "#334155",
    muted: "#475569",
    faint: "#64748B",
    ghost: "#CBD5E1",
  },
};

type Shades = {
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
};

export type Accent = {
  label: string;
  hex: Shades;
  gradient: [string, string, string];
};

export const ACCENTS: Record<AccentId, Accent> = {
  indigo: {
    label: "Indigo",
    hex: {
      300: "#A5B4FC",
      400: "#818CF8",
      500: "#6366F1",
      600: "#4F46E5",
      700: "#4338CA",
    },
    gradient: ["#6366F1", "#8B5CF6", "#EC4899"],
  },
  emerald: {
    label: "Emerald",
    hex: {
      300: "#6EE7B7",
      400: "#34D399",
      500: "#059669",
      600: "#047857",
      700: "#065F46",
    },
    gradient: ["#059669", "#14B8A6", "#06B6D4"],
  },
  rose: {
    label: "Rose",
    hex: {
      300: "#FDA4AF",
      400: "#FB7185",
      500: "#F43F5E",
      600: "#E11D48",
      700: "#BE123C",
    },
    gradient: ["#F43F5E", "#EC4899", "#A855F7"],
  },
  amber: {
    label: "Amber",
    hex: {
      300: "#FCD34D",
      400: "#FBBF24",
      500: "#D97706",
      600: "#B45309",
      700: "#92400E",
    },
    gradient: ["#D97706", "#F97316", "#EF4444"],
  },
  sky: {
    label: "Sky",
    hex: {
      300: "#7DD3FC",
      400: "#38BDF8",
      500: "#0284C7",
      600: "#0369A1",
      700: "#075985",
    },
    gradient: ["#0284C7", "#6366F1", "#8B5CF6"],
  },
};

export const ACCENT_IDS = Object.keys(ACCENTS) as AccentId[];

export function hexToTriplet(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Accent used for text and icons: lighter on dark, deeper on light
export function accentText(scheme: Scheme, id: AccentId): string {
  const hex = ACCENTS[id].hex;
  return scheme === "dark" ? hex[300] : hex[600];
}

const colors = {
  light: {
    text: "#1a1a18",
    tint: "#1a1a18",

    background: "#f5f5f0",
    foreground: "#1a1a18",

    card: "#ffffff",
    cardForeground: "#1a1a18",

    primary: "#1a1a18",
    primaryForeground: "#ffffff",

    secondary: "#ffffff",
    secondaryForeground: "#1a1a18",

    muted: "#e4e4de",
    mutedForeground: "#6b6b65",

    accent: "#1a1a18",
    accentForeground: "#ffffff",
    accentBg: "rgba(26,26,24,0.05)",
    accentBorder: "rgba(26,26,24,0.12)",

    onAccent: "#ffffff",
    onAccentSoft: "rgba(255,255,255,0.85)",
    onAccentMuted: "rgba(255,255,255,0.7)",
    onAccentDivider: "rgba(255,255,255,0.15)",

    onImage: "#ffffff",
    onImageSoft: "rgba(255,255,255,0.85)",
    onImageMuted: "rgba(255,255,255,0.8)",

    destructive: "#d63a1a",
    destructiveForeground: "#ffffff",
    destructiveSoft: "#c0390f",
    destructiveBg: "#fff1ee",
    destructiveBorder: "rgba(214,58,26,0.13)",

    heart: "#e03a2e",

    textMuted: "#a0a09a",

    border: "#e4e4de",
    input: "#e4e4de",

    surface: "#ffffff",
    surfaceTranslucent: "rgba(255,255,255,0.85)",

    barFillStrong: ["#2a2a28", "#5a5a55"] as const,
    barFillAlert: ["#d63a1a", "#e05a30"] as const,

    imageOverlay: [
      "rgba(0,0,0,0)",
      "rgba(0,0,0,0.15)",
      "rgba(0,0,0,0.55)",
      "rgba(0,0,0,0.85)",
    ] as const,
    imageOverlayLocations: [0, 0.45, 0.75, 1] as const,
    imageOverlaySoft: ["transparent", "rgba(0,0,0,0.35)"] as const,
  },

  radius: 16,
};

export default colors;

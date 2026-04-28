import type { TextStyle } from "react-native";

export const fontFamily = {
  regular: "PlusJakartaSans_400Regular",
  medium: "PlusJakartaSans_500Medium",
  semibold: "PlusJakartaSans_600SemiBold",
  bold: "PlusJakartaSans_700Bold",
  extrabold: "PlusJakartaSans_800ExtraBold",
} as const;

export const text = {
  display: {
    fontFamily: fontFamily.extrabold,
    fontSize: 56,
    letterSpacing: -2,
    lineHeight: 60,
  },
  priceXL: {
    fontFamily: fontFamily.bold,
    fontSize: 38,
    letterSpacing: -1.2,
  },
  pageTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 28,
    letterSpacing: -0.6,
  },
  statNumber: {
    fontFamily: fontFamily.bold,
    fontSize: 24,
    letterSpacing: -0.6,
  },
  greeting: {
    fontFamily: fontFamily.bold,
    fontSize: 22,
    letterSpacing: -0.4,
  },
  planName: {
    fontFamily: fontFamily.bold,
    fontSize: 20,
    letterSpacing: -0.4,
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    letterSpacing: -0.4,
  },
  balanceUnit: {
    fontFamily: fontFamily.semibold,
    fontSize: 18,
    letterSpacing: -0.2,
  },
  cardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    letterSpacing: -0.3,
  },
  rowTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    letterSpacing: -0.3,
  },
  cardTitleSm: {
    fontFamily: fontFamily.bold,
    fontSize: 15,
    letterSpacing: -0.3,
  },
  priceMd: {
    fontFamily: fontFamily.bold,
    fontSize: 15,
  },
  body: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
  },
  bodyStrong: {
    fontFamily: fontFamily.bold,
    fontSize: 14,
  },
  menuLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: 14,
  },
  buttonLg: {
    fontFamily: fontFamily.bold,
    fontSize: 14,
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
  },
  labelStrong: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
  },
  labelSemi: {
    fontFamily: fontFamily.semibold,
    fontSize: 13,
  },
  helper: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
    lineHeight: 20,
  },
  caption: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
  },
  captionSemi: {
    fontFamily: fontFamily.semibold,
    fontSize: 12,
  },
  captionStrong: {
    fontFamily: fontFamily.bold,
    fontSize: 12,
  },
  tag: {
    fontFamily: fontFamily.bold,
    fontSize: 11,
  },
  tagSm: {
    fontFamily: fontFamily.bold,
    fontSize: 10,
  },
  micro: {
    fontFamily: fontFamily.medium,
    fontSize: 11,
  },
  microSm: {
    fontFamily: fontFamily.medium,
    fontSize: 10,
  },
  eyebrow: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  groupTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  tabBarLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: 10,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
} satisfies Record<string, TextStyle>;

export type TextPreset = keyof typeof text;

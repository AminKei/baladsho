
import { themeTokens } from "./tokens";

export const darkTheme = {
  colorPrimary: themeTokens.colors.primary,
  colorInfo: "#4BA3D3",
  colorSuccess: "#38B76B",
  colorWarning: "#E9A43B",
  colorError: "#E56B62",

  colorBgBase: "#141C1A",
  colorBgContainer: "#202C28",
  colorBgElevated: "#26352F",
  colorBgLayout: "#101714",
  colorBgSpotlight: "#E5F0EC",

  colorTextBase: "#E5F0EC",
  colorText: "#E5F0EC",
  colorTextSecondary: "#AABBB4",
  colorTextTertiary: "#82948C",
  colorTextQuaternary: "#61746B",

  colorBorder: "#35443D",
  colorBorderSecondary: "#2B3933",

  borderRadius: themeTokens.borderRadius.medium,
  borderRadiusSM: themeTokens.borderRadius.small,
  borderRadiusLG: themeTokens.borderRadius.large,
  borderRadiusXL: themeTokens.borderRadius.extraLarge,

  fontFamily: themeTokens.typography.fontFamily,

  controlHeight: 40,
  controlHeightSM: 32,
  controlHeightLG: 48,

  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.18)",
  boxShadowSecondary: "0 4px 16px rgba(0, 0, 0, 0.25)",
};

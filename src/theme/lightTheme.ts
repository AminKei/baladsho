
import { themeTokens } from "./tokens";

export const lightTheme = {
  colorPrimary: themeTokens.colors.primary,
  colorInfo: themeTokens.colors.info,
  colorSuccess: themeTokens.colors.success,
  colorWarning: themeTokens.colors.warning,
  colorError: themeTokens.colors.error,

  colorBgBase: "#FFFFFF",
  colorBgContainer: "#FFFFFF",
  colorBgElevated: "#FFFFFF",
  colorBgLayout: "#F4F7F6",
  colorBgSpotlight: "#263B35",

  colorTextBase: "#263B35",
  colorText: "#263B35",
  colorTextSecondary: "#75827D",
  colorTextTertiary: "#A0AAA5",
  colorTextQuaternary: "#C2CBC6",

  colorBorder: "#E5EBE8",
  colorBorderSecondary: "#EFF2F0",

  borderRadius: themeTokens.borderRadius.medium,
  borderRadiusSM: themeTokens.borderRadius.small,
  borderRadiusLG: themeTokens.borderRadius.large,
  borderRadiusXL: themeTokens.borderRadius.extraLarge,

  fontFamily: themeTokens.typography.fontFamily,

  controlHeight: 40,
  controlHeightSM: 32,
  controlHeightLG: 48,

  boxShadow: "0 2px 8px rgba(38, 59, 53, 0.06)",
  boxShadowSecondary: "0 4px 16px rgba(38, 59, 53, 0.08)",
};

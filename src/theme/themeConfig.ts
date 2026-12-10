
import { theme as antdTheme } from "antd";

import { lightTheme } from "./lightTheme";
import { darkTheme } from "./darkTheme";

export const getThemeConfig = (isDark: boolean) => ({
  algorithm: isDark
    ? antdTheme.darkAlgorithm
    : antdTheme.defaultAlgorithm,

  token: isDark ? darkTheme : lightTheme,

  cssVar: true,

  components: {
    Button: {
      borderRadius: 10,
      controlHeight: 40,
      controlHeightSM: 32,
      controlHeightLG: 48,
      fontWeight: 600,
      primaryShadow: "none",
    },

    Card: {
      borderRadiusLG: 16,
      paddingLG: 16,
      headerFontSize: 15,
      headerFontSizeSM: 14,
    },

    Input: {
      borderRadius: 10,
      controlHeight: 44,
      paddingInline: 12,
      activeShadow: "0 0 0 2px rgba(22, 160, 133, 0.12)",
    },

    Select: {
      borderRadius: 10,
      controlHeight: 44,
      optionSelectedBg: "rgba(22, 160, 133, 0.10)",
    },

    Modal: {
      borderRadiusLG: 18,
      titleFontSize: 16,
      titleFontWeight: 600,
    },

    Drawer: {
      padding: 16,
    },

    Menu: {
      itemBorderRadius: 10,
      itemHeight: 44,
      itemMarginBlock: 4,
      itemMarginInline: 0,
    },

    Tabs: {
      itemSelectedColor: "#16A085",
      inkBarColor: "#16A085",
      horizontalItemGutter: 20,
    },

    Tag: {
      borderRadiusSM: 6,
    },
  },
});

import { theme as antdTheme } from "antd";

import { lightTheme } from "./lightTheme";
import { darkTheme } from "./darkTheme";

export const getThemeConfig = (isDark: boolean) => ({
  algorithm: isDark
    ? antdTheme.darkAlgorithm
    : antdTheme.defaultAlgorithm,

  token: isDark ? darkTheme : lightTheme,

  cssVar: true,
});
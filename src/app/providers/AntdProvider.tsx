
import { useEffect, useState, type ReactNode } from "react";
import { ConfigProvider } from "antd";
import faIR from "antd/locale/fa_IR";

import { useThemeStore } from "@/store/theme.store";
import { getThemeConfig } from "@/theme/themeConfig";

interface AntdProviderProps {
  children: ReactNode;
}

export function AntdProvider({ children }: AntdProviderProps) {
  const mode = useThemeStore((state) => state.mode);

  const [systemDark, setSystemDark] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)",
    );

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches);
    };

    setSystemDark(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const isDark = mode === "dark" || (mode === "system" && systemDark);

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, [isDark]);

  return (
    <ConfigProvider
      direction="rtl"
      locale={faIR}
      theme={getThemeConfig(isDark)}
    >
      {children}
    </ConfigProvider>
  );
}

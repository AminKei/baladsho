import type { ReactNode } from "react";

import { QueryProvider } from "./QueryProvider";
import { AntdProvider } from "./AntdProvider";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryProvider>
      <AntdProvider>
        {children}
      </AntdProvider>
    </QueryProvider>
  );
}
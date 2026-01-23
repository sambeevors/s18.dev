"use client";

import { useTheme } from "@/hooks/useTheme";
import { EasterEggs } from "./EasterEggs";
import { DesktopTerminal, MobileTerminal } from "./terminal/Terminal";

type ProvidersProps = {
  children: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex min-h-0 flex-1">
      {/* Main content area - scrollable */}
      <div className="flex-1 overflow-auto">{children}</div>

      {/* Desktop terminal - always visible on XL */}
      <DesktopTerminal theme={theme} setTheme={setTheme} />

      {/* Mobile terminal - drawer for below XL */}
      <MobileTerminal theme={theme} setTheme={setTheme} />

      <EasterEggs />
    </div>
  );
}

"use client";

import { useAtom } from "jotai";
import { useCallback, useEffect } from "react";
import { EasterEggs } from "./EasterEggs";
import { DesktopTerminal, MobileTerminal } from "./terminal/Terminal";
import {
  themeAtom,
  terminalPositionAtom,
  terminalWidthAtom,
  type Theme,
} from "./terminal/atoms";

type ProvidersProps = {
  children: React.ReactNode;
};

const validThemes = ["default", "crt", "amber", "pink", "light"] as const;

export function Providers({ children }: ProvidersProps) {
  const [theme, setThemeAtom] = useAtom(themeAtom);
  const [terminalPosition, setTerminalPosition] = useAtom(terminalPositionAtom);
  const [terminalWidth, setTerminalWidth] = useAtom(terminalWidthAtom);

  // Wrapper to match expected signature and validate theme
  const setTheme = useCallback(
    (newTheme: string) => {
      if (validThemes.includes(newTheme as Theme)) {
        setThemeAtom(newTheme as Theme);
      }
    },
    [setThemeAtom],
  );

  // Apply theme class to html element
  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove(
      "theme-crt",
      "theme-amber",
      "theme-pink",
      "theme-light",
    );

    if (theme !== "default") {
      html.classList.add(`theme-${theme}`);
    }
  }, [theme]);

  return (
    <div className="flex min-h-0 flex-1">
      {/* Terminal on left */}
      {terminalPosition === "left" && (
        <DesktopTerminal
          theme={theme}
          setTheme={setTheme}
          position={terminalPosition}
          setPosition={setTerminalPosition}
          width={terminalWidth}
          setWidth={setTerminalWidth}
        />
      )}

      {/* Main content area - scrollable */}
      <div className="flex-1 overflow-auto xl:min-w-[450px]">{children}</div>

      {/* Terminal on right (default) */}
      {terminalPosition === "right" && (
        <DesktopTerminal
          theme={theme}
          setTheme={setTheme}
          position={terminalPosition}
          setPosition={setTerminalPosition}
          width={terminalWidth}
          setWidth={setTerminalWidth}
        />
      )}

      {/* Mobile terminal - drawer for below XL */}
      <MobileTerminal
        theme={theme}
        setTheme={setTheme}
        position={terminalPosition}
        setPosition={setTerminalPosition}
      />

      <EasterEggs />
    </div>
  );
}

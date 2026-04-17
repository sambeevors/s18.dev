"use client";

import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useVisualViewport } from "@/hooks/useVisualViewport";
import {
  currentDirectoryAtom,
  DEFAULT_TERMINAL_WIDTH,
  terminalHistoryAtom,
  terminalOpenAtom,
  type TerminalPosition,
} from "./atoms";
import { TerminalInput } from "./TerminalInput";
import { TerminalOutput } from "./TerminalOutput";
import { Button } from "../ui/button";

type TerminalProps = {
  theme: string;
  setTheme: (theme: string) => void;
  position: TerminalPosition;
  setPosition: (position: TerminalPosition) => void;
};

type DesktopTerminalProps = TerminalProps & {
  width: number;
  setWidth: (width: number) => void;
};

type TerminalContentProps = {
  theme: string;
  setTheme: (theme: string) => void;
  position: TerminalPosition;
  setPosition: (position: TerminalPosition) => void;
};

function TerminalContent({
  theme,
  setTheme,
  position,
  setPosition,
}: TerminalContentProps) {
  return (
    <>
      {/* Output */}
      <TerminalOutput />

      {/* Input */}
      <TerminalInput
        theme={theme}
        setTheme={setTheme}
        terminalPosition={position}
        setTerminalPosition={setPosition}
      />
    </>
  );
}

function TerminalHeader({
  onClose,
  showClose = true,
}: {
  onClose?: () => void;
  showClose?: boolean;
}) {
  return (
    <div className="border-foreground flex items-center justify-between border-b p-4">
      <div className="flex items-center gap-4">
        <span className="text-muted-foreground text-sm">guest@s18.dev:~</span>
      </div>
      {showClose && (
        <div className="flex items-center gap-4">
          <span className="text-muted-foreground text-xs">
            Press ` or Esc to toggle
          </span>
          {onClose && (
            <Button onClick={onClose}>
              <X aria-hidden="true" />
              <span className="sr-only">Close</span>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

const MIN_TERMINAL_WIDTH = 320;
const MIN_CONTENT_WIDTH = 450;

// Desktop terminal - always visible on XL screens
export function DesktopTerminal({
  theme,
  setTheme,
  position,
  setPosition,
  width,
  setWidth,
}: DesktopTerminalProps) {
  const setCurrentDirectory = useSetAtom(currentDirectoryAtom);
  const history = useAtomValue(terminalHistoryAtom);
  const pathname = usePathname();
  const hasCommands = history.length > 0;
  const [isResizing, setIsResizing] = useState(false);
  const [previousWidth, setPreviousWidth] = useState<number | null>(null);
  const terminalRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setCurrentDirectory(pathname);
  }, [pathname, setCurrentDirectory]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);

  const handleDoubleClick = useCallback(() => {
    if (width === DEFAULT_TERMINAL_WIDTH && previousWidth !== null) {
      // Restore to previous width (clamped to valid range)
      const maxWidth = window.innerWidth - MIN_CONTENT_WIDTH;
      const restoredWidth = Math.max(MIN_TERMINAL_WIDTH, Math.min(maxWidth, previousWidth));
      setWidth(restoredWidth);
    } else {
      // Save current width and reset to default
      setPreviousWidth(width);
      setWidth(DEFAULT_TERMINAL_WIDTH);
    }
  }, [width, previousWidth, setWidth]);

  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      const maxWidth = window.innerWidth - MIN_CONTENT_WIDTH;
      let newWidth: number;

      if (position === "right") {
        newWidth = window.innerWidth - e.clientX;
      } else {
        newWidth = e.clientX;
      }

      // Clamp width between min and max
      newWidth = Math.max(MIN_TERMINAL_WIDTH, Math.min(maxWidth, newWidth));
      setWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    // Add cursor style to body while resizing
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isResizing, position, setWidth]);

  const borderClass = position === "left" ? "border-r" : "border-l";
  const resizeHandlePosition = position === "left" ? "right-0" : "left-0";

  return (
    <aside
      ref={terminalRef}
      className={`relative hidden h-full shrink-0 flex-col ${borderClass} border-foreground bg-background xl:flex`}
      style={{ width }}
    >
      {/* Resize handle */}
      <div
        className={`absolute top-0 bottom-0 ${resizeHandlePosition} hover:bg-primary/50 z-10 w-1 cursor-col-resize transition-colors ${isResizing ? "bg-primary/50" : ""}`}
        onMouseDown={handleMouseDown}
        onDoubleClick={handleDoubleClick}
      />

      {/* Logo background - shown until first command */}
      {!hasCommands && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-12">
          <Image
            alt="s18 logo"
            src="/img/s18-logo-large.png"
            width={876}
            height={696}
            className="themed-logo h-auto max-h-[min(225px,20vmin)] w-full max-w-[min(400px,30vmin)]"
            priority
          />
        </div>
      )}
      <TerminalHeader showClose={false} />
      <TerminalContent
        theme={theme}
        setTheme={setTheme}
        position={position}
        setPosition={setPosition}
      />
    </aside>
  );
}

// Mobile/tablet terminal - Sheet drawer
export function MobileTerminal({
  theme,
  setTheme,
  position,
  setPosition,
}: TerminalProps) {
  const [isOpen, setIsOpen] = useAtom(terminalOpenAtom);
  const setCurrentDirectory = useSetAtom(currentDirectoryAtom);
  const pathname = usePathname();
  const viewport = useVisualViewport();

  // Sync current directory with pathname
  useEffect(() => {
    setCurrentDirectory(pathname);
  }, [pathname, setCurrentDirectory]);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Backtick to toggle terminal
      if (e.key === "`" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        // Don't trigger if typing in an input
        if (
          document.activeElement?.tagName === "INPUT" ||
          document.activeElement?.tagName === "TEXTAREA"
        ) {
          return;
        }
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }

      // Escape to close
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      setIsOpen(open);
    },
    [setIsOpen],
  );

  // Mobile drawer side matches terminal position
  const sheetSide = position === "left" ? "left" : "right";
  const buttonPosition = position === "left" ? "left-6" : "right-6";

  return (
    <>
      {/* Floating trigger button - only show below XL */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed ${buttonPosition} border-foreground bg-background hover:bg-foreground hover:text-background bottom-6 z-40 flex size-12 items-center justify-center border font-mono text-sm transition-colors xl:hidden`}
        aria-label="Open terminal"
      >
        $_
      </button>

      {/* Terminal drawer - only for below XL */}
      <Sheet open={isOpen} onOpenChange={handleOpenChange}>
        <SheetContent
          side={sheetSide}
          showClose={false}
          className="flex w-full flex-col p-0 sm:max-w-xl"
          style={
            viewport
              ? { height: viewport.height, top: viewport.offsetTop }
              : undefined
          }
        >
          <SheetTitle className="sr-only">Terminal</SheetTitle>
          <TerminalHeader onClose={() => handleOpenChange(false)} />
          <TerminalContent
            theme={theme}
            setTheme={setTheme}
            position={position}
            setPosition={setPosition}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}

// Combined export for backward compatibility
export function Terminal({
  theme,
  setTheme,
  position,
  setPosition,
}: TerminalProps) {
  return (
    <MobileTerminal
      theme={theme}
      setTheme={setTheme}
      position={position}
      setPosition={setPosition}
    />
  );
}

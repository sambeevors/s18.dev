"use client";

import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { X } from "lucide-react";
import { CldImage } from "next-cloudinary";
import { usePathname } from "next/navigation";
import { useCallback, useEffect } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useVisualViewport } from "@/hooks/useVisualViewport";
import { currentDirectoryAtom, terminalHistoryAtom, terminalOpenAtom } from "./atoms";
import { TerminalInput } from "./TerminalInput";
import { TerminalOutput } from "./TerminalOutput";
import { Button } from "../ui/button";

type TerminalProps = {
  theme: string;
  setTheme: (theme: string) => void;
};

function TerminalContent({ theme, setTheme }: TerminalProps) {
  return (
    <>
      {/* Output */}
      <TerminalOutput />

      {/* Input */}
      <TerminalInput theme={theme} setTheme={setTheme} />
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
    <div className="flex items-center justify-between border-b border-foreground p-4">
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">guest@s18.dev:~</span>
      </div>
      {showClose && (
        <div className="flex items-center gap-4">
          <span className="text-xs text-muted-foreground">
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

// Desktop terminal - always visible on XL screens
export function DesktopTerminal({ theme, setTheme }: TerminalProps) {
  const setCurrentDirectory = useSetAtom(currentDirectoryAtom);
  const history = useAtomValue(terminalHistoryAtom);
  const pathname = usePathname();
  const hasCommands = history.length > 0;

  useEffect(() => {
    setCurrentDirectory(pathname);
  }, [pathname, setCurrentDirectory]);

  return (
    <aside className="relative hidden h-full w-[480px] shrink-0 flex-col border-l border-foreground bg-background xl:flex">
      {/* Logo background - shown until first command */}
      {!hasCommands && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-12">
          <CldImage
            alt="s18 logo"
            src="img/s18-logo-large"
            width={400}
            height={225}
            className="themed-logo h-auto w-full"
            priority
          />
        </div>
      )}
      <TerminalHeader showClose={false} />
      <TerminalContent theme={theme} setTheme={setTheme} />
    </aside>
  );
}

// Mobile/tablet terminal - Sheet drawer
export function MobileTerminal({ theme, setTheme }: TerminalProps) {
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
    [setIsOpen]
  );

  return (
    <>
      {/* Floating trigger button - only show below XL */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-6 bottom-6 z-40 flex size-12 items-center justify-center border border-foreground bg-background font-mono text-sm transition-colors hover:bg-foreground hover:text-background xl:hidden"
        aria-label="Open terminal"
      >
        $_
      </button>

      {/* Terminal drawer - only for below XL */}
      <Sheet open={isOpen} onOpenChange={handleOpenChange}>
        <SheetContent
          side="right"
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
          <TerminalContent theme={theme} setTheme={setTheme} />
        </SheetContent>
      </Sheet>
    </>
  );
}

// Combined export for backward compatibility
export function Terminal({ theme, setTheme }: TerminalProps) {
  return <MobileTerminal theme={theme} setTheme={setTheme} />;
}

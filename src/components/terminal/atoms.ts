import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import type { ReactNode } from "react";

export type HistoryEntry = {
  id: string;
  command: string;
  output: ReactNode;
  timestamp: number;
};

export type TerminalPosition = "left" | "right";

export const THEMES = ["default", "crt", "amber", "pink", "light"] as const;
export type Theme = (typeof THEMES)[number];

export const terminalOpenAtom = atom(false);
export const terminalHistoryAtom = atom<HistoryEntry[]>([]);
export const commandHistoryAtom = atom<string[]>([]);
export const historyIndexAtom = atom(-1);
export const currentDirectoryAtom = atom("/");

// Persisted preferences
export const themeAtom = atomWithStorage<Theme>("s18-theme", "default");
export const terminalPositionAtom = atomWithStorage<TerminalPosition>(
  "s18-terminal-position",
  "right",
);
export const DEFAULT_TERMINAL_WIDTH = 480;
export const terminalWidthAtom = atomWithStorage<number>(
  "s18-terminal-width",
  DEFAULT_TERMINAL_WIDTH,
);

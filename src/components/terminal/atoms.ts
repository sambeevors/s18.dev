import { atom } from "jotai";
import type { ReactNode } from "react";

export type HistoryEntry = {
  id: string;
  command: string;
  output: ReactNode;
  timestamp: number;
};

export const terminalOpenAtom = atom(false);
export const terminalHistoryAtom = atom<HistoryEntry[]>([]);
export const commandHistoryAtom = atom<string[]>([]);
export const historyIndexAtom = atom(-1);
export const currentDirectoryAtom = atom("/");

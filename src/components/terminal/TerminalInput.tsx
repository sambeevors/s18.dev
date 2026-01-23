"use client";

import { useAtom, useSetAtom } from "jotai";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  commandHistoryAtom,
  historyIndexAtom,
  terminalHistoryAtom,
  terminalOpenAtom,
  currentDirectoryAtom,
} from "./atoms";
import { executeCommand, getCommandSuggestions } from "./commands";

type TerminalInputProps = {
  theme: string;
  setTheme: (theme: string) => void;
};

export function TerminalInput({ theme, setTheme }: TerminalInputProps) {
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const setTerminalHistory = useSetAtom(terminalHistoryAtom);
  const [commandHistory, setCommandHistory] = useAtom(commandHistoryAtom);
  const [historyIndex, setHistoryIndex] = useAtom(historyIndexAtom);
  const setTerminalOpen = useSetAtom(terminalOpenAtom);
  const [currentDirectory, setCurrentDirectory] = useAtom(currentDirectoryAtom);

  // Focus input when terminal opens
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Update suggestions on input change
  useEffect(() => {
    if (input.trim()) {
      const suggestions = getCommandSuggestions(input);
      if (suggestions.length === 1 && suggestions[0] !== input) {
        setSuggestion(suggestions[0] ?? "");
      } else {
        setSuggestion("");
      }
    } else {
      setSuggestion("");
    }
  }, [input]);

  const clearHistory = useCallback(() => {
    setTerminalHistory([]);
  }, [setTerminalHistory]);

  const closeTerminal = useCallback(() => {
    setTerminalOpen(false);
  }, [setTerminalOpen]);

  const navigate = useCallback(
    (path: string) => {
      router.push(path);
    },
    [router]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmedInput = input.trim();

      if (!trimmedInput) return;

      const output = executeCommand(trimmedInput, {
        currentDirectory,
        setCurrentDirectory,
        clearHistory,
        closeTerminal,
        navigate,
        theme,
        setTheme,
      });

      setTerminalHistory((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          command: trimmedInput,
          output,
          timestamp: Date.now(),
        },
      ]);

      setCommandHistory((prev) => [trimmedInput, ...prev].slice(0, 50));
      setHistoryIndex(-1);
      setInput("");
      setSuggestion("");
    },
    [
      input,
      currentDirectory,
      setCurrentDirectory,
      clearHistory,
      closeTerminal,
      navigate,
      theme,
      setTheme,
      setTerminalHistory,
      setCommandHistory,
      setHistoryIndex,
    ]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      // Tab for autocomplete
      if (e.key === "Tab") {
        e.preventDefault();
        if (suggestion) {
          setInput(suggestion);
          setSuggestion("");
        }
        return;
      }

      // Up arrow for history
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
          const newIndex = historyIndex + 1;
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex] ?? "");
        }
        return;
      }

      // Down arrow for history
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex > 0) {
          const newIndex = historyIndex - 1;
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex] ?? "");
        } else if (historyIndex === 0) {
          setHistoryIndex(-1);
          setInput("");
        }
        return;
      }

      // Ctrl+L to clear
      if (e.ctrlKey && e.key === "l") {
        e.preventDefault();
        clearHistory();
        return;
      }
    },
    [suggestion, historyIndex, commandHistory, setHistoryIndex, clearHistory]
  );

  return (
    <form onSubmit={handleSubmit} className="border-t border-foreground p-4 transition-colors focus-within:bg-foreground/20">
      <div className="flex items-center gap-2 font-mono text-base sm:text-sm">
        <span className="text-code-yellow">$</span>
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setHistoryIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent outline-none focus-visible:outline-none! placeholder:text-muted-foreground"
            placeholder="Type a command..."
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
          {suggestion && (
            <span className="pointer-events-none absolute inset-0 text-muted-foreground">
              <span className="invisible">{input}</span>
              {suggestion.slice(input.length)}
            </span>
          )}
        </div>
      </div>
    </form>
  );
}

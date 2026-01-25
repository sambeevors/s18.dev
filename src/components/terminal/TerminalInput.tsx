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
  type TerminalPosition,
} from "./atoms";
import {
  executeCommand,
  getCommandSuggestions,
  getCommonPrefix,
} from "./commands";

type TerminalInputProps = {
  theme: string;
  setTheme: (theme: string) => void;
  terminalPosition: TerminalPosition;
  setTerminalPosition: (position: TerminalPosition) => void;
};

export function TerminalInput({
  theme,
  setTheme,
  terminalPosition,
  setTerminalPosition,
}: TerminalInputProps) {
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [multipleSuggestions, setMultipleSuggestions] = useState<string[]>([]);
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
        setMultipleSuggestions([]);
      } else if (suggestions.length > 1) {
        const commonPrefix = getCommonPrefix(suggestions);
        if (commonPrefix.length > input.length) {
          setSuggestion(commonPrefix);
        } else {
          setSuggestion("");
        }
        setMultipleSuggestions([]);
      } else {
        setSuggestion("");
        setMultipleSuggestions([]);
      }
    } else {
      setSuggestion("");
      setMultipleSuggestions([]);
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
    [router],
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmedInput = input.trim();

      if (!trimmedInput) return;

      // Clear multiple suggestions on submit
      setMultipleSuggestions([]);

      const output = executeCommand(trimmedInput, {
        currentDirectory,
        setCurrentDirectory,
        clearHistory,
        closeTerminal,
        navigate,
        theme,
        setTheme,
        terminalPosition,
        setTerminalPosition,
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
      terminalPosition,
      setTerminalPosition,
      setTerminalHistory,
      setCommandHistory,
      setHistoryIndex,
    ],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      // Tab for autocomplete
      if (e.key === "Tab") {
        e.preventDefault();

        if (suggestion) {
          // Complete with the suggestion (single match or common prefix)
          setInput(suggestion);
          setSuggestion("");
          setMultipleSuggestions([]);
        } else if (input.trim()) {
          // Show all matching suggestions
          const suggestions = getCommandSuggestions(input);
          if (suggestions.length > 1) {
            setMultipleSuggestions(suggestions);
          }
        }
        return;
      }

      // Clear multiple suggestions on any other key
      if (multipleSuggestions.length > 0) {
        setMultipleSuggestions([]);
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
    [
      suggestion,
      input,
      multipleSuggestions,
      historyIndex,
      commandHistory,
      setHistoryIndex,
      clearHistory,
    ],
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="border-foreground focus-within:bg-foreground/20 border-t p-4 transition-colors"
    >
      {/* Multiple suggestions display */}
      {multipleSuggestions.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2 text-sm">
          {multipleSuggestions.map((cmd) => (
            <span key={cmd} className="text-code-yellow">
              {cmd}
            </span>
          ))}
        </div>
      )}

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
              setMultipleSuggestions([]);
            }}
            onKeyDown={handleKeyDown}
            className="placeholder:text-muted-foreground w-full bg-transparent outline-none focus-visible:outline-none!"
            placeholder="Type a command..."
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Terminal command input"
          />
          {suggestion && (
            <span className="text-muted-foreground pointer-events-none absolute inset-0">
              <span className="invisible">{input}</span>
              {suggestion.slice(input.length)}
            </span>
          )}
        </div>
      </div>
    </form>
  );
}

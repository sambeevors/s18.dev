"use client";

import { useAtomValue } from "jotai";
import { useEffect, useRef } from "react";
import { terminalHistoryAtom } from "./atoms";

export function TerminalOutput() {
  const history = useAtomValue(terminalHistoryAtom);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <div className="flex-1 overflow-y-auto p-4 font-mono text-base sm:text-sm">
      <div className="mb-4 text-muted-foreground">
        <div>Welcome to s18.dev terminal v1.0</div>
        <div>Type &apos;help&apos; for available commands.</div>
      </div>

      {history.map((entry) => (
        <div key={entry.id} className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-code-yellow">$</span>
            <span>{entry.command}</span>
          </div>
          {entry.output && <div className="mt-1 pl-4">{entry.output}</div>}
        </div>
      ))}

      <div ref={bottomRef} />
    </div>
  );
}

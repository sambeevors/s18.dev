"use client";

import { useState, useEffect, useCallback } from "react";
import type { Command } from "./index";

const WORDS = [
  "react", "nextj", "state", "props", "hooks", "redux", "async", "await",
  "fetch", "route", "build", "debug", "stack", "array", "class", "const",
  "event", "parse", "query", "cache", "style", "theme", "modal", "input",
  "focus", "click", "hover", "shift", "space", "enter", "arrow", "block",
  "scope", "param", "yield", "super", "catch", "throw", "error", "break",
  "while", "match", "slice", "split", "merge", "draft", "frame", "graph",
  "layer", "pixel", "scale", "width", "color", "black", "white", "green",
  "amber", "value", "index", "start", "apply", "brain", "chair", "dance",
  "early", "flood", "ghost", "heart", "juice", "knife", "lemon", "mouse",
  "night", "ocean", "phone", "quiet", "river", "storm", "tiger", "vivid",
  "world", "youth", "zesty", "plant", "smile", "stone", "beach", "candy",
  "dream", "flame", "grape", "honey", "joker", "light", "magic", "noble",
];

type LetterState = "correct" | "present" | "absent" | "empty" | "current";

const getLetterStates = (guess: string, target: string): LetterState[] => {
  const states: LetterState[] = Array(5).fill("absent");
  const targetLetters = target.split("");
  const guessLetters = guess.split("");

  // First pass: mark correct positions
  guessLetters.forEach((letter, i) => {
    if (letter === targetLetters[i]) {
      states[i] = "correct";
      targetLetters[i] = "";
    }
  });

  // Second pass: mark present letters
  guessLetters.forEach((letter, i) => {
    if (states[i] !== "correct") {
      const idx = targetLetters.indexOf(letter);
      if (idx !== -1) {
        states[i] = "present";
        targetLetters[idx] = "";
      }
    }
  });

  return states;
};

const LetterBox = ({
  letter,
  state,
}: {
  letter: string;
  state: LetterState;
}) => {
  const baseClasses = "w-8 h-8 flex items-center justify-center font-bold uppercase text-sm";

  const stateClasses: Record<LetterState, string> = {
    correct: "bg-game-correct text-background",
    present: "bg-game-present text-background",
    absent: "bg-game-absent text-foreground",
    empty: "border border-foreground/30",
    current: "border border-foreground",
  };

  return (
    <div className={`${baseClasses} ${stateClasses[state]}`}>
      {letter}
    </div>
  );
};

const getRandomWord = () => WORDS[Math.floor(Math.random() * WORDS.length)]!;

const Wordle = () => {
  const [targetWord, setTargetWord] = useState<string>(getRandomWord);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  const submitGuess = useCallback(() => {
    if (currentGuess.length !== 5) return;

    const newGuesses = [...guesses, currentGuess];
    setGuesses(newGuesses);
    setCurrentGuess("");

    if (currentGuess === targetWord) {
      setWon(true);
      setGameOver(true);
    } else if (newGuesses.length >= 6) {
      setGameOver(true);
    }
  }, [currentGuess, guesses, targetWord]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (gameOver) return;

      if (e.key === "Enter") {
        e.preventDefault();
        submitGuess();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        setCurrentGuess((prev) => prev.slice(0, -1));
      } else if (/^[a-z]$/i.test(e.key) && currentGuess.length < 5) {
        e.preventDefault();
        setCurrentGuess((prev) => prev + e.key.toLowerCase());
      }
    },
    [currentGuess, gameOver, submitGuess]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const resetGame = () => {
    setTargetWord(getRandomWord());
    setGuesses([]);
    setCurrentGuess("");
    setGameOver(false);
    setWon(false);
  };

  const renderRow = (rowIndex: number) => {
    if (rowIndex < guesses.length) {
      // Submitted guess
      const guess = guesses[rowIndex]!;
      const states = getLetterStates(guess, targetWord);
      return (
        <div key={rowIndex} className="flex gap-1">
          {guess.split("").map((letter, i) => (
            <LetterBox key={i} letter={letter} state={states[i]!} />
          ))}
        </div>
      );
    } else if (rowIndex === guesses.length && !gameOver) {
      // Current row
      const letters = currentGuess.padEnd(5, " ").split("");
      return (
        <div key={rowIndex} className="flex gap-1">
          {letters.map((letter, i) => (
            <LetterBox
              key={i}
              letter={letter === " " ? "" : letter}
              state={letter === " " ? "empty" : "current"}
            />
          ))}
        </div>
      );
    } else {
      // Empty row
      return (
        <div key={rowIndex} className="flex gap-1">
          {Array(5)
            .fill(null)
            .map((_, i) => (
              <LetterBox key={i} letter="" state="empty" />
            ))}
        </div>
      );
    }
  };

  return (
    <div className="space-y-3">
      <div className="text-muted-foreground text-sm">
        Guess the 5-letter word. Type letters, Enter to submit, Backspace to delete.
      </div>

      <div className="flex flex-col gap-1">
        {Array(6)
          .fill(null)
          .map((_, i) => renderRow(i))}
      </div>

      {gameOver && (
        <div className="space-y-2">
          {won ? (
            <div className="text-success">
              You got it in {guesses.length} {guesses.length === 1 ? "try" : "tries"}!
            </div>
          ) : (
            <div className="text-error">
              The word was: <span className="text-code-yellow">{targetWord}</span>
            </div>
          )}
          <button
            onClick={resetGame}
            className="text-code-yellow underline underline-offset-2 hover:no-underline"
          >
            Play again
          </button>
        </div>
      )}
    </div>
  );
};

export const gameCommands: Record<string, Command> = {
  wordle: {
    name: "wordle",
    description: "Play Wordle",
    category: "games",
    execute: () => <Wordle />,
  },
};

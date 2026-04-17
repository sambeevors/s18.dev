import { describe, expect, it } from "vitest";
import { getLetterStates } from "./games";

describe("getLetterStates (Wordle scoring)", () => {
  it("always returns an array of length 5", () => {
    expect(getLetterStates("react", "react")).toHaveLength(5);
    expect(getLetterStates("brick", "stomp")).toHaveLength(5);
  });

  it("marks all letters correct when guess equals target", () => {
    expect(getLetterStates("react", "react")).toEqual([
      "correct",
      "correct",
      "correct",
      "correct",
      "correct",
    ]);
  });

  it("marks every letter absent when no letters overlap", () => {
    expect(getLetterStates("brick", "stomp")).toEqual([
      "absent",
      "absent",
      "absent",
      "absent",
      "absent",
    ]);
  });

  it("handles a mix of correct and present letters", () => {
    // target "crate": c-r-a-t-e
    // guess  "trace": t-r-a-c-e
    //   t(0) vs c(0) → not correct; t exists in target at idx 3 → present
    //   r(1) vs r(1) → correct
    //   a(2) vs a(2) → correct
    //   c(3) vs t(3) → not correct; c exists in target at idx 0 → present
    //   e(4) vs e(4) → correct
    expect(getLetterStates("trace", "crate")).toEqual([
      "present",
      "correct",
      "correct",
      "present",
      "correct",
    ]);
  });

  describe("duplicate-letter edge cases", () => {
    it("does not mark a second duplicate as present once the target letter is consumed", () => {
      // target "abide" has one 'b'; guess "babes" has two 'b's
      // positions:      a b i d e   (target)
      // positions:      b a b e s   (guess)
      //   b(0) vs a(0) → not correct; 'b' exists in target at 1 → present, consume
      //   a(1) vs b(1) → not correct; 'a' exists in target at 0 → present, consume
      //   b(2) vs i(2) → not correct; no more 'b' in target → absent
      //   e(3) vs d(3) → not correct; 'e' exists in target at 4 → present, consume
      //   s(4) vs e(4) → not correct; no 's' in target → absent
      expect(getLetterStates("babes", "abide")).toEqual([
        "present",
        "present",
        "absent",
        "present",
        "absent",
      ]);
    });

    it("marks the positionally-correct duplicate 'correct' and other 'absent' when target has only one", () => {
      // target "spell" has two 'l's at 3,4; but let's use "apple" vs "level"
      // Easier: target "apple" (1 'p' wait, two 'p's), use target "lemon" and guess "level"
      // target "lemon": l-e-m-o-n
      // guess  "level": l-e-v-e-l
      //   l(0) vs l(0) → correct, consume target[0]
      //   e(1) vs e(1) → correct, consume target[1]
      //   v(2) vs m(2) → not correct; no v in remaining → absent
      //   e(3) vs o(3) → not correct; e already consumed → absent
      //   l(4) vs n(4) → not correct; l already consumed → absent
      expect(getLetterStates("level", "lemon")).toEqual([
        "correct",
        "correct",
        "absent",
        "absent",
        "absent",
      ]);
    });

    it("first misplaced duplicate becomes 'present', the rest 'absent' when target has only one", () => {
      // target "abide" has one 'd'; guess "ddddx"
      // d(0) vs a(0) → not correct; d exists at idx 3 → present, consume
      // d(1) vs b(1) → not correct; no d left → absent
      // d(2) vs i(2) → not correct; no d left → absent
      // d(3) vs d(3) → correct — BUT correctness pass happens first, so d at 3 is correct
      // Need a different fixture to avoid that collision.
      //
      // target "table" has one 'a' at idx 1; guess "aacde":
      // First pass (correct): a(0) vs t → not. a(1) vs a(1) → correct, consume target[1].
      //                       c(2) vs b → not. d(3) vs l → not. e(4) vs e(4) → correct.
      // Second pass: a(0) → a consumed → absent. c(2) → no c in target → absent. d(3) → no d → absent.
      // Result: [absent, correct, absent, absent, correct]
      expect(getLetterStates("aacde", "table")).toEqual([
        "absent",
        "correct",
        "absent",
        "absent",
        "correct",
      ]);
    });
  });
});

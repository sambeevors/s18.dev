"use client";

import { useCallback, useEffect, useState } from "react";

export function useVisualViewport() {
  const [height, setHeight] = useState<number | null>(null);

  const updateHeight = useCallback(() => {
    if (window.visualViewport) {
      setHeight(window.visualViewport.height);
    }
  }, []);

  useEffect(() => {
    updateHeight();
    const viewport = window.visualViewport;
    if (!viewport) return;

    viewport.addEventListener("resize", updateHeight);
    viewport.addEventListener("scroll", updateHeight);

    return () => {
      viewport.removeEventListener("resize", updateHeight);
      viewport.removeEventListener("scroll", updateHeight);
    };
  }, [updateHeight]);

  return height;
}

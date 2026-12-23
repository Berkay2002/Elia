"use client";

import { useRef, type TouchEvent } from "react";

// Keep vertical scrolling, edge navigation and pinch zoom native.
export function useImageSwipe(move: (direction: -1 | 1) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      const { clientX: x, clientY: y } = event.touches[0];
      start.current = event.touches.length === 1 && x > 24 && x < window.innerWidth - 24
        && (window.visualViewport?.scale ?? 1) === 1 ? { x, y } : null;
    },
    onTouchCancel() { start.current = null; },
    onTouchEnd(event: TouchEvent) {
      const from = start.current;
      start.current = null;
      if (!from || event.touches.length) return;
      const { clientX, clientY } = event.changedTouches[0];
      const dx = clientX - from.x;
      if (Math.abs(dx) >= 48 && Math.abs(dx) > 2 * Math.abs(clientY - from.y)) {
        move(dx < 0 ? 1 : -1);
      }
    },
  };
}

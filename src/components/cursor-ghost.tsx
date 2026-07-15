"use client";

import { useEffect, useRef } from "react";

export function CursorGhost() {
  const ghostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ghost = ghostRef.current;
    if (!ghost) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let visible = false;

    function handleMove(e: MouseEvent) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        ghost!.style.opacity = "1";
      }
    }
    window.addEventListener("mousemove", handleMove);

    const start = performance.now();
    let frameId: number;
    function animate(time: number) {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      const bob = Math.sin((time - start) / 300) * 6;
      const sway = Math.sin((time - start) / 500) * 4;
      ghost!.style.transform = `translate(${currentX - 20 + sway}px, ${
        currentY - 52 + bob
      }px)`;
      frameId = requestAnimationFrame(animate);
    }
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div
      ref={ghostRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9998] select-none opacity-0 drop-shadow-[0_0_16px_var(--primary)] transition-opacity duration-500"
    >
      <svg width="40" height="46" viewBox="0 0 100 115" fill="none">
        <path
          d="M10 55 A40 40 0 0 1 90 55 L90 95 Q82 106 74 95 Q66 106 58 95 Q50 106 42 95 Q34 106 26 95 Q18 106 10 95 Z"
          fill="var(--primary)"
          fillOpacity="0.55"
        />
        <circle cx="36" cy="55" r="6" fill="var(--background)" />
        <circle cx="64" cy="55" r="6" fill="var(--background)" />
      </svg>
    </div>
  );
}

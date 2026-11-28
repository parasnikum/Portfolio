"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type CursorState = "default" | "hover-link" | "hover-card" | "click";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  // Use ref for state so the RAF loop always reads the latest without re-running the effect
  const stateRef = useRef<CursorState>("default");
  const [visibleState, setVisibleState] = useState<CursorState>("default");
  const [isVisible, setIsVisible] = useState(false);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setIsVisible(true);

    const setState = (s: CursorState) => {
      stateRef.current = s;
      setVisibleState(s); // only triggers React re-render for ring CSS transitions
    };

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const onDown = () => setState("click");
    const onUp = () => {
      // Restore hover state based on what's under the cursor
      const el = document.elementFromPoint(pos.current.x, pos.current.y) as HTMLElement | null;
      if (el?.closest("a") || el?.closest("button")) {
        setState("hover-link");
      } else if (el?.closest("[data-cursor='card']")) {
        setState("hover-card");
      } else {
        setState("default");
      }
    };

    const onOver = (e: MouseEvent) => {
      // Skip while clicking so we don't interfere with click state
      if (stateRef.current === "click") return;
      const target = e.target as HTMLElement;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.tagName === "A" ||
        target.tagName === "BUTTON"
      ) {
        setState("hover-link");
      } else if (target.closest("[data-cursor='card']")) {
        setState("hover-card");
      } else {
        setState("default");
      }
    };

    const lerp = (start: number, end: number, t: number) =>
      start + (end - start) * t;

    const animate = () => {
      const s = stateRef.current;

      // Move dot directly — no React state, no re-render
      if (dotRef.current) {
        const scale = s === "click" ? 0.5 : s === "hover-link" ? 1.4 : 1;
        dotRef.current.style.transform = `translate(${pos.current.x - 3}px, ${pos.current.y - 3}px) scale(${scale})`;
      }

      // Lerp ring with lag
      ringPos.current.x = lerp(ringPos.current.x, pos.current.x, 0.12);
      ringPos.current.y = lerp(ringPos.current.y, pos.current.y, 0.12);

      if (ringRef.current) {
        const size = s === "hover-link" ? 44 : s === "hover-card" ? 52 : 28;
        const offset = size / 2;
        ringRef.current.style.transform = `translate(${ringPos.current.x - offset}px, ${ringPos.current.y - offset}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onOver);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(rafRef.current);
    };
  }, []); // ← empty deps: runs once, never tears down on state change

  if (!isVisible) return null;

  return (
    <>
      {/* Dot — position set entirely via JS in RAF, NO style.transform here */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-white pointer-events-none z-[9999] will-change-transform"
        style={{ transition: "transform 0.08s ease" }}
      />

      {/* Ring — position set via JS in RAF, size/color via React state */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] will-change-transform flex items-center justify-center"
        style={{
          width:
            visibleState === "hover-link"
              ? "44px"
              : visibleState === "hover-card"
              ? "52px"
              : "28px",
          height:
            visibleState === "hover-link"
              ? "44px"
              : visibleState === "hover-card"
              ? "52px"
              : "28px",
          border: `1.5px solid ${
            visibleState === "hover-link" || visibleState === "hover-card"
              ? "var(--accent-fire)"
              : "rgba(255,255,255,0.35)"
          }`,
          backgroundColor:
            visibleState === "hover-link"
              ? "var(--accent-glow)"
              : visibleState === "hover-card"
              ? "rgba(232,100,60,0.1)"
              : "transparent",
          transition:
            "width 0.25s cubic-bezier(0.16,1,0.3,1), height 0.25s cubic-bezier(0.16,1,0.3,1), border-color 0.2s ease, background-color 0.2s ease",
        }}
      >
        <AnimatePresence>
          {visibleState === "hover-card" && (
            <motion.span
              key="view-label"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              className="text-[9px] font-mono font-semibold tracking-widest uppercase"
              style={{ color: "var(--accent-fire)" }}
            >
              VIEW
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

export default function CursorFollower() {
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const visibleRef = useRef(false);
  const x = useMotionValue(-80);
  const y = useMotionValue(-80);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let lastInteractive = false;
    const move = (event: PointerEvent) => {
      // Direct motion values: no spring chasing the pointer and no React render per frame.
      x.set(event.clientX - 2);
      y.set(event.clientY - 2);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };
    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const next = Boolean(target?.closest("a, button, [role='button'], input, textarea, .skill-orbit"));
      if (next !== lastInteractive) {
        lastInteractive = next;
        setInteractive(next);
      }
    };
    const leave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="cursor-follower"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0, scale: interactive ? 1.06 : 1 }}
      transition={{ opacity: { duration: 0.06 }, scale: { duration: 0.1, ease: "linear" } }}
    >
      <svg viewBox="0 0 80 72" className="cursor-follower-shape" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cursor-ember" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E7A17E" />
            <stop offset="48%" stopColor="#C47757" />
            <stop offset="100%" stopColor="#914B3A" />
          </linearGradient>
          <linearGradient id="cursor-gloss" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity=".62" />
            <stop offset="55%" stopColor="#fff" stopOpacity=".08" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M9 2.7C4.1.8-.8 5.4 1.2 10.3l25.1 56.1c2.9 6.5 12.2 6.1 14.5-.7l7.8-22.9c1.2-3.5 3.9-6.2 7.4-7.4l21-7.1c7.1-2.4 7.4-12.3.4-15.1L9 2.7Z" fill="url(#cursor-ember)" stroke="#fff" strokeOpacity=".5" strokeWidth="1.2" />
        <path d="M9 2.7C4.1.8-.8 5.4 1.2 10.3l25.1 56.1c2.9 6.5 12.2 6.1 14.5-.7l7.8-22.9c1.2-3.5 3.9-6.2 7.4-7.4l21-7.1c7.1-2.4 7.4-12.3.4-15.1L9 2.7Z" fill="url(#cursor-gloss)" />
      </svg>
    </motion.div>
  );
}

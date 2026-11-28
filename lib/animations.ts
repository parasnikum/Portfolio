import { Variants, Easing } from "framer-motion";

const easeOutQuint: Easing = [0.22, 1, 0.36, 1];

export const fadeUp: Variants = {
  initial: { y: 16, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -8, opacity: 0 },
};

export const fadeUpTransition = {
  duration: 0.35,
  ease: easeOutQuint,
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem: Variants = {
  initial: { y: 14, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: easeOutQuint },
  },
};

export const scaleIn: Variants = {
  initial: { scale: 0.98, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: easeOutQuint },
  },
};

export const slideInLeft: Variants = {
  initial: { x: -16, opacity: 0 },
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: easeOutQuint },
  },
};

export const cardHover = {
  y: -2,
  transition: { duration: 0.2, ease: easeOutQuint },
};

export const buttonHover = {
  scale: 1.01,
  transition: { duration: 0.15, ease: easeOutQuint },
};

export const buttonTap = {
  scale: 0.98,
  transition: { duration: 0.1 },
};

export const pageVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.25, ease: easeOutQuint },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15, ease: easeOutQuint },
  },
};

// Clean single entrance trigger
export const viewportConfig = { once: true, margin: "-40px" };
export const viewportOnce = { once: true, margin: "-40px" };

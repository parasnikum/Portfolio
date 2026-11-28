"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { buttonHover, buttonTap } from "@/lib/animations";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const styles: Record<ButtonVariant, { bg: string; text: string; border: string }> = {
  primary: {
    bg: "#E8643C",
    text: "#FFFFFF",
    border: "1px solid #E8643C",
  },
  secondary: {
    bg: "#181A20",
    text: "#F4F4F6",
    border: "1px solid rgba(255, 255, 255, 0.12)",
  },
  ghost: {
    bg: "transparent",
    text: "#D1D5DB",
    border: "1px solid rgba(255, 255, 255, 0.12)",
  },
  danger: {
    bg: "rgba(251, 113, 133, 0.10)",
    text: "#FB7185",
    border: "1px solid rgba(251, 113, 133, 0.25)",
  },
};

export default function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  disabled = false,
  className = "",
  fullWidth = false,
}: ButtonProps) {
  const currentStyle = styles[variant];

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : buttonHover}
      whileTap={disabled ? {} : buttonTap}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md font-sans font-medium text-sm transition-colors focus-visible:ring-2 focus-visible:ring-[#E8643C] focus-visible:outline-none ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      style={{
        backgroundColor: currentStyle.bg,
        color: currentStyle.text,
        border: currentStyle.border,
        opacity: disabled ? 0.6 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {children}
    </motion.button>
  );
}

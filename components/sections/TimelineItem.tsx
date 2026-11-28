"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { viewportConfig } from "@/lib/animations";

interface TimelineItemProps {
  period: string;
  title: string;
  organization: string;
  location?: string;
  details?: string[];
  isLast?: boolean;
}

export default function TimelineItem({
  period,
  title,
  organization,
  location,
  details,
  isLast = false,
}: TimelineItemProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={viewportConfig}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex gap-5"
    >
      {/* Timeline column */}
      <div className="flex flex-col items-center">
        <div
          className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 transition-colors duration-200"
          style={{
            background: expanded ? "var(--accent-fire)" : "var(--border-mid)",
            border: "2px solid var(--bg-base)",
            boxShadow: expanded ? "0 0 0 3px rgba(232,100,60,0.2)" : "none",
          }}
        />
        {!isLast && (
          <div
            className="flex-1 w-px mt-2"
            style={{ background: "var(--border-subtle)" }}
          />
        )}
      </div>

      {/* Content */}
      <div className={`pb-8 flex-1 ${isLast ? "pb-0" : ""}`}>
        <button
          onClick={() => details && setExpanded(!expanded)}
          className="text-left w-full group"
          style={{ cursor: details ? "pointer" : "default" }}
        >
          <div className="flex flex-wrap items-start gap-2 justify-between">
            <div>
              <h4
                className="font-syne font-bold text-base group-hover:text-[var(--accent-fire)] transition-colors"
                style={{ color: "var(--text-primary)" }}
              >
                {title}
              </h4>
              <p
                className="text-sm mt-0.5"
                style={{ color: "var(--text-secondary)" }}
              >
                {organization}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="text-xs px-2.5 py-1 rounded-full"
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  color: "var(--text-tertiary)",
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                {period}
              </span>
              {details && (
                <motion.span
                  animate={{ rotate: expanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ color: "var(--text-tertiary)", fontSize: "0.75rem" }}
                >
                  ↓
                </motion.span>
              )}
            </div>
          </div>
          {location && (
            <p
              className="text-xs mt-1"
              style={{ color: "var(--text-tertiary)", fontFamily: "var(--font-dm-mono)" }}
            >
              📍 {location}
            </p>
          )}
        </button>

        {/* Expandable details */}
        <AnimatePresence>
          {expanded && details && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <ul className="mt-4 space-y-2">
                {details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: "var(--accent-fire)" }}
                    />
                    <span
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {detail}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

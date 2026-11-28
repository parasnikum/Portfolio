"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SiGithub, SiGmail } from "react-icons/si";

interface Section {
  id: string;
  label: string;
}

interface MobileMenuProps {
  sections: Section[];
  activeSection: string;
  isHome: boolean;
  onSectionClick: (id: string) => void;
  onClose: () => void;
}

export default function MobileMenu({
  sections,
  activeSection,
  isHome,
  onSectionClick,
  onClose,
}: MobileMenuProps) {
  return (
    <motion.div
      key="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-50 bg-[#0B0C0E]/95 backdrop-blur-xl flex flex-col justify-between p-6 md:hidden"
      onClick={onClose}
    >
      {/* Top bar with close button */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4" onClick={(e) => e.stopPropagation()}>
        <span className="nav-wordmark text-lg text-white">
          Paras Nikum <span className="text-[#E8643C] font-mono text-[10px]">© 26</span>
        </span>
        <button
          onClick={onClose}
          className="text-xs font-mono text-[#A1A1AA] hover:text-white px-3 py-1.5 border border-white/[0.1]"
          aria-label="Close menu"
        >
          Close [Esc]
        </button>
      </div>

      {/* Navigation links */}
      <nav
        className="flex flex-col gap-3 py-8"
        onClick={(e) => e.stopPropagation()}
        aria-label="Mobile Navigation"
      >
        {sections.map((section, i) => (
          <motion.div
            key={section.id}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.04, duration: 0.2 }}
          >
            {isHome ? (
              <button
                onClick={() => onSectionClick(section.id)}
                className={`w-full text-left py-2.5 px-3 rounded flex items-center justify-between font-mono text-base transition-colors ${
                  activeSection === section.id
                    ? "bg-[#1D2024] text-[#F0EEE9] font-medium border border-white/[0.14]"
                    : "text-[#D1D5DB] hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <span>{section.label}</span>
                <span className="text-xs text-[#71717A]">#0{i + 1}</span>
              </button>
            ) : (
              <Link
                href={`/#${section.id}`}
                onClick={onClose}
                className="w-full text-left py-2.5 px-3 rounded flex items-center justify-between font-mono text-base text-[#D1D5DB] hover:text-white hover:bg-white/[0.04]"
              >
                <span>{section.label}</span>
                <span className="text-xs text-[#71717A]">#0{i + 1}</span>
              </Link>
            )}
          </motion.div>
        ))}
      </nav>

      {/* Bottom Footer Details */}
      <div className="space-y-4 border-t border-white/[0.08] pt-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 text-xs font-mono text-[#A1A1AA]">
          <span className="w-1.5 h-1.5 bg-[#E17A55]" />
          <span>Open to software engineering opportunities</span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/parasnikum"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 border border-white/[0.08] text-xs font-mono text-[#D1D5DB] hover:text-white"
          >
            <SiGithub size={14} /> GitHub
          </a>
          <a
            href="mailto:parasnikum@gmail.com"
            className="flex items-center gap-2 px-3 py-2 border border-white/[0.08] text-xs font-mono text-[#D1D5DB] hover:text-white"
          >
            <SiGmail size={14} /> Email
          </a>
        </div>
      </div>
    </motion.div>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import "./navbar.css";
import { SiGithub, SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export const sections = [
  { id: "hero", label: "Overview" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "What I do" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) return;

    const NAVBAR_H = 120;

    const update = () => {
      const scrollY = window.scrollY;
      let current = sections[0].id;

      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY - NAVBAR_H;
        if (scrollY >= top) current = id;
      }

      setActiveSection(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isHome]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: "smooth" });
    setMobileOpen(false);
  };

  const isActive = (id: string) => isHome && activeSection === id;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 nav-shell transition-colors duration-200 ${
          scrolled ? "nav-shell-scrolled" : ""
        }`}
      >
        <div className="nav-inner mx-auto px-6 h-[76px] flex items-center justify-between">
          {/* Logo */}
          {isHome ? (
            <button
              onClick={() => scrollToSection("hero")}
              className="flex items-center gap-1 group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8643C] rounded p-1"
              aria-label="Back to top"
            >
              <span className="nav-wordmark text-lg tracking-tight text-white group-hover:text-[#E8643C] transition-colors">
                Paras Nikum
              </span>
              <span className="text-[#E8643C] font-mono text-[10px]">© 26</span>
            </button>
          ) : (
            <Link
              href="/"
              className="flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8643C] rounded p-1"
              aria-label="Paras Nikum Home"
            >
              <span className="nav-wordmark text-lg tracking-tight text-white group-hover:text-[#E8643C] transition-colors">
                Paras Nikum
              </span>
              <span className="text-[#E8643C] font-mono text-[10px]">© 26</span>
            </Link>
          )}

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            {sections.map((section) => (
              <div key={section.id} className="relative">
                {isHome ? (
                  <button
                    onClick={() => scrollToSection(section.id)}
                    className={`px-3 py-1.5 text-[11px] font-mono transition-colors rounded ${
                      isActive(section.id)
                        ? "text-[#F4F4F6] font-medium"
                        : "text-[#A1A1AA] hover:text-[#F4F4F6]"
                    }`}
                  >
                    {section.label}
                  </button>
                ) : (
                  <Link
                    href={`/#${section.id}`}
                    className="px-3 py-1.5 text-[11px] font-mono text-[#A1A1AA] hover:text-[#F4F4F6] transition-colors rounded"
                  >
                    {section.label}
                  </Link>
                )}

                {isActive(section.id) && (
                  <motion.div
                    layoutId="active-indicator"
                    className="absolute -bottom-1 left-3 right-3 h-[2px] bg-[#E8643C]"
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </div>
            ))}
          </nav>

          {/* Direct contact and profile links */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="mailto:parasnikum@gmail.com"
              aria-label="Email Paras Nikum"
              title="Email"
              className="nav-social-link"
            >
              <SiGmail size={16} />
            </a>
            <a
              href="https://linkedin.com/in/parasnikum"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Paras Nikum on LinkedIn"
              title="LinkedIn"
              className="nav-social-link"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href="https://github.com/parasnikum"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Paras Nikum on GitHub"
              title="GitHub"
              className="nav-social-link"
            >
              <SiGithub size={17} />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8 rounded p-1 text-[#A1A1AA] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8643C]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`block h-0.5 w-6 bg-current transition-transform duration-200 ${
                mobileOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-transform duration-200 ${
                mobileOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu
            sections={sections}
            activeSection={activeSection}
            isHome={isHome}
            onSectionClick={scrollToSection}
            onClose={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

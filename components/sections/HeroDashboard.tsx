"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroDashboard() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="hero" className="hero-shell relative overflow-hidden">
      <div className="hero-gridline" aria-hidden="true" />
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease }}
        >
          <div className="hero-kicker">
            <span className="hero-kicker-line" />
            <span>Software engineer · Pune / Remote India</span>
          </div>
          <Link
            href="#contact"
            className="hero-hiring-callout"
            aria-label="Available for software engineering opportunities. Contact Paras."
          >
            <span className="hero-hiring-mark" aria-hidden="true">
              ↗
            </span>
            <span className="hero-hiring-copy">
              <span className="hero-hiring-eyebrow">A NOTE TO RECRUITERS</span>
              <strong>Looking for my next opportunity.</strong>
              <span className="hero-hiring-detail">
                Available for software engineering roles · Pune / Remote India
              </span>
            </span>
            <span className="hero-hiring-action">
              Let’s talk <ArrowUpRight size={14} />
            </span>
          </Link>

          <h1 className="hero-title">
            Software built
            <span className="hero-title-serif">
              <span>with intent.</span>
            </span>
          </h1>

          <p className="hero-description">
            I’m Paras Nikum a software engineer focused on backend systems,
            developer tools and thoughtful full-stack products. I like working
            where product decisions meet the details of how software actually
            runs.
          </p>
          <p className="hero-stackline">
            Node.js <span>·</span> TypeScript <span>·</span> React{" "}
            <span>·</span> PostgreSQL
          </p>

          <div className="hero-actions">
            <Link href="#projects" className="hero-primary-action">
              Explore selected work{" "}
              <ArrowDownRight size={17} strokeWidth={1.7} />
            </Link>
            <Link href="#contact" className="hero-secondary-action">
              Hire me <ArrowUpRight size={15} strokeWidth={1.7} />
            </Link>
          </div>

          <div className="hero-socials" aria-label="Social links">
            <a
              href="https://github.com/parasnikum"
              target="_blank"
              rel="noreferrer"
            >
              <SiGithub size={16} /> <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/parasnikum"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={16} /> <span>LinkedIn</span>
            </a>
            <a href="mailto:parasnikum@gmail.com">
              <span className="hero-social-email">↗</span> <span>Email</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-portrait-wrap"
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease }}
        >
          <div className="hero-portrait-meta">
            <span>Open to software engineering roles</span>
            <span>Portfolio / 2026</span>
          </div>
          <div className="hero-portrait">
            <Image
              src="/paras.png"
              alt="Portrait of Paras Nikum"
              fill
              priority
              sizes="(max-width: 900px) 90vw, 43vw"
              className="hero-portrait-image"
            />
            <div className="hero-portrait-caption">
              <span>Paras Nikum</span>
              <span>Backend · Product · Systems</span>
            </div>
          </div>
          <div className="hero-portrait-foot">
            <span>Building from Pune, India</span>
            <span className="hero-foot-mark">PN—26</span>
          </div>
        </motion.div>
      </div>

      <div className="hero-bottomline">
        <span>Selected work, experiments &amp; notes</span>
        <a href="#projects">
          Scroll to explore <span>↓</span>
        </a>
      </div>
    </section>
  );
}

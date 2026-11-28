"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/lib/projects";
import "./project-detail.css";
import Tag from "@/components/ui/Tag";
import ProjectVisualPreview from "@/components/sections/ProjectVisualPreview";
import { SiGithub } from "react-icons/si";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiMaximize2, FiX, FiZoomIn, FiZoomOut, FiCopy, FiCheck } from "react-icons/fi";

interface Props {
  project: Project;
  prev: Project | null;
  next: Project | null;
}

export default function ProjectDetailClient({ project, prev, next }: Props) {
  // Combine single image and optional extra images into gallery array
  const gallery = project.images && project.images.length > 0 
    ? project.images 
    : [project.image];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [diagScale, setDiagScale] = useState(1);
  const [copied, setCopied] = useState(false);
  const [diagLightboxOpen, setDiagLightboxOpen] = useState(false);

  const copyDiagram = () => {
    if (project.architectureDiagram) {
      navigator.clipboard.writeText(project.architectureDiagram);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : gallery.length - 1));
      }
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev < gallery.length - 1 ? prev + 1 : 0));
      }
    };

    if (lightboxOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [lightboxOpen, gallery.length]);
  return (
    <div className="project-detail-shell min-h-screen bg-[#0B0C0E] text-[#F4F4F6] pt-[88px] pb-14">
      <div className="max-w-6xl mx-auto px-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 mb-4 text-xs font-mono text-[#A1A1AA]">
          <Link
            href="/#projects"
            className="hover:text-white transition-colors flex items-center gap-1 p-1 rounded hover:bg-white/[0.04]"
          >
            ← Back to Projects
          </Link>
          <span className="text-white/20">/</span>
          <span className="text-[#E8643C]">{project.name}</span>
        </div>

        {/* Compact project overview: details on the left, stack and links beside it */}
        <header className="project-overview-grid">
          <div className="project-overview-copy">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-[11px] font-mono tracking-wide text-[#E17A55]">{project.category}</span>
              <span className="text-white/20">/</span>
              <span className="text-[11px] font-mono text-[#85858D]">{project.year}</span>
              <span className="project-status">{project.status}</span>
            </div>
            <h1 className="font-syne font-bold text-3xl sm:text-4xl tracking-tight text-[#F4F4F6]">{project.name}</h1>
            <p className="mt-2 text-sm sm:text-base text-[#A1A1AA] font-sans leading-relaxed">{project.tagline}</p>
            <p className="mt-3 max-w-2xl text-xs text-[#777982] leading-relaxed">{project.description}</p>
            <div className="project-impact-line">
              <span className="project-impact-dot" aria-hidden="true" />
              <span>{project.impact}</span>
            </div>
          </div>

          <div className="project-overview-side">
            <div>
              <span className="project-meta-label">Built with</span>
              <div className="project-stack-inline">
                {project.tech.map((tech) => <Tag key={tech} label={tech} />)}
              </div>
            </div>
            <div className="project-top-links">
              {project.links.live && (
                <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="project-demo-link">
                  Live demo <FiArrowUpRight size={14} />
                </a>
              )}
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="project-source-link">
                  <SiGithub size={14} /> GitHub <FiArrowUpRight size={12} />
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Interactive Image Carousel & Gallery */}
        <div className="project-gallery-wrap">
          <div className="relative group rounded-xl overflow-hidden border border-white/[0.1] bg-[#0A0C10]">
            {/* Main Carousel Image */}
            <div 
              onClick={() => setLightboxOpen(true)}
              className="project-gallery-frame relative w-full cursor-zoom-in bg-[#0A0C10] overflow-hidden"
            >
              <Image
                src={gallery[currentIndex]}
                alt={`${project.name} preview slide ${currentIndex + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain object-center p-2 sm:p-3"
                priority
              />
                          </div>

            {/* Expand / Fullscreen Button */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute top-4 right-4 z-20 p-2.5 bg-[#101113]/90 border border-white/15 text-white/90 hover:text-white transition-colors"
              title="View in full screen"
              aria-label="View in full screen"
            >
              <FiMaximize2 size={16} />
            </button>

            {/* Prev / Next Controls (Only when multiple images exist) */}
            {gallery.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : gallery.length - 1));
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-[#101113]/90 border border-white/15 text-white/90 hover:text-white transition-colors"
                  aria-label="Previous image"
                >
                  <FiChevronLeft size={18} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex((prev) => (prev < gallery.length - 1 ? prev + 1 : 0));
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-[#101113]/90 border border-white/15 text-white/90 hover:text-white transition-colors"
                  aria-label="Next image"
                >
                  <FiChevronRight size={18} />
                </button>

                {/* Slide Counter Overlay */}
                <div className="absolute bottom-4 left-4 z-20 px-3 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-xs font-mono text-zinc-300">
                  {currentIndex + 1} / {gallery.length}
                </div>
              </>
            )}
          </div>

          {/* Thumbnails row if multiple images exist */}
          {gallery.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative flex-shrink-0 w-20 sm:w-24 aspect-video overflow-hidden border transition-colors ${
                    currentIndex === idx
                      ? "border-[#E8643C] ring-2 ring-[#E8643C]/30 scale-[1.02]"
                      : "border-white/10 opacity-60 hover:opacity-100"
                  }`}
                  aria-label={`Jump to image ${idx + 1}`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ──────────────── SYSTEM ARCHITECTURE & README DIAGRAM SECTION ──────────────── */}
        <section className="my-12 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#A1A1AA]">
            <span className="flex items-center gap-2">
              <span className="text-[#E8643C] font-bold">#</span>
              <span className="text-[#F0F0F2] font-medium">System architecture and workflow</span>
            </span>
            <span className="text-[#A1A1AA] text-[11px]">
              Architecture overview
            </span>
          </div>

          <div className="rounded-2xl bg-[#0D0F14] border border-white/[0.1] overflow-hidden shadow-2xl">
            {/* Top Toolbar: File Name, Zoom In/Out, Reset, Copy, Fullscreen */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#13151D] border-b border-white/[0.08] text-xs font-mono">
              <div className="flex items-center gap-2 text-zinc-300">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 inline-block" />
                <span className="ml-2 text-zinc-400 font-mono text-[11px]">
                  architecture-spec.md
                </span>
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center gap-1.5">
                {project.architectureDiagram && (
                  <>
                    <button
                      onClick={() => setDiagScale((s) => Math.max(0.75, s - 0.15))}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 transition-colors"
                      title="Zoom Out"
                      aria-label="Zoom Out"
                    >
                      <FiZoomOut size={14} />
                    </button>
                    <span className="text-[10px] text-zinc-400 px-1 font-mono">
                      {Math.round(diagScale * 100)}%
                    </span>
                    <button
                      onClick={() => setDiagScale((s) => Math.min(2.0, s + 0.15))}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 transition-colors"
                      title="Zoom In"
                      aria-label="Zoom In"
                    >
                      <FiZoomIn size={14} />
                    </button>
                    <button
                      onClick={copyDiagram}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 transition-colors text-[11px]"
                      title="Copy Diagram"
                    >
                      {copied ? <FiCheck size={12} className="text-[#4ADE80]" /> : <FiCopy size={12} />}
                      <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </>
                )}

                <button
                  onClick={() => setDiagLightboxOpen(true)}
                  className="p-1.5 rounded-lg bg-[#E8643C]/15 hover:bg-[#E8643C]/25 text-[#E8643C] border border-[#E8643C]/30 transition-colors ml-1"
                  title="Expand Fullscreen"
                  aria-label="Expand Diagram Fullscreen"
                >
                  <FiMaximize2 size={14} />
                </button>
              </div>
            </div>

            {/* Main Interactive Diagram / Spec Viewer */}
            <div className="p-4 sm:p-6 space-y-5">
              {/* Telemetry / Live Component Preview */}
              <div className="rounded-xl overflow-hidden border border-white/[0.06] bg-[#0A0C10]">
                <ProjectVisualPreview project={project} />
              </div>

              {/* README-style Architecture Diagram with Zoom & Horizontal Scroll */}
              {project.architectureDiagram ? (
                <div className="relative rounded-xl bg-black/60 border border-white/[0.08] p-4 sm:p-5 overflow-hidden">
                  <div className="overflow-x-auto pb-2">
                    <pre
                      style={{
                        transform: `scale(${diagScale})`,
                        transformOrigin: "top left",
                        transition: "transform 0.15s ease-out",
                      }}
                      className="font-mono text-xs sm:text-[13px] text-zinc-200 leading-relaxed whitespace-pre select-text inline-block min-w-full"
                    >
                      {project.architectureDiagram}
                    </pre>
                  </div>
                  <div className="pt-2 text-[10px] font-mono text-zinc-500 border-t border-white/[0.05] flex items-center justify-between">
                    <span>Scroll horizontally or use zoom controls to inspect the diagram</span>
                    <button 
                      onClick={() => setDiagScale(1)} 
                      className="text-zinc-400 hover:text-white underline"
                    >
                      Reset 100%
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#12141A] border border-white/[0.08]">
                  <pre className="font-mono text-xs text-zinc-300 leading-relaxed overflow-x-auto">
                    {project.architectureSummary}
                  </pre>
                </div>
              )}

              {/* Architecture Blueprint Image if Available */}
              {project.architectureImage && project.architectureImage !== project.image && (
                <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-zinc-950 relative group">
                  <div 
                    onClick={() => setDiagLightboxOpen(true)}
                    className="relative aspect-[16/9] w-full cursor-zoom-in"
                  >
                    <Image
                      src={project.architectureImage}
                      alt={`${project.name} Architecture Diagram`}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="p-3 bg-zinc-900/90 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span>Visual Topology Architecture Map</span>
                    <button
                      onClick={() => setDiagLightboxOpen(true)}
                      className="text-[#E8643C] hover:underline flex items-center gap-1"
                    >
                      <span>Open Fullscreen</span>
                      <FiMaximize2 size={12} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2-Column Details Grid */}
        <div className="project-detail-lower grid gap-8 py-6">
          {/* Main 2-Col Content */}
          <div className="space-y-7 max-w-4xl">
            {/* Overview */}
            <section className="space-y-3">
              <h2 className="font-syne font-bold text-lg text-white">
                Project Overview &amp; Problem Statement
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed font-sans">
                {project.description}
              </p>
            </section>

            {/* Role & Specific Contribution */}
            <section className="space-y-3 p-4 rounded-lg bg-[#12141A] border border-white/[0.08]">
              <h2 className="font-syne font-medium text-sm text-[#E17A55]">
                Engineering Contribution &amp; Architecture
              </h2>
              <p className="text-sm text-[#D1D5DB] leading-relaxed font-sans">
                {project.role}
              </p>
            </section>

            {/* Highlights */}
            <section className="space-y-4">
              <h2 className="font-syne font-bold text-lg text-white">
                Key Technical Highlights
              </h2>
              <ul className="space-y-2.5">
                {project.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-md bg-[#12141A] border border-white/[0.06] text-xs font-sans text-[#D1D5DB] leading-relaxed"
                  >
                    <span className="font-mono text-[#E8643C] font-bold text-xs mt-0.5">
                      0{i + 1}.
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>


        </div>

        {/* Adjacent Project Navigation */}
        <nav className="project-pagination" aria-label="Project pagination">
          {prev ? (
            <Link href={`/projects/${prev.slug}`} className="project-pagination-card project-pagination-prev">
              <span className="project-pagination-kicker"><FiChevronLeft size={13} /> PREVIOUS PROJECT</span>
              <strong>{prev.name}</strong>
              <span className="project-pagination-meta">{prev.category} <span>·</span> {prev.year}</span>
            </Link>
          ) : <div />}

          {next ? (
            <Link href={`/projects/${next.slug}`} className="project-pagination-card project-pagination-next">
              <span className="project-pagination-kicker">NEXT PROJECT <FiChevronRight size={13} /></span>
              <strong>{next.name}</strong>
              <span className="project-pagination-meta">{next.category} <span>·</span> {next.year}</span>
            </Link>
          ) : <Link href="/#projects" className="project-pagination-card project-pagination-next">
            <span className="project-pagination-kicker">BACK TO WORK <FiArrowUpRight size={13} /></span>
            <strong>Explore all projects</strong>
            <span className="project-pagination-meta">Return to the project collection</span>
          </Link>}
        </nav>
      </div>

      {/* ──────────────── FULLSCREEN LIGHTBOX MODAL ──────────────── */}
      {lightboxOpen && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-label="Image preview full screen"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 anim-fade-in"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Top Bar with counter & close */}
          <div className="absolute top-5 left-6 right-6 flex items-center justify-between z-30 pointer-events-auto">
            <div className="flex items-center gap-3">
              <span className="font-syne font-bold text-sm text-zinc-200">
                {project.name}
              </span>
              {gallery.length > 1 && (
                <span className="text-xs font-mono text-zinc-400 px-2 py-0.5 rounded bg-white/10">
                  {currentIndex + 1} / {gallery.length}
                </span>
              )}
            </div>

            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Close (Esc)"
              aria-label="Close"
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Fullscreen Image Container */}
          <div 
            className="relative w-full max-w-6xl max-h-[82vh] aspect-video flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={gallery[currentIndex]}
              alt={`${project.name} full screen preview`}
              fill
              className="object-contain select-none"
              priority
            />
          </div>

          {/* Previous / Next buttons for lightbox */}
          {gallery.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex((prev) => (prev > 0 ? prev - 1 : gallery.length - 1));
                }}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 bg-[#17191c] border border-white/[0.12] text-white transition-colors hover:bg-[#24272b]"
                aria-label="Previous image"
              >
                <FiChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex((prev) => (prev < gallery.length - 1 ? prev + 1 : 0));
                }}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 bg-[#17191c] border border-white/[0.12] text-white transition-colors hover:bg-[#24272b]"
                aria-label="Next image"
              >
                <FiChevronRight size={24} />
              </button>
            </>
          )}

          {/* Keyboard tip hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[11px] font-mono text-zinc-500 hidden sm:block">
            Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300">Esc</kbd> to close, <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300">→</kbd> to navigate
          </div>
        </div>
      )}

      {/* ──────────────── FULLSCREEN ARCHITECTURE DIAGRAM / README MODAL ──────────────── */}
      {diagLightboxOpen && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-label="Architecture Diagram full screen"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 anim-fade-in"
          onClick={() => setDiagLightboxOpen(false)}
        >
          <div className="absolute top-5 left-6 right-6 flex items-center justify-between z-30 pointer-events-auto">
            <div className="flex items-center gap-3">
              <span className="font-syne font-bold text-sm text-black-200">
                {project.name} — Architecture Specification
              </span>
              <span className="text-xs font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                Full-Screen View
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={copyDiagram}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors text-xs font-mono"
              >
                {copied ? <FiCheck size={14} className="text-[#4ADE80]" /> : <FiCopy size={14} />}
                <span>{copied ? "Copied" : "Copy Code"}</span>
              </button>
              <button
                onClick={() => setDiagLightboxOpen(false)}
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Close (Esc)"
                aria-label="Close"
              >
                <FiX size={20} />
              </button>
            </div>
          </div>

          {/* Modal Container */}
          <div 
            className="w-full max-w-5xl max-h-[85vh] bg-[#0D0F14] border border-white/10 rounded-2xl p-6 overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {project.architectureDiagram ? (
              <pre className="font-mono text-sm sm:text-base text-zinc-200 leading-relaxed whitespace-pre select-text">
                {project.architectureDiagram}
              </pre>
            ) : project.architectureImage ? (
              <div className="relative aspect-[16/9] w-full min-h-[400px]">
                <Image
                  src={project.architectureImage}
                  alt={`${project.name} Architecture`}
                  fill
                  className="object-contain"
                />
              </div>
            ) : (
              <pre className="font-mono text-sm text-zinc-300">
                {project.architectureSummary}
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

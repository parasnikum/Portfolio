"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="project-card"
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.32, delay: Math.min(index % 3, 2) * 0.035, ease }}
    >
      <Link
        href={"/projects/" + project.slug}
        className="project-card-visual"
        aria-label={"View " + project.name + " case study"}
      >
        <div className="project-image-stage">
          <Image
            src={project.image}
            alt={project.name + " interface screenshot"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="project-card-image"
            priority={index < 2}
          />
        </div>
        <span className="project-card-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="project-glass-overlay">
          <span className="project-glass-top">
            <span>{project.category}</span>
            <ArrowUpRight size={17} strokeWidth={1.7} />
          </span>
          <span className="project-glass-title">{project.name}</span>
          <span className="project-glass-action">View case study <ArrowUpRight size={13} /></span>
        </span>
      </Link>

      <div className="project-card-caption">
        <div className="project-card-caption-main">
          <div>
            <h3><Link href={"/projects/" + project.slug}>{project.name}</Link></h3>
            <p>{project.tagline}</p>
          </div>
          {project.links.github && (
            <a
              className="project-card-github"
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label={"View " + project.name + " source on GitHub"}
            >
              <SiGithub size={15} />
            </a>
          )}
        </div>
        <div className="project-card-caption-meta">
          <span>{project.year}</span>
          <span>{project.status === "Active" ? "In progress" : "Shipped"}</span>
          <span>{project.tech.slice(0, 3).join(" · ")}</span>
        </div>
      </div>
    </motion.article>
  );
}

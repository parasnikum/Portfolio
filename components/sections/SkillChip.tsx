"use client";

import {
  SiJavascript, SiTypescript, SiNodedotjs, SiExpress, SiSocketdotio,
  SiLangchain, SiDocker, SiLinux, SiNginx, SiRedis, SiPostgresql,
  SiMongodb, SiMysql, SiReact, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiGit, SiGithub, SiPostman,
} from "react-icons/si";
import { FaJava, FaAws, FaCode, FaKey, FaDatabase, FaCloud, FaLink } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import type { IconType } from "react-icons";
import type { CSSProperties } from "react";

interface SkillChipProps { name: string; icon: string; }

const iconMap: Record<string, IconType> = {
  SiJavascript, SiTypescript, FaJava, SiNodedotjs, SiExpress, SiSocketdotio,
  SiLangchain, SiDocker, SiLinux, SiNginx, SiRedis, SiPostgresql, SiMongodb,
  SiMysql, SiReact, SiNextdotjs, SiTailwindcss, SiHtml5, SiGit, SiGithub, SiPostman,
  SiAmazonwebservices: FaAws, SiVisualstudiocode: VscVscode,
  FaCode, FaKey, FaDatabase, FaCloud, FaLink,
};

export default function SkillChip({ name, icon, color }: SkillChipProps & { color?: string }) {
  const IconComponent = iconMap[icon];
  return (
    <div className="skill-orbit" tabIndex={0} role="img" aria-label={name}>
      <span className="skill-orbit-icon" style={{ color: color || "#766f63", "--skill-brand": color || "#a85d40" } as CSSProperties}>
        {IconComponent ? <IconComponent size={21} aria-hidden="true" /> : <span className="skill-orbit-fallback">{name.slice(0, 2)}</span>}
      </span>
      <span className="skill-orbit-tooltip" role="tooltip">{name}</span>
    </div>
  );
}

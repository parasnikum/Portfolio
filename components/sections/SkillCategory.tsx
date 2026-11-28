"use client";

import { SkillCategory as SkillCategoryType } from "@/lib/skills";
import SkillChip from "./SkillChip";

interface SkillCategoryProps { category: SkillCategoryType; }

export default function SkillCategory({ category }: SkillCategoryProps) {
  return (
    <div className="skill-reference-group">
      <h3 className="skill-reference-title">{category.label}</h3>
      <div className="skill-reference-icons">
        {category.skills.map((skill) => (
          <SkillChip key={skill.name} name={skill.name} icon={skill.icon} color={skill.color} />
        ))}
      </div>
    </div>
  );
}

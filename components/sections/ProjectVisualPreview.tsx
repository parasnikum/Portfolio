"use client";

import { Project } from "@/lib/projects";

interface ProjectVisualPreviewProps {
  project: Project;
}

export default function ProjectVisualPreview({ project }: ProjectVisualPreviewProps) {
  const stages = project.architectureSummary
    .split("→")
    .map((stage) => stage.trim())
    .filter(Boolean);

  return (
    <div className="w-full bg-[#141619] border border-white/[0.08] p-5 sm:p-7">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <p className="text-[10px] text-[#85847F] font-mono">SYSTEM MAP</p>
          <h3 className="mt-1 text-sm text-[#F0EEE9]">{project.name}</h3>
        </div>
        <span className="text-[10px] text-[#85847F] font-mono">{String(stages.length).padStart(2, "0")} stages</span>
      </div>

      <ol className="grid gap-2 pt-5">
        {stages.map((stage, index) => (
          <li key={`${stage}-${index}`} className="flex items-stretch gap-3">
            <div className="flex flex-col items-center">
              <span className="grid w-7 h-7 place-items-center border border-white/[0.14] text-[10px] font-mono text-[#E17A55]">
                {String(index + 1).padStart(2, "0")}
              </span>
              {index < stages.length - 1 && <span className="w-px flex-1 min-h-3 bg-white/[0.14]" />}
            </div>
            <div className="flex-1 py-1.5">
              <p className="text-sm leading-relaxed text-[#D8D6D0]">{stage}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-5 pt-4 border-t border-white/[0.08] text-[10px] leading-relaxed text-[#85847F] font-mono">
        Conceptual request and processing path · based on the project architecture
      </p>
    </div>
  );
}

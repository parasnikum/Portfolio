"use client";

import { ReactNode } from "react";

interface ContactCardProps {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  external?: boolean;
}

export default function ContactCard({
  href,
  icon,
  label,
  value,
  external = false,
}: ContactCardProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex items-center gap-3.5 p-3.5 rounded-lg bg-[#12141A] border border-white/[0.08] hover:border-white/[0.2] transition-colors group focus-visible:ring-2 focus-visible:ring-[#E8643C]"
    >
      <div className="w-9 h-9 bg-[#1D2024] border border-white/[0.08] text-[#B5B3AD] flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-mono text-[#85847F]">
          {label}
        </p>
        <p className="text-xs font-mono text-[#F4F4F6] truncate group-hover:text-[#E8643C] transition-colors">
          {value}
        </p>
      </div>
    </a>
  );
}

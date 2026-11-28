interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <div className={`section-kicker ${className}`}>
      <span className="section-kicker-line" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

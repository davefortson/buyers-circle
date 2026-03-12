type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
};

export default function SectionLabel({
  children,
  className = "",
}: SectionLabelProps) {
  return (
    <span
      className={`font-body font-bold text-[11px] uppercase tracking-[2px] text-forest-mid ${className}`.trim()}
    >
      {children}
    </span>
  );
}

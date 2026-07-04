export function ImagePlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`placeholder-block ${className}`}>
      <svg viewBox="0 0 24 24" className="h-8 w-8 text-cyan/50" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path d="M4 16.5 9 11l3.5 3.5L16 11l4 5.5M4 6h16v13H4z" strokeLinejoin="round" />
        <circle cx="9" cy="8.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
      <p className="max-w-[85%] text-xs font-medium uppercase tracking-wide text-steel">
        [REPLACE: {label}]
      </p>
    </div>
  );
}

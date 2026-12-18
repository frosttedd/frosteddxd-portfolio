interface SectionHeaderProps {
  index: string;
  label: string;
}

export function SectionHeader({ index, label }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex items-center gap-4 sm:mb-14">
      <p className="kicker whitespace-nowrap">
        <span className="text-ice">{index}</span>
        <span aria-hidden="true"> / </span>
        {label}
      </p>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </div>
  );
}

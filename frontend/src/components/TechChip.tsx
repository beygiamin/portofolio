interface TechChipProps {
  children: string
}

export function TechChip({ children }: TechChipProps) {
  return (
    <span className="inline-flex items-center border border-line bg-raised px-2 py-1 font-mono text-[10px] font-medium text-muted">
      {children}
    </span>
  )
}

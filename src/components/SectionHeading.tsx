interface SectionHeadingProps {
  number: string
  title: string
  file: string
  status?: string
}

export function SectionHeading({ number, title, file, status }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
      <h2 className="font-pixel text-lg font-bold tracking-wide text-ink sm:text-xl">
        <span className="mr-2 text-blue">{number} //</span>
        {title}
      </h2>
      <span
        className={`font-mono text-[10px] font-semibold tracking-wider ${status ? 'border border-yellow bg-yellow px-2 py-1 text-black shadow-[2px_2px_0_#000]' : 'text-muted'}`}
      >
        {status ?? file}
      </span>
    </div>
  )
}

export function PixelCat() {
  return (
    <svg aria-hidden="true" className="h-16 w-16 sm:h-20 sm:w-20" viewBox="0 0 32 32">
      <path d="M5 8h4V4h5l2 4h3l3-4h5v5h3v17H2V11h3z" fill="#111319" />
      <path d="M7 10h18v14H7z" fill="#fef3c7" />
      <path d="M7 10h5v14H7z" fill="#f5c27c" />
      <path d="M20 10h5v14h-5z" fill="#d88948" />
      <path d="M9 14h4v2H9zm10 0h4v2h-4z" fill="#111319" />
      <path d="M14 17h4v4h-4z" fill="#dc2626" />
      <path d="M13 21h6v2h-6z" fill="#f87171" />
    </svg>
  )
}

export function PixelGear({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 100 100">
      <rect height="50" width="50" x="25" y="25" />
      <rect height="20" width="26" x="37" y="6" />
      <rect height="20" width="26" x="37" y="74" />
      <rect height="26" width="20" x="6" y="37" />
      <rect height="26" width="20" x="74" y="37" />
      <rect height="18" width="18" x="16" y="16" />
      <rect height="18" width="18" x="66" y="16" />
      <rect height="18" width="18" x="16" y="66" />
      <rect height="18" width="18" x="66" y="66" />
      <circle cx="50" cy="50" r="13" fill="var(--gear-hole, #0c0e14)" />
    </svg>
  )
}

export function HeadphonesArt() {
  return (
    <svg aria-hidden="true" className="h-28 w-28 drop-shadow-xl sm:h-36 sm:w-36" fill="none" viewBox="0 0 160 160">
      <path d="M34 88V74a46 46 0 0 1 92 0v14" stroke="#52525b" strokeLinecap="round" strokeWidth="14" />
      <path d="M40 84V75a40 40 0 0 1 80 0v9" stroke="#a1a1aa" strokeLinecap="round" strokeWidth="7" />
      <rect fill="#71717a" height="45" rx="8" width="26" x="22" y="78" />
      <rect fill="#27272a" height="30" rx="6" width="15" x="28" y="85" />
      <rect fill="#71717a" height="45" rx="8" width="26" x="112" y="78" />
      <rect fill="#27272a" height="30" rx="6" width="15" x="117" y="85" />
      <ellipse cx="80" cy="140" fill="#000" opacity=".2" rx="44" ry="7" />
    </svg>
  )
}

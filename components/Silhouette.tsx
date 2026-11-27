/** Siluetă line-art pentru cardurile echipei (fără poze cu persoane reale). */
export function Silhouette({ variant = 0 }: { variant?: number }) {
  const hair = [
    "M60 50c-4-24 12-36 40-36s44 12 40 36c-2 12-4 22-2 40-8-14-6-34-10-44-12 10-44 10-56 0-4 10-2 30-10 44 2-18 0-28-2-40z",
    "M64 46c0-20 14-30 36-30s36 10 36 30c-8-8-22-10-36-10s-28 2-36 10z",
    "M58 54c-2-26 14-40 42-40s44 14 42 40c4 20 6 50 0 72-6-24-10-44-12-62-14 8-46 8-60 0-2 18-6 38-12 62-6-22-4-52 0-72z",
    "M62 50c-2-22 12-34 38-34s40 12 38 34c-10-6-20-14-38-14s-28 8-38 14z",
  ][variant % 4];
  return (
    <svg viewBox="0 0 200 240" aria-hidden="true" className="h-full w-full">
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d={hair} />
        <ellipse cx="100" cy="62" rx="30" ry="36" />
        <path d="M86 96c0 8-2 14-6 18M114 96c0 8 2 14 6 18" />
        <path d="M30 240c4-62 34-98 70-104 36 6 66 42 70 104" />
        <path d="M80 114c6 10 14 16 20 16s14-6 20-16" opacity=".6" />
      </g>
    </svg>
  );
}

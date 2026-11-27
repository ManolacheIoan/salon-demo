import { firma } from "@/content/site";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <circle cx="20" cy="20" r="18.5" />
        <path d="M14 11v18h12" strokeLinecap="square" />
        <path d="M26 11.5a9 9 0 0 1 4 7.5" strokeLinecap="round" opacity=".7" />
      </g>
    </svg>
  );
}

export function Logo({ sub = true }: { sub?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="size-9 shrink-0 text-accent-ink" />
      <span className="flex flex-col leading-none">
        <span className="logo display text-[1.35rem] md:text-[1.6rem]">{firma.nume}</span>
        {sub && <span className="mt-1 text-[.6rem] font-semibold uppercase tracking-[.3em] text-muted">Hair &amp; Beauty</span>}
      </span>
    </span>
  );
}

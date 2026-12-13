import { site } from '../data/site'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#inicio" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label={`${site.name}, ir al inicio`}>
      <span className="relative grid size-9 place-items-center rounded-full border-2 border-current transition-transform duration-500 group-hover:rotate-90">
        <svg viewBox="-10 -10 20 20" className="size-4" aria-hidden="true">
          <path fill="currentColor" d="M-2-6h4v2h2v2h2v4h-2v2h-2v2h-4v-2h-2v-2h-2v-4h2v-2h2z" />
        </svg>
      </span>
      <span className="font-title text-lg tracking-[0.18em] uppercase">{site.name}</span>
    </a>
  )
}

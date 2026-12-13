/** Íconos de marca simples (lucide ya no incluye logos de marcas). */
export function SocialIcon({ id, className = 'size-5' }: { id: 'instagram' | 'facebook' | 'tiktok'; className?: string }) {
  const common = { className, viewBox: '0 0 24 24', 'aria-hidden': true as const, focusable: false as const }
  if (id === 'instagram')
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  if (id === 'facebook')
    return (
      <svg {...common} fill="currentColor">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" />
      </svg>
    )
  return (
    <svg {...common} fill="currentColor">
      <path d="M16.6 3c.3 2.1 1.6 3.6 3.9 3.8v3c-1.4.1-2.7-.3-3.9-1v6.1c0 4-3.3 6.3-6.6 5.6-4.4-1-5.2-6.9-1.2-9 1-.5 2.1-.7 3.2-.6v3.1c-.4-.1-.9-.1-1.3 0-1.6.4-2 2.6-.6 3.4 1.4.8 3.4-.1 3.4-2.1V3z" />
    </svg>
  )
}

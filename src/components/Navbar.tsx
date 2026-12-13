import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { site } from '../data/site'
import { useScrolled } from '../hooks/useScrolled'
import { useBodyLock } from '../hooks/useBodyLock'
import { Logo } from './Logo'
import { SocialIcon } from './SocialIcons'

/** Navbar fija: transparente sobre el hero (tinta según el sabor) y con blur al hacer scroll. */
export function Navbar({ ink }: { ink: 'light' | 'dark' }) {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  useBodyLock(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      // trampa de foco simple dentro del menú móvil
      if (e.key === 'Tab' && panelRef.current) {
        const els = [
          toggleRef.current,
          ...panelRef.current.querySelectorAll<HTMLElement>('a, button'),
        ].filter((el): el is HTMLElement => !!el)
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)')
    const close = () => mql.matches && setOpen(false)
    mql.addEventListener('change', close)
    return () => mql.removeEventListener('change', close)
  }, [])

  const dark = !scrolled && !open && ink === 'dark'
  const textColor = dark ? 'text-tinta' : 'text-white'

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${textColor} ${
          scrolled && !open ? 'bg-noche/75 shadow-[0_1px_0_rgba(255,255,255,.08)] backdrop-blur-lg' : 'bg-transparent'
        }`}
      >
        <nav aria-label="Principal" className="container-x flex h-16 items-center justify-between gap-6 md:h-20">
          <Logo className="relative z-10" />

          <ul className="hidden items-center gap-1 lg:flex">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative rounded-full px-4 py-2 text-sm font-semibold tracking-wide opacity-90 transition hover:opacity-100 after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#reservas"
              className={`hidden rounded-full px-5 py-2.5 text-sm font-bold transition hover:scale-[1.03] active:scale-95 sm:inline-flex ${
                dark ? 'bg-tinta text-white' : 'bg-white text-tinta'
              }`}
            >
              Reservar
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              className="relative z-10 grid size-11 place-items-center rounded-full border border-current/30 lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-noche px-6 pt-24 pb-10 text-white lg:hidden"
          >
            <ul className="flex flex-1 flex-col justify-center gap-2">
              {site.nav.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-1 font-display text-[clamp(2.75rem,13vw,5rem)] leading-tight tracking-wide uppercase transition hover:text-madera-2"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-6">
              <a href="#reservas" onClick={() => setOpen(false)} className="rounded-full bg-white px-6 py-3 font-bold whitespace-nowrap text-tinta">
                Reservar mesa
              </a>
              <div className="flex gap-2">
                {site.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full border border-white/25"
                  >
                    <SocialIcon id={s.id} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

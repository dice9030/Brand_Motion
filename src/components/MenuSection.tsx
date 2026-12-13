import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { menu } from '../data/menu'
import { SectionTitle } from './Reveal'

export function MenuSection() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const cat = menu[active]

  const onKey = (e: KeyboardEvent) => {
    let n = active
    if (e.key === 'ArrowRight') n = (active + 1) % menu.length
    else if (e.key === 'ArrowLeft') n = (active - 1 + menu.length) % menu.length
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = menu.length - 1
    else return
    e.preventDefault()
    setActive(n)
    tabs.current[n]?.focus()
  }

  return (
    <section id="carta" aria-labelledby="carta-title" className="scroll-mt-16 bg-noche py-24 text-white md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle kicker="La carta" title="Hecho hoy, para hoy." light id="carta-title" />
        </div>

        <div
          role="tablist"
          aria-label="Categorías de la carta"
          className="mb-10 grid grid-cols-4 gap-1 pb-2 sm:flex sm:gap-2 sm:overflow-x-auto sm:[scrollbar-width:none]"
          onKeyDown={onKey}
        >
          {menu.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${c.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative shrink-0 rounded-full px-1 py-2.5 text-xs font-bold tracking-wide sm:px-6 sm:py-3 sm:text-sm transition-colors ${
                i === active ? 'text-tinta' : 'text-white hover:bg-white/10'
              }`}
            >
              {i === active && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full bg-madera-2"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={cat.id}
            id={`panel-${cat.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${cat.id}`}
            tabIndex={0}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid gap-x-16 md:grid-cols-2"
          >
            {cat.items.map((item) => (
              <li key={item.name} className="group border-b border-white/15 py-6">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-title text-lg md:text-xl">{item.name}</h3>
                  <span className="flex-1 translate-y-[-4px] border-b-2 border-dotted border-white/25" aria-hidden="true" />
                  <p className="font-display text-2xl tracking-wide text-madera-2">S/ {item.price}</p>
                </div>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/75">{item.description}</p>
                {item.tags && (
                  <ul className="mt-2 flex gap-2" aria-label="Etiquetas">
                    {item.tags.map((t) => (
                      <li key={t} className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-orange-100">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
        <p className="mt-10 text-sm text-white/70">Precios en soles, incluyen IGV. Consulta por opciones sin gluten y alérgenos.</p>
      </div>
    </section>
  )
}

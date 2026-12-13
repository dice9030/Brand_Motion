import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { testimonials } from '../data/testimonials'
import { useAutoRotate } from '../hooks/useAutoRotate'
import { usePageVisible } from '../hooks/usePageVisible'
import { useSwipe } from '../hooks/useSwipe'
import { Reveal } from './Reveal'

export function Testimonials() {
  const reduce = !!useReducedMotion()
  const visible = usePageVisible()
  const [hold, setHold] = useState(false)
  const { index, go, next, prev } = useAutoRotate(testimonials.length, 6500, reduce || hold || !visible)
  const [dir, setDir] = useState(1)
  const t = testimonials[index]
  const swipe = useSwipe(
    () => {
      setDir(1)
      next()
    },
    () => {
      setDir(-1)
      prev()
    },
  )

  return (
    <section
      aria-labelledby="testimonios-title"
      aria-roledescription="carrusel"
      className="relative overflow-hidden bg-lomo py-24 text-white md:py-32"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      {...swipe}
    >
      <Quote aria-hidden className="absolute -top-10 -left-10 size-72 rotate-180 text-white/10 md:size-[26rem]" />
      <div className="container-x relative">
        <Reveal className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-orange-100 uppercase">Testimonios</p>
          <h2 id="testimonios-title" className="font-title text-4xl md:text-6xl">
            Lo que dicen en la mesa
          </h2>
        </Reveal>

        <div className="relative mx-auto grid max-w-3xl">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: 60 * dir }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 * dir }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <div className="mb-6 flex justify-center gap-1" role="img" aria-label={`${t.rating} de 5 estrellas`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} aria-hidden className={`size-5 ${i < t.rating ? 'fill-ceviche text-ceviche' : 'text-white/40'}`} />
                ))}
              </div>
              <blockquote className="text-[clamp(1.35rem,3vw,2.1rem)] leading-snug font-semibold">“{t.quote}”</blockquote>
              <figcaption className="mt-8">
                <span className="font-title text-lg">{t.author}</span>
                <span className="block text-sm text-orange-100">{t.detail}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              setDir(-1)
              prev()
            }}
            aria-label="Testimonio anterior"
            className="grid size-11 place-items-center rounded-full border-2 border-white/50 transition hover:bg-white hover:text-lomo"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <div className="flex gap-1">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setDir(i > index ? 1 : -1)
                  go(i)
                }}
                aria-label={`Ver testimonio ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                className="grid size-8 place-items-center"
              >
                <span className={`block h-2 rounded-full bg-white transition-all ${i === index ? 'w-7' : 'w-2 opacity-50'}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setDir(1)
              next()
            }}
            aria-label="Testimonio siguiente"
            className="grid size-11 place-items-center rounded-full border-2 border-white/50 transition hover:bg-white hover:text-lomo"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  )
}

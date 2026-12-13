import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { about } from '../data/site'
import { useCountUp } from '../hooks/useCountUp'
import { DishImage } from './DishImage'
import { Reveal } from './Reveal'

function Counter({ stat, start }: { stat: (typeof about.stats)[number]; start: boolean }) {
  const reduce = !!useReducedMotion()
  const v = useCountUp(stat.value, start, reduce)
  const shown = v.toLocaleString('es-PE', { minimumFractionDigits: stat.decimals, maximumFractionDigits: stat.decimals })
  const final = stat.value.toLocaleString('es-PE', { minimumFractionDigits: stat.decimals })
  return (
    <div className="flex flex-col-reverse border-t-2 border-tinta pt-4">
      <dt className="mt-2 text-sm font-semibold text-tinta/80">{stat.label}</dt>
      <dd className="font-display text-4xl leading-none tabular-nums sm:text-5xl md:text-6xl" aria-label={`${final}${stat.suffix}`}>
        <span aria-hidden="true">
          {shown}
          <span className="text-[0.5em]">{stat.suffix}</span>
        </span>
      </dd>
    </div>
  )
}

export function About() {
  const statsRef = useRef<HTMLDListElement>(null)
  const inView = useInView(statsRef, { once: true, amount: 0.5 })
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="scroll-mt-16 bg-crema py-24 md:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="mb-3 text-xs font-bold tracking-[0.25em] text-naranja-osc uppercase">{about.kicker}</p>
            <h2 id="nosotros-title" className="font-title text-4xl leading-[1.02] md:text-5xl xl:text-6xl">
              {about.title}
            </h2>
          </Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-tinta/85">{p}</p>
            </Reveal>
          ))}
          <dl ref={statsRef} className="mt-12 grid grid-cols-3 gap-4 md:gap-8">
            {about.stats.map((s) => (
              <Counter key={s.label} stat={s} start={inView} />
            ))}
          </dl>
        </div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute -top-6 -right-4 -z-0 size-32 rounded-full bg-ceviche md:size-44" aria-hidden="true" />
          <div className="absolute -bottom-6 -left-4 size-24 rounded-full bg-lomo md:size-32" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
            <DishImage
              id={about.image.id}
              alt={about.image.alt}
              label="Nuestro salón"
              className="aspect-[4/3] h-auto w-full transition-transform duration-700 hover:scale-105"
            />
          </div>
          <p className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-tinta px-5 py-2.5 text-sm font-bold whitespace-nowrap text-white shadow-lg">
            Desde 2013 en Lima
          </p>
        </motion.div>
      </div>
    </section>
  )
}

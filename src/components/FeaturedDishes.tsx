import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { featured, type FeaturedDish } from '../data/featured'
import { TopPlate } from './Bowl'

const EASE = [0.16, 1, 0.3, 1] as const

function DishBlock({ dish, index }: { dish: FeaturedDish; index: number }) {
  const reversed = index % 2 === 1
  return (
    <article
      aria-labelledby={`plato-${dish.id}`}
      className="relative overflow-hidden text-white"
      style={{ background: `linear-gradient(to bottom, ${dish.bands[0]} 0 58%, ${dish.bands[1]} 58% 100%)` }}
    >
      <div
        className={`container-x grid items-center gap-6 py-14 sm:py-20 md:min-h-[80svh] md:gap-12 lg:min-h-[92svh] lg:grid-cols-2 ${
          reversed ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        <motion.div
          className="mx-auto w-[min(72vw,560px)] sm:w-[min(64vw,560px)] lg:w-full lg:max-w-[600px]"
          initial={{ rotate: -20, opacity: 0, scale: 0.85 }}
          whileInView={{ rotate: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <TopPlate image={dish.image} name={dish.name} alt={dish.alt} className="aspect-square w-full" />
        </motion.div>

        <motion.div
          className={`text-center lg:text-left ${reversed ? 'lg:justify-self-start' : 'lg:justify-self-end'}`}
          initial={{ opacity: 0, x: reversed ? -60 : 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
        >
          <p className="text-xs font-bold tracking-[0.25em] uppercase">{dish.label}</p>
          <h3
            id={`plato-${dish.id}`}
            className="mt-5 font-display text-[clamp(2.6rem,11vw,8.5rem)] leading-[0.95] tracking-wide break-words"
          >
            {dish.name}
          </h3>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-madera-2 lg:mx-0" />
          <p className="mx-auto mt-5 max-w-md leading-relaxed lg:mx-0">{dish.description}</p>
          <div className="mt-7 flex items-center justify-center gap-5 lg:justify-start">
            <p className="font-title text-3xl">
              <span className="sr-only">Precio: </span>S/ {dish.price}
            </p>
            <a
              href="#carta"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-white px-5 py-2.5 text-sm font-bold transition hover:bg-white hover:text-tinta"
            >
              Ver en la carta
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
        </motion.div>
      </div>
    </article>
  )
}

export function FeaturedDishes() {
  return (
    <section aria-label="Platos destacados">
      <h2 className="sr-only">Platos destacados</h2>
      {featured.map((d, i) => (
        <DishBlock key={d.id} dish={d} index={i} />
      ))}
    </section>
  )
}

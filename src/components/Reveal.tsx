import { motion } from 'motion/react'
import type { ReactNode } from 'react'

/** Aparición al entrar en pantalla: fade + translateY(40px). */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'article'
}) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  )
}

export function SectionTitle({
  kicker,
  title,
  light,
  id,
}: {
  kicker: string
  title: string
  light?: boolean
  id?: string
}) {
  return (
    <Reveal className="mb-8 md:mb-12">
      <p className={`mb-3 text-xs font-bold tracking-[0.25em] uppercase ${light ? 'text-orange-200' : 'text-naranja-osc'}`}>
        {kicker}
      </p>
      <h2 id={id} className={`font-title text-4xl leading-[1.02] md:text-6xl ${light ? 'text-white' : 'text-tinta'}`}>
        {title}
      </h2>
    </Reveal>
  )
}

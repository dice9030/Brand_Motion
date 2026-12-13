import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { tableDishes } from '../data/featured'
import { tableCombo } from '../data/site'
import { AndeanPlate } from './art/AndeanPlate'
import { AndeanSun } from './art/AndeanSun'
import { TRAY_RATIO, TrayStack } from './art/Tray'
import { TopPlate } from './Bowl'

/** Plato alrededor de la bandeja: aparece escalonado según el scroll. */
function TablePlate({
  i,
  total,
  progress,
  reduce,
  dish,
}: {
  i: number
  total: number
  progress: MotionValue<number>
  reduce: boolean
  dish: (typeof tableDishes)[number]
}) {
  const a = (i / total) * Math.PI * 2 - Math.PI / 2 + Math.PI / total
  const left = 50 + Math.cos(a) * 33
  const top = 50 + Math.sin(a) * 30
  const start = 0.32 + i * 0.045
  const opacity = useTransform(progress, [start, start + 0.12], [0, 1])
  const scale = useTransform(progress, [start, start + 0.16], [0.4, 1])
  const rotate = useTransform(progress, [start, start + 0.2], [-60, 0])
  return (
    <motion.div
      className="absolute w-[19%] -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${left}%`, top: `${top}%`, ...(reduce ? {} : { opacity, scale, rotate }) }}
    >
      <TopPlate image={dish.image} name={dish.name} alt={dish.name} className="aspect-square w-full" />
    </motion.div>
  )
}

/**
 * "Para la mesa": sección sticky (200vh, 120vh en móvil). Al hacer scroll la bandeja
 * pasa de 3/4 (rotateX 55°) a vista cenital (0°) y crece de 0,8 a 1,1.
 */
export function ForTheTable() {
  const ref = useRef<HTMLElement>(null)
  const reduce = !!useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end end'] })

  const rotateX = useTransform(p, [0.2, 0.85], [55, 0])
  const scale = useTransform(p, [0.2, 0.85], [0.8, 1.1])
  const rotateZ = useTransform(p, [0.1, 1], [-28, 0])
  const trayY = useTransform(p, [0.1, 0.85], ['18%', '0%'])
  const sunScale = useTransform(p, [0.35, 0.85], [0.35, 1])
  const sunRotate = useTransform(p, [0.2, 1], [-40, 40])
  const sunOpacity = useTransform(p, [0.35, 0.6], [0, 1])
  const wordOpacity = useTransform(p, [0.45, 0.9], [0, 0.13])
  const wordY = useTransform(p, [0.45, 0.95], ['30%', '0%'])
  const textOpacity = useTransform(p, [0.45, 0.7], [0, 1])
  const textX = useTransform(p, [0.45, 0.75], [-40, 0])

  return (
    <section
      ref={ref}
      aria-labelledby="mesa-title"
      className="relative h-[120vh] bg-noche text-white md:h-[200vh]"
    >
      <div className="sticky top-0 h-svh overflow-x-clip">
        {/* palabra gigante semitransparente */}
        <motion.p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[10%] text-center font-display text-[24vw] leading-none whitespace-nowrap text-white select-none md:top-[6%] md:text-[19vw]"
          style={reduce ? { opacity: 0.12 } : { opacity: wordOpacity, y: wordY }}
        >
          {tableCombo.bigWord}
        </motion.p>

        {/* sol andino */}
        <motion.div
          aria-hidden="true"
          className="absolute top-[24%] left-1/2 w-[min(95vw,620px)] -translate-x-1/2 md:top-[24%] lg:top-[10%] lg:left-[58%]"
          style={reduce ? undefined : { scale: sunScale, rotate: sunRotate, opacity: sunOpacity }}
        >
          <AndeanSun className="h-auto w-full" />
        </motion.div>

        {/* bandeja: 3/4 → cenital */}
        <div className="absolute top-[48%] left-1/2 w-[115vw] max-w-[1080px] -translate-x-1/2 [perspective:1400px] md:top-[46%] md:w-[96vw] lg:top-[30%] lg:left-[58%] lg:w-[min(70vw,980px)]">
          <motion.div
            className="relative w-full [transform-style:preserve-3d]"
            style={{
              aspectRatio: TRAY_RATIO,
              ...(reduce ? { scale: 1 } : { rotateX, scale, rotateZ, y: trayY }),
            }}
          >
            <TrayStack depth={26}>
              <div className="absolute top-1/2 left-1/2 w-[23%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_18px_22px_rgba(0,0,0,.35)]">
                <AndeanPlate className="h-auto w-full" />
              </div>
              {tableDishes.map((d, i) => (
                <TablePlate key={d.image} i={i} total={tableDishes.length} progress={p} reduce={reduce} dish={d} />
              ))}
            </TrayStack>
          </motion.div>
        </div>

        {/* texto */}
        <motion.div
          className="container-x relative z-20 pt-24 md:pt-28 lg:pt-[16vh]"
          style={reduce ? undefined : { opacity: textOpacity, x: textX }}
        >
          <div className="max-w-sm rounded-3xl bg-noche/55 p-5 backdrop-blur-sm lg:p-0 lg:bg-transparent lg:backdrop-blur-none">
            <p className="text-xs font-bold tracking-[0.25em] text-orange-200 uppercase">{tableCombo.kicker}</p>
            <h2 id="mesa-title" className="mt-3 font-title text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] uppercase">
              Para la
              <br />
              mesa
            </h2>
            <p className="mt-2 font-display text-3xl tracking-wide text-madera-2 md:text-4xl">{tableCombo.title}</p>
            <p className="mt-3 hidden text-sm leading-relaxed text-white/85 md:block">{tableCombo.description}</p>
            <div className="mt-4 flex items-center gap-4">
              <p className="font-title text-3xl">
                S/ {tableCombo.price}
              </p>
              <a
                href="#reservas"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-tinta transition hover:-translate-y-0.5"
              >
                Pedir
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

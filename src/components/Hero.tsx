import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Pause, Play } from 'lucide-react'
import { flavors, type Flavor } from '../data/flavors'
import { site } from '../data/site'
import { useAutoRotate } from '../hooks/useAutoRotate'
import { useMouseParallax } from '../hooks/useMouseParallax'
import { usePageVisible } from '../hooks/usePageVisible'
import { useSwipe } from '../hooks/useSwipe'
import { AndeanPlate } from './art/AndeanPlate'
import { Ingredient, type FloaterKind } from './art/Floaters'
import { TRAY_RATIO, TrayStack } from './art/Tray'
import { PlateCutout } from './PlateCutout'
import { DishImage } from './DishImage'

const ROTATE_MS = 3000
const EASE = [0.16, 1, 0.3, 1] as const

/** Posiciones de los 6 flotantes (en móvil solo se muestran los 3 primeros). */
const FLOATER_SLOTS: { className: string; depth: number; rot: number; from: [number, number]; bob: number }[] = [
  { className: 'top-[13%] left-[3%] w-14 md:top-[16%] md:left-[6%] md:w-20 lg:top-[13%] lg:left-[29%] lg:w-24', depth: 40, rot: -18, from: [-260, -120], bob: 3.4 },
  { className: 'top-[15%] right-[3%] w-12 md:top-[18%] md:right-[7%] md:w-20 lg:top-[16%] lg:right-[27%] lg:w-20', depth: -55, rot: 24, from: [260, -140], bob: 4.2 },
  { className: 'top-[46%] left-[1%] w-12 md:top-[58%] md:left-[4%] md:w-16 lg:top-[62%] lg:left-[26%] lg:w-16', depth: 70, rot: 40, from: [-300, 80], bob: 3.8 },
  { className: 'hidden md:block md:top-[60%] md:right-[5%] md:w-20 lg:top-auto lg:bottom-[17%] lg:right-[15%] lg:w-20', depth: -35, rot: -30, from: [300, 120], bob: 4.8 },
  { className: 'hidden md:block md:bottom-[15%] md:left-[4%] md:w-14 lg:bottom-[12%] lg:left-[5%] lg:w-16', depth: 25, rot: 12, from: [-200, 240], bob: 3.1 },
  { className: 'hidden md:block md:top-[34%] md:right-[2%] md:w-14 lg:hidden min-[1800px]:block min-[1800px]:top-[30%] min-[1800px]:right-[3%] min-[1800px]:w-14', depth: -80, rot: -50, from: [240, -200], bob: 4.5 },
]

function Floater({
  kind,
  flavorId,
  slot,
  mx,
  my,
  reduce,
}: {
  kind: FloaterKind
  flavorId: string
  slot: (typeof FLOATER_SLOTS)[number]
  mx: MotionValue<number>
  my: MotionValue<number>
  reduce: boolean
}) {
  const px = useTransform(mx, (v) => v * slot.depth)
  const py = useTransform(my, (v) => v * slot.depth * 0.7)
  // rotación de entrada "aleatoria" pero estable por sabor/posición
  const spin = ((flavorId.length * 37 + slot.depth) % 180) - 90
  return (
    <motion.div className={`absolute ${slot.className}`} style={{ x: px, y: py }}>
      <AnimatePresence>
        <motion.div
          key={flavorId}
          className="absolute inset-x-0 top-0"
          initial={{ x: slot.from[0], y: slot.from[1], rotate: slot.rot + spin, opacity: 0, scale: 0.6 }}
          animate={{ x: 0, y: 0, rotate: slot.rot, opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.3 } }}
          transition={{ type: 'spring', stiffness: 70, damping: 14, mass: 0.9 }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, 4, 0] }}
            transition={{ duration: slot.bob, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Ingredient kind={kind} className="h-auto w-full drop-shadow-[0_12px_14px_rgba(0,0,0,.28)]" />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

/** Escenario central: palabra gigante, plato andino, bandeja ondulada y 3 platos sin fondo. */
function Stage({ flavor, index }: { flavor: Flavor; index: number }) {
  const left = flavors[(index + flavors.length - 1) % flavors.length]
  const right = flavors[(index + 1) % flavors.length]
  // la palabra ocupa como máximo el 110 % del ancho del escenario (unidades cqi)
  const fit = (110 / (flavor.word.length * 0.52)).toFixed(2)

  const bowlSlots = [
    { key: 'l', f: left, className: 'left-[-2%] top-[44%] w-[34%] z-10', delay: 0.05 },
    { key: 'r', f: right, className: 'right-[-2%] top-[44%] w-[34%] z-10', delay: 0.1 },
    { key: 'c', f: flavor, className: 'left-[26%] top-[47%] w-[48%] z-20', delay: 0 },
  ]

  return (
    <div className="relative mx-auto aspect-[1/0.82] w-[90vw] max-w-[560px] [container-type:inline-size] md:w-[64vw] md:max-w-[620px] lg:w-full lg:max-w-[min(100%,calc((100svh-250px)/0.82))]">
      {/* palabra gigante */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-15%] left-1/2 w-[120%] -translate-x-1/2 md:top-[-13%] lg:top-[-12%]"
        style={{ '--fit': `${fit}cqi` } as CSSProperties}
      >
        <AnimatePresence initial={false}>
          <motion.span
            key={flavor.id}
            initial={{ y: '40%', opacity: 0, filter: 'blur(14px)' }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: '-40%', opacity: 0, filter: 'blur(14px)' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-relief absolute inset-x-0 top-0 block text-center font-display leading-[0.86] tracking-[0.01em] text-white select-none text-[length:min(40cqi,var(--fit))]"
          >
            {flavor.word}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* plato decorativo andino */}
      <motion.div
        className="absolute top-0 left-[23%] w-[54%]"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
      >
        {/* giran los anillos; el Inti del centro queda siempre derecho */}
        <div className="drop-shadow-[0_24px_30px_rgba(0,0,0,.3)]">
          <AndeanPlate className="h-auto w-full" rotate={index * 60} />
        </div>
      </motion.div>

      {/* bandeja ondulada en 3D */}
      <div className="absolute inset-0 [perspective:1100px]">
        <motion.div
          className="absolute top-[31%] left-[-5%] w-[110%] [transform-style:preserve-3d]"
          style={{ aspectRatio: TRAY_RATIO }}
          initial={{ rotateX: 62, scale: 0.6, opacity: 0, y: 40 }}
          animate={{ rotateX: 62, rotateZ: (index % 2 ? 1 : -1) * 6, scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, rotateZ: { type: 'spring', stiffness: 50, damping: 12 } }}
        >
          <TrayStack depth={22} />
        </motion.div>
      </div>

      {/* bowls */}
      {bowlSlots.map((s) => (
        <div key={s.key} className={`absolute ${s.className}`}>
          <div className="aspect-[1/0.78] w-full" />
          <AnimatePresence>
            <motion.div
              key={s.f.id}
              className="absolute inset-0"
              initial={{ scale: 0.35, rotate: -110, opacity: 0, y: -50 }}
              animate={{ scale: 1, rotate: 0, opacity: 1, y: 0 }}
              exit={{ scale: 0.35, rotate: 110, opacity: 0, y: -30, transition: { duration: 0.35, ease: 'easeIn' } }}
              transition={{ type: 'spring', stiffness: 160, damping: 17, delay: s.delay + 0.1 }}
            >
              <PlateCutout
                cutout={s.f.cutout}
                image={s.f.image}
                name={s.f.word}
                tone={s.f.color}
                alt={s.key === 'c' ? `${s.f.dish} servido en plato` : ''}
                priority={s.key === 'c'}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export function Hero({ onInkChange }: { onInkChange: (ink: Flavor['ink']) => void }) {
  const reduce = !!useReducedMotion()
  const visible = usePageVisible()
  const [hovering, setHovering] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const paused = reduce || hovering || userPaused || !visible
  const { index, go, next, prev } = useAutoRotate(flavors.length, ROTATE_MS, paused)
  const flavor = flavors[index]
  const sectionRef = useRef<HTMLElement>(null)
  const { x: mx, y: my } = useMouseParallax(sectionRef, !reduce)
  const swipe = useSwipe(next, prev)

  useEffect(() => onInkChange(flavor.ink), [flavor.ink, onInkChange])

  const light = flavor.ink === 'light'
  const hoverProps = {
    onPointerEnter: (e: PointerEvent) => e.pointerType === 'mouse' && setHovering(true),
    onPointerLeave: () => setHovering(false),
  }

  return (
    <motion.section
      ref={sectionRef}
      id="inicio"
      aria-roledescription="carrusel"
      aria-label="Sabores de la casa"
      className={`relative isolate flex min-h-svh flex-col overflow-hidden lg:h-svh lg:min-h-[720px] ${light ? 'text-white' : 'text-tinta'}`}
      initial={false}
      animate={{ backgroundColor: flavor.color }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      style={{ transition: 'color .6s ease' }}
      {...swipe}
    >
      <h1 className="sr-only">
        {site.name}: {site.claim} en Miraflores, Lima
      </h1>
      {/* luz y viñeta */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 55%, rgba(255,255,255,.22), transparent 70%), linear-gradient(to bottom, rgba(0,0,0,0) 60%, rgba(0,0,0,.18))',
        }}
      />

      {/* flotantes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
        {FLOATER_SLOTS.map((slot, i) => (
          <Floater key={i} kind={flavor.floaters[i]} flavorId={flavor.id} slot={slot} mx={mx} my={my} reduce={reduce} />
        ))}
      </div>

      <div className="container-x relative z-20 grid flex-1 xl:max-w-[1600px] grid-cols-1 content-center items-center gap-y-8 pt-28 pb-8 [grid-template-areas:'stage'_'text'] md:pt-28 md:[grid-template-areas:'text'_'stage'] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.7fr)_minmax(0,0.85fr)] lg:gap-x-8 lg:pt-20 lg:pb-4 lg:[grid-template-areas:'text_stage_info']">
        {/* texto */}
        <div className="relative z-30 text-center [grid-area:text] md:mx-auto md:max-w-md lg:mx-0 lg:max-w-[18rem] lg:self-center lg:text-left">
          <p className="mb-4 text-xs font-bold tracking-[0.25em] uppercase">
            Sabor {String(index + 1).padStart(2, '0')} · {flavor.dish}
          </p>
          <div className="relative min-h-[3.1em] font-title text-[clamp(2rem,7.5vw,2.6rem)] leading-[0.98] lg:text-[clamp(2.2rem,3.2vw,3.25rem)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={flavor.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                {flavor.motto.map((l, i) => (
                  <span key={i} className="block">
                    {l}
                  </span>
                ))}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="mx-auto mt-5 max-w-sm text-[0.95rem] leading-relaxed font-medium lg:mx-0">{flavor.text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href="#carta"
              className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-lg transition hover:-translate-y-0.5 active:translate-y-0 ${
                light ? 'bg-white text-tinta' : 'bg-tinta text-white'
              }`}
            >
              Ver la carta
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href="#reservas"
              className="inline-flex items-center rounded-full border-2 border-current px-6 py-3 text-sm font-bold transition hover:bg-current/10"
            >
              Reservar mesa
            </a>
          </div>
        </div>

        {/* escenario */}
        <div className="mt-[11vw] [grid-area:stage] md:mt-[10vw] lg:mt-[4vh]" {...hoverProps}>
          <Stage flavor={flavor} index={index} />
        </div>

        {/* info derecha */}
        <div className="relative z-30 hidden self-center justify-self-end text-right [grid-area:info] lg:block">
          <div className="flex items-start justify-end gap-2 font-display leading-[0.8]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={flavor.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="text-[clamp(6rem,10vw,10rem)]"
              >
                {String(index + 1).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
            <span className="mt-2 text-2xl">/{String(flavors.length).padStart(2, '0')}</span>
          </div>
          <div
            className={`mt-6 ml-auto w-52 rounded-2xl xl:w-60 border p-5 text-left backdrop-blur-md ${
              light ? 'border-white/30 bg-white/15' : 'border-black/15 bg-white/35'
            }`}
          >
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase">
              <Clock className="size-4" aria-hidden /> Mar a dom
            </p>
            <p className="mt-2 font-title text-xl">Desde las 12:00</p>
            <div className={`my-4 h-px ${light ? 'bg-white/30' : 'bg-black/15'}`} />
            <p className="text-sm font-medium">{flavor.dish}</p>
            <p className="font-title text-2xl">S/ {flavor.price}</p>
          </div>
        </div>
      </div>

      {/* controles */}
      <div className="container-x relative z-20 flex items-center justify-center gap-3 pb-6 md:pb-8" {...hoverProps}>
        <button
          type="button"
          onClick={prev}
          aria-label="Sabor anterior"
          className="hidden size-11 place-items-center rounded-full border-2 border-current/40 transition hover:border-current sm:grid"
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <ul className="flex items-center gap-1 sm:gap-2.5">
          {flavors.map((f, i) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Ver ${f.dish}`}
                aria-current={i === index ? 'true' : undefined}
                className={`relative grid size-10 place-items-center rounded-full transition-transform sm:size-11 duration-300 ${
                  i === index ? 'scale-110' : 'opacity-75 hover:opacity-100'
                }`}
              >
                <span
                  className={`block size-8 overflow-hidden sm:size-9 rounded-full border-2 ${i === index ? 'border-current' : 'border-white/60'}`}
                >
                  <DishImage id={f.image} alt="" label={f.word.slice(0, 1)} shape="circle" className="h-full w-full" tone={f.color} />
                </span>
                {i === index && !paused && (
                  <motion.span
                    key={index}
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-1/2 h-0.5 w-6 -translate-x-1/2 origin-left rounded-full bg-current"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: ROTATE_MS / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={next}
          aria-label="Sabor siguiente"
          className="hidden size-11 place-items-center rounded-full border-2 border-current/40 transition hover:border-current sm:grid"
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>
        {!reduce && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? 'Reanudar rotación de sabores' : 'Pausar rotación de sabores'}
            aria-pressed={userPaused}
            className="grid size-10 place-items-center rounded-full border-2 border-current/40 transition hover:border-current sm:size-11"
          >
            {userPaused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          </button>
        )}
      </div>

      <p className="sr-only" aria-live={paused ? 'polite' : 'off'}>
        Sabor {index + 1} de {flavors.length}: {flavor.dish}
      </p>
    </motion.section>
  )
}

import { motion } from 'motion/react'
import { chakanaPath, grecaRing, useSvgId } from './svgUtils'

/*
 * Plato de cerámica peruana (vista cenital), todo en SVG:
 *  - borde de tocapus incas (cuadros textiles con motivos),
 *  - greca escalonada inca negra sobre oro,
 *  - aro de engobe crema con espirales de Nazca y rombos,
 *  - Inti (sol inca) dorado con rostro al centro.
 * Los anillos pueden girar (prop `rotate`); el Inti siempre queda derecho.
 */

const C = {
  red: '#B4231B',
  redDark: '#7F1D1D',
  gold: '#F2B705',
  goldDark: '#B45309',
  black: '#1C1917',
  cream: '#F7E7C6',
  clay: '#C2410C',
  clayDark: '#7C2D12',
  teal: '#0F766E',
}

const pol = (a: number, r: number) => [Math.cos(a) * r, Math.sin(a) * r] as const
const f = (n: number) => n.toFixed(2)

/** Sector anular entre r1 y r2, de a0 a a1 (radianes). */
function sector(r1: number, r2: number, a0: number, a1: number) {
  const [x0, y0] = pol(a0, r2)
  const [x1, y1] = pol(a1, r2)
  const [x2, y2] = pol(a1, r1)
  const [x3, y3] = pol(a0, r1)
  return `M${f(x0)} ${f(y0)}A${r2} ${r2} 0 0 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${r1} ${r1} 0 0 0 ${f(x3)} ${f(y3)}Z`
}

// --- Borde de tocapus -------------------------------------------------------
const TOCAPU_N = 28
const TOCAPU_FILLS = [C.red, C.gold, C.black, C.teal]
const TOCAPU_INK = [C.cream, C.black, C.gold, C.cream]
const TOCAPUS = Array.from({ length: TOCAPU_N }, (_, i) => {
  const gap = 0.012
  const a0 = (i / TOCAPU_N) * Math.PI * 2 + gap
  const a1 = ((i + 1) / TOCAPU_N) * Math.PI * 2 - gap
  const mid = (a0 + a1) / 2
  const [cx, cy] = pol(mid, 88.6)
  return { d: sector(83.2, 94, a0, a1), fill: TOCAPU_FILLS[i % 4], ink: TOCAPU_INK[i % 4], cx, cy, rot: (mid * 180) / Math.PI + 90, kind: i % 4 }
})

/** Motivo interior de cada tocapu (coordenadas locales, celda ~8x9). */
function TocapuMotif({ kind, ink }: { kind: number; ink: string }) {
  switch (kind) {
    case 0: // rombo con punto
      return (
        <>
          <path d="M0 -3.6L2.8 0L0 3.6L-2.8 0Z" fill="none" stroke={ink} strokeWidth="0.9" />
          <circle r="0.9" fill={ink} />
        </>
      )
    case 1: // escalera diagonal
      return <path d="M-2.8 3.2V1.2H-0.9V-0.8H1V-2.8H2.8V3.2Z" fill={ink} />
    case 2: // cuadro ajedrezado
      return (
        <>
          <rect x="-2.8" y="-3" width="2.8" height="3" fill={ink} />
          <rect x="0" y="0" width="2.8" height="3" fill={ink} />
        </>
      )
    default: // chakana mínima
      return <path d={chakanaPath(0.95)} fill={ink} />
  }
}

// --- Greca escalonada -------------------------------------------------------
const GRECA = grecaRing(70.5, 79, 18)

// --- Espirales de Nazca y rombos -------------------------------------------
function spiral(turns: number, rMax: number) {
  const pts = 60
  let d = ''
  for (let i = 0; i <= pts; i++) {
    const t = i / pts
    const a = t * turns * Math.PI * 2
    const r = 0.6 + t * rMax
    d += `${i ? 'L' : 'M'}${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`
  }
  return d
}
const SPIRAL = spiral(2.4, 6.2)
const MOTIFS = Array.from({ length: 16 }, (_, i) => ({ a: (i / 16) * 360, spiral: i % 2 === 0 }))

// --- Inti ---------------------------------------------------------------------
const INTI_RAYS = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2 - Math.PI / 2
  const w = Math.PI / 22
  if (i % 2 === 0) {
    // rayo recto triangular
    const [x0, y0] = pol(a - w, 26)
    const [x1, y1] = pol(a, 41)
    const [x2, y2] = pol(a + w, 26)
    return `M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}Z`
  }
  // rayo ondulado (serpiente)
  const pts: string[] = []
  const n = 14
  for (let k = 0; k <= n; k++) {
    const t = k / n
    const r = 26 + t * 11
    const off = Math.sin(t * Math.PI * 3) * 0.06 * (1 - t * 0.4)
    const width = (1 - t) * w * 0.75 + 0.012
    const [x, y] = pol(a + off + width, r)
    pts.push(`${f(x)} ${f(y)}`)
  }
  for (let k = n; k >= 0; k--) {
    const t = k / n
    const r = 26 + t * 11
    const off = Math.sin(t * Math.PI * 3) * 0.06 * (1 - t * 0.4)
    const width = (1 - t) * w * 0.75 + 0.012
    const [x, y] = pol(a + off - width, r)
    pts.push(`${f(x)} ${f(y)}`)
  }
  return 'M' + pts.join('L') + 'Z'
})

export function AndeanPlate({ className, rotate = 0 }: { className?: string; rotate?: number }) {
  const clay = useSvgId('clay')
  const gold = useSvgId('gold')
  const goldRim = useSvgId('goldRim')
  const glaze = useSvgId('glaze')
  const engobe = useSvgId('engobe')

  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={clay} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0.82" stopColor={C.clay} />
          <stop offset="1" stopColor={C.clayDark} />
        </radialGradient>
        <radialGradient id={engobe} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#FFF6E3" />
          <stop offset="1" stopColor={C.cream} />
        </radialGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1A8" />
          <stop offset="0.35" stopColor="#F9C623" />
          <stop offset="0.7" stopColor="#E09A06" />
          <stop offset="1" stopColor="#9A5B05" />
        </linearGradient>
        <linearGradient id={goldRim} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FCD34D" />
          <stop offset="1" stopColor="#B7791F" />
        </linearGradient>
        <radialGradient id={glaze} cx="0.32" cy="0.25" r="0.55">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* cuerpo de arcilla */}
      <circle r="99.5" fill={C.cream} />
      <circle r="97.6" fill={`url(#${clay})`} />

      <motion.g animate={{ rotate }} transition={{ type: 'spring', stiffness: 40, damping: 14 }}>
        {/* tocapus */}
        {TOCAPUS.map((t, i) => (
          <g key={i}>
            <path d={t.d} fill={t.fill} />
            <g transform={`translate(${f(t.cx)} ${f(t.cy)}) rotate(${f(t.rot)})`}>
              <TocapuMotif kind={t.kind} ink={t.ink} />
            </g>
          </g>
        ))}
        <circle r="94.8" fill="none" stroke={C.cream} strokeWidth="0.9" />
        <circle r="82.4" fill="none" stroke={C.cream} strokeWidth="0.9" />

        {/* greca escalonada inca */}
        <circle r="81.4" fill={`url(#${goldRim})`} />
        <path d={GRECA} fill={C.black} />
        <circle r="70.6" fill={C.red} />
        <circle r="68.4" fill={C.cream} />

        {/* engobe crema con espirales de Nazca y rombos */}
        <circle r="67" fill={`url(#${engobe})`} />
        <circle r="64.5" fill="none" stroke={C.clay} strokeWidth="0.8" strokeDasharray="1.6 2.2" />
        {MOTIFS.map((m, i) => (
          <g key={i} transform={`rotate(${m.a}) translate(0 -55)`}>
            {m.spiral ? (
              <>
                <path d={SPIRAL} fill="none" stroke={C.clayDark} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="0" cy="9.5" r="1.1" fill={C.teal} />
              </>
            ) : (
              <>
                <path d="M0 -7.5L5 0L0 7.5L-5 0Z" fill={C.red} />
                <path d="M0 -4L2.6 0L0 4L-2.6 0Z" fill={C.gold} />
                <circle r="0.9" fill={C.black} />
              </>
            )}
          </g>
        ))}
        <circle r="45.5" fill="none" stroke={C.clay} strokeWidth="0.8" strokeDasharray="1.6 2.2" />
      </motion.g>

      {/* Inti: aro rojo, rayos y rostro (siempre derecho) */}
      <circle r="43.5" fill={C.red} />
      {Array.from({ length: 24 }, (_, i) => {
        const [x, y] = pol((i / 24) * Math.PI * 2, 42.2)
        return <circle key={i} cx={f(x)} cy={f(y)} r="0.85" fill={C.gold} />
      })}
      <circle r="40.6" fill={C.black} />
      {INTI_RAYS.map((d, i) => (
        <path key={i} d={d} fill={`url(#${gold})`} />
      ))}
      <circle r="26.6" fill={`url(#${gold})`} stroke="#8A4B04" strokeWidth="0.9" />
      <circle r="23.4" fill="none" stroke="#8A4B04" strokeWidth="0.6" strokeDasharray="1.2 1.4" opacity="0.8" />

      {/* rostro del Inti */}
      <g fill="#7A3E03">
        {/* cejas escalonadas */}
        <path d="M-15.5 -9.5H-5.5V-7.6H-13.6V-6.2H-15.5Z" />
        <path d="M15.5 -9.5H5.5V-7.6H13.6V-6.2H15.5Z" />
        {/* ojos */}
        <path d="M-15 -3.2Q-10.2 -7.6 -5.6 -3.2Q-10.2 0.6 -15 -3.2Z" />
        <path d="M15 -3.2Q10.2 -7.6 5.6 -3.2Q10.2 0.6 15 -3.2Z" />
        {/* nariz */}
        <path d="M-1.6 -7.6H1.6L3.4 5.2H-3.4Z" />
        {/* boca */}
        <rect x="-8.4" y="8.4" width="16.8" height="5.2" rx="1.2" />
        {/* mejillas: lágrimas del sol */}
        <path d="M-11.5 2V7.4" stroke="#7A3E03" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M11.5 2V7.4" stroke="#7A3E03" strokeWidth="1.3" strokeLinecap="round" />
      </g>
      <g fill="#FDE68A">
        <circle cx="-10.3" cy="-3.3" r="1.5" />
        <circle cx="10.3" cy="-3.3" r="1.5" />
        <path d="M-6.6 10.2H6.6V11.8H-6.6Z" />
      </g>
      <path d="M-4.2 8.4V13.6M0 8.4V13.6M4.2 8.4V13.6" stroke="#FDE68A" strokeWidth="0.6" opacity="0.7" />

      {/* brillo del esmalte y canto */}
      <circle r="99.5" fill={`url(#${glaze})`} />
      <circle r="98.6" fill="none" stroke="#000" strokeOpacity="0.18" strokeWidth="1.6" />
    </svg>
  )
}

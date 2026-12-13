import type { ReactNode } from 'react'
import { useSvgId, wavyPath } from './svgUtils'

/**
 * Bandeja de madera ondulada vista desde arriba (SVG).
 * La perspectiva 3/4 se consigue rotándola en 3D desde el componente padre.
 */
const W = 1000
const H = 720
const CX = W / 2
const CY = H / 2

const OUTLINE = wavyPath(CX, CY, 480, 340, { lobes: 9, amp: 0.032, amp2: 0.014 })
const INNER = wavyPath(CX, CY, 446, 310, { lobes: 9, amp: 0.032, amp2: 0.014 })

/** Anillos de crecimiento descentrados + vetas largas. */
const RINGS = [0.86, 0.74, 0.62, 0.5, 0.39, 0.29, 0.2, 0.12].map((s, i) =>
  wavyPath(CX - 60 + i * 9, CY + 20 - i * 4, 470 * s, 300 * s, {
    lobes: 5 + (i % 3),
    amp: 0.05 + i * 0.006,
    amp2: 0.03,
    phase: i * 0.8,
    points: 160,
  }),
)

const GRAIN = Array.from({ length: 14 }, (_, i) => {
  const y0 = 40 + i * 48
  let d = ''
  for (let x = -20; x <= W + 20; x += 20) {
    const y = y0 + Math.sin(x / 70 + i * 1.7) * 9 + Math.sin(x / 23 + i) * 2.5
    d += (x === -20 ? 'M' : 'L') + x + ' ' + y.toFixed(1)
  }
  return d
})

export function TrayTop({ className }: { className?: string }) {
  const wood = useSvgId('wood')
  const shine = useSvgId('shine')
  const clip = useSvgId('clip')
  const rim = useSvgId('rim')
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={wood} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F08A3C" />
          <stop offset="0.55" stopColor="#E8602C" />
          <stop offset="1" stopColor="#D9541F" />
        </linearGradient>
        <radialGradient id={shine} cx="0.38" cy="0.32" r="0.7">
          <stop offset="0" stopColor="#FFD3A1" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#FFB070" stopOpacity="0.12" />
          <stop offset="1" stopColor="#7C2D12" stopOpacity="0.25" />
        </radialGradient>
        <linearGradient id={rim} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFC08A" />
          <stop offset="1" stopColor="#C2461A" />
        </linearGradient>
        <clipPath id={clip}>
          <path d={INNER} />
        </clipPath>
      </defs>

      {/* aro exterior (borde levantado) */}
      <path d={OUTLINE} fill={`url(#${rim})`} />
      {/* superficie */}
      <path d={INNER} fill={`url(#${wood})`} />
      <g clipPath={`url(#${clip})`} fill="none" strokeLinecap="round">
        {GRAIN.map((d, i) => (
          <path key={'g' + i} d={d} stroke="#B8431A" strokeOpacity={0.16 + (i % 3) * 0.05} strokeWidth={i % 2 ? 2 : 3.5} />
        ))}
        {RINGS.map((d, i) => (
          <path key={'r' + i} d={d} stroke="#A63A14" strokeOpacity={0.22 + (i % 2) * 0.1} strokeWidth={i % 3 === 0 ? 5 : 3} />
        ))}
        <path d={INNER} fill={`url(#${shine})`} />
        {/* sombra interior del aro */}
        <path d={INNER} stroke="#7C2D12" strokeOpacity="0.35" strokeWidth="14" />
      </g>
      <path d={INNER} fill="none" stroke="#FFD0A0" strokeOpacity="0.6" strokeWidth="3" />
    </svg>
  )
}

/** Silueta plana para dar grosor (capas apiladas en Z) y sombra. */
export function TraySilhouette({ className, fill }: { className?: string; fill: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" focusable="false">
      <path d={OUTLINE} fill={fill} />
    </svg>
  )
}

export const TRAY_RATIO = `${W} / ${H}`

/**
 * Bandeja con grosor: siluetas apiladas en Z negativa bajo la superficie + sombra.
 * El padre aplica la rotación 3D (rotateX) con `transformStyle: preserve-3d`.
 */
export function TrayStack({ depth = 18, children }: { depth?: number; children?: ReactNode }) {
  const layers = 6
  return (
    <>
      <div
        className="absolute inset-[4%] rounded-[50%] bg-black/40 blur-2xl"
        style={{ transform: `translateZ(${-depth - 30}px)` }}
      />
      {Array.from({ length: layers }, (_, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{ transform: `translateZ(${-((layers - i) * depth) / layers}px)` }}
        >
          <TraySilhouette fill={i === 0 ? '#6B2410' : '#9A3412'} className="h-full w-full" />
        </div>
      ))}
      <div className="absolute inset-0">
        <TrayTop className="h-full w-full" />
      </div>
      {children && (
        <div className="absolute inset-0" style={{ transform: 'translateZ(2px)' }}>
          {children}
        </div>
      )}
    </>
  )
}

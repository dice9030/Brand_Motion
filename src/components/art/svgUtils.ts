import { useId } from 'react'

/** useId apto para usar dentro de url(#id) en SVG. */
export function useSvgId(prefix: string) {
  return prefix + useId().replace(/[^a-zA-Z0-9_-]/g, '')
}

/**
 * Contorno orgánico tipo ola: elipse cuyo radio se modula con senos.
 * Devuelve un path cerrado con muchos puntos (visualmente suave).
 */
export function wavyPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  opts: { lobes?: number; amp?: number; amp2?: number; phase?: number; points?: number } = {},
) {
  const { lobes = 9, amp = 0.03, amp2 = 0.015, phase = 0, points = 220 } = opts
  let d = ''
  for (let i = 0; i <= points; i++) {
    const t = (i / points) * Math.PI * 2
    const k = 1 + amp * Math.sin(lobes * t + phase) + amp2 * Math.sin(4 * t + 1.3 + phase)
    const x = cx + Math.cos(t) * rx * k
    const y = cy + Math.sin(t) * ry * k
    d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1)
  }
  return d + 'Z'
}

/** Polígono escalonado polar (greca andina) entre dos radios. */
export function grecaRing(r1: number, r2: number, steps: number) {
  const pattern = [r1, r1, (r1 + r2) / 2, (r1 + r2) / 2, r2, r2, (r1 + r2) / 2, (r1 + r2) / 2]
  const total = steps * pattern.length
  let d = ''
  for (let i = 0; i <= total; i++) {
    const r = pattern[i % pattern.length]
    const a0 = ((i - 0.5) / total) * Math.PI * 2
    const a1 = ((i + 0.5) / total) * Math.PI * 2
    d += `${i === 0 ? 'M' : 'L'}${(Math.cos(a0) * r).toFixed(2)} ${(Math.sin(a0) * r).toFixed(2)}`
    d += `L${(Math.cos(a1) * r).toFixed(2)} ${(Math.sin(a1) * r).toFixed(2)}`
  }
  return d + 'Z'
}

/** Cruz andina escalonada (chakana) centrada en el origen, unidad = s. */
export function chakanaPath(s: number) {
  const pts = [
    [-1, -3], [1, -3], [1, -2], [2, -2], [2, -1], [3, -1], [3, 1], [2, 1], [2, 2], [1, 2],
    [1, 3], [-1, 3], [-1, 2], [-2, 2], [-2, 1], [-3, 1], [-3, -1], [-2, -1], [-2, -2], [-1, -2],
  ]
  return 'M' + pts.map(([x, y]) => `${x * s} ${y * s}`).join('L') + 'Z'
}

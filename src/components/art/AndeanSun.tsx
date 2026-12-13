import { chakanaPath, useSvgId } from './svgUtils'

const p = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`

const LONG = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2
  const w = Math.PI / 28
  return `M${p(a - w * 0.62, 60)}L${p(a, 99)}L${p(a + w * 0.62, 60)}Z`
})
const SHORT = Array.from({ length: 28 }, (_, i) => {
  const a = ((i + 0.5) / 28) * Math.PI * 2
  const w = Math.PI / 28
  return `M${p(a - w * 0.5, 60)}L${p(a, 80)}L${p(a + w * 0.5, 60)}Z`
})

/** Sol andino de rayos azules (fondo de "Para la mesa"). */
export function AndeanSun({ className }: { className?: string }) {
  const core = useSvgId('suncore')
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={core} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#F9C623" />
          <stop offset="1" stopColor="#C2780A" />
        </radialGradient>
      </defs>
      {LONG.map((d, i) => (
        <path key={'l' + i} d={d} fill="#D97706" />
      ))}
      {SHORT.map((d, i) => (
        <path key={'s' + i} d={d} fill="#F2B705" />
      ))}
      <circle r="62" fill={`url(#${core})`} />
      <circle r="52" fill="none" stroke="#FDE68A" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d={chakanaPath(9)} fill="none" stroke="#FDE68A" strokeWidth="2" opacity="0.7" />
    </svg>
  )
}

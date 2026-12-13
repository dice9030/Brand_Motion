import { useSvgId } from './svgUtils'

/** Ingredientes flotantes del hero, dibujados en SVG (viewBox 100x100). */
export type FloaterKind =
  | 'lime'
  | 'limeSlice'
  | 'onion'
  | 'chiliRed'
  | 'chiliYellow'
  | 'chiliPanca'
  | 'tomato'
  | 'fries'
  | 'pecan'
  | 'olive'
  | 'avocado'
  | 'leaf'
  | 'corn'
  | 'purpleCorn'
  | 'pineapple'
  | 'cinnamon'

function Lime() {
  const g = useSvgId('lime')
  return (
    <>
      <defs>
        <radialGradient id={g} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#D9F99D" />
          <stop offset="0.45" stopColor="#84CC16" />
          <stop offset="1" stopColor="#3F6212" />
        </radialGradient>
      </defs>
      <path d="M50 12C74 12 90 30 90 50S74 88 50 88 10 70 10 50 26 12 50 12Z" fill={`url(#${g})`} transform="rotate(-20 50 50)" />
      <circle cx="50" cy="12" r="3.5" fill="#4D7C0F" transform="rotate(-20 50 50)" />
      <ellipse cx="36" cy="32" rx="10" ry="5" fill="#fff" opacity="0.45" transform="rotate(-35 36 32)" />
      {[...Array(9)].map((_, i) => (
        <circle key={i} cx={30 + ((i * 17) % 45)} cy={40 + ((i * 23) % 40)} r="0.9" fill="#365314" opacity="0.5" />
      ))}
    </>
  )
}

function LimeSlice() {
  return (
    <>
      <circle cx="50" cy="50" r="44" fill="#4D7C0F" />
      <circle cx="50" cy="50" r="40" fill="#ECFCCB" />
      <circle cx="50" cy="50" r="36" fill="#BEF264" />
      {[...Array(9)].map((_, i) => (
        <path
          key={i}
          d="M50 50L47 18Q50 15 53 18Z"
          transform={`rotate(${i * 40} 50 50)`}
          fill="#F7FEE7"
          opacity="0.9"
        />
      ))}
      {[...Array(9)].map((_, i) => (
        <ellipse key={'s' + i} cx="50" cy="28" rx="5" ry="11" fill="#D9F99D" transform={`rotate(${i * 40 + 20} 50 50)`} opacity="0.9" />
      ))}
      <circle cx="50" cy="50" r="5" fill="#F7FEE7" />
    </>
  )
}

function Onion() {
  return (
    <>
      <circle cx="50" cy="50" r="40" fill="none" stroke="#86198F" strokeWidth="9" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#F0ABFC" strokeWidth="2" strokeOpacity="0.8" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="#A21CAF" strokeWidth="6" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="#FAE8FF" strokeWidth="1.5" strokeOpacity="0.8" />
    </>
  )
}

function Chili({ body, dark }: { body: string; dark: string }) {
  const g = useSvgId('chili')
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={body} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <path d="M30 22C38 18 46 24 50 34C58 54 70 72 88 86C70 88 48 78 36 62C26 48 22 30 30 22Z" fill={`url(#${g})`} />
      <path d="M34 28C40 30 44 38 47 46" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M26 22C28 14 34 10 40 12C36 14 33 18 33 24Z" fill="#15803D" />
      <path d="M33 14C32 9 28 6 22 6" stroke="#166534" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </>
  )
}

function Tomato() {
  const g = useSvgId('tom')
  return (
    <>
      <defs>
        <radialGradient id={g} cx="0.35" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FCA5A5" />
          <stop offset="0.4" stopColor="#EF4444" />
          <stop offset="1" stopColor="#991B1B" />
        </radialGradient>
      </defs>
      <path d="M50 18C76 18 90 34 90 54S74 88 50 88 10 74 10 54 24 18 50 18Z" fill={`url(#${g})`} />
      <path d="M50 26L44 14 50 20 56 12 54 22 66 18 56 28 64 32 50 30 38 34 44 27 32 22 46 22Z" fill="#16A34A" />
      <ellipse cx="34" cy="40" rx="8" ry="4" fill="#fff" opacity="0.4" transform="rotate(-40 34 40)" />
    </>
  )
}

function Fries() {
  const g = useSvgId('fry')
  const sticks: [number, number, number, number][] = [
    // x, y, largo, rotación
    [30, 14, 70, -14],
    [44, 8, 78, 6],
    [56, 16, 66, 22],
    [38, 22, 62, -2],
    [50, 26, 58, 12],
  ]
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FEF08A" />
          <stop offset="0.45" stopColor="#FACC15" />
          <stop offset="1" stopColor="#CA8A04" />
        </linearGradient>
      </defs>
      {sticks.map(([x, y, l, r], i) => (
        <g key={i} transform={`rotate(${r} ${x + 6} ${y + l / 2})`}>
          <rect x={x} y={y} width="12" height={l} rx="3.5" fill={`url(#${g})`} stroke="#A16207" strokeWidth="1" />
          <rect x={x} y={y} width="12" height="7" rx="3.5" fill="#D97706" opacity="0.55" />
        </g>
      ))}
    </>
  )
}

function Pecan() {
  return (
    <>
      <ellipse cx="50" cy="50" rx="24" ry="40" fill="#92400E" transform="rotate(25 50 50)" />
      <path d="M50 14V86" stroke="#451A03" strokeWidth="3" transform="rotate(25 50 50)" />
      {[24, 36, 48, 60, 72].map((y) => (
        <path key={y} d={`M30 ${y}Q40 ${y + 5} 50 ${y}Q60 ${y + 5} 70 ${y}`} stroke="#B45309" strokeWidth="3" fill="none" transform="rotate(25 50 50)" />
      ))}
    </>
  )
}

function Olive() {
  return (
    <>
      <ellipse cx="50" cy="50" rx="28" ry="38" fill="#3B0764" transform="rotate(-20 50 50)" />
      <ellipse cx="50" cy="50" rx="22" ry="32" fill="#581C87" transform="rotate(-20 50 50)" />
      <ellipse cx="40" cy="34" rx="7" ry="11" fill="#E9D5FF" opacity="0.45" transform="rotate(-30 40 34)" />
    </>
  )
}

function Avocado() {
  return (
    <>
      <path d="M50 8C64 8 70 26 76 40C86 62 82 92 50 92S14 62 24 40C30 26 36 8 50 8Z" fill="#365314" />
      <path d="M50 14C61 14 66 28 71 41C79 60 76 86 50 86S21 60 29 41C34 28 39 14 50 14Z" fill="#BEF264" />
      <path d="M50 18C60 18 64 30 68 42C75 60 72 82 50 82S25 60 32 42C36 30 40 18 50 18Z" fill="#ECFCCB" opacity="0.6" />
      <circle cx="50" cy="60" r="16" fill="#92400E" />
      <ellipse cx="45" cy="54" rx="5" ry="3" fill="#FDBA74" opacity="0.6" transform="rotate(-30 45 54)" />
    </>
  )
}

function Leaf() {
  return (
    <>
      <path d="M12 86C14 46 40 14 88 12C86 56 58 86 12 86Z" fill="#22C55E" />
      <path d="M12 86C30 70 52 46 88 12" stroke="#14532D" strokeWidth="2.5" fill="none" />
      {[30, 46, 62].map((t) => (
        <path key={t} d={`M${t} ${100 - t * 0.9}l${10 - t * 0.05} ${8 + t * 0.05}`} stroke="#14532D" strokeWidth="1.6" fill="none" opacity="0.7" />
      ))}
      <path d="M22 70C30 50 44 34 66 24" stroke="#BBF7D0" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
    </>
  )
}

function Corn({ kernel, kernelDark }: { kernel: string; kernelDark: string }) {
  return (
    <g transform="rotate(-30 50 50)">
      <path d="M50 10C64 10 68 30 68 50S62 92 50 92 32 70 32 50 36 10 50 10Z" fill={kernelDark} />
      {Array.from({ length: 8 }, (_, r) =>
        Array.from({ length: 4 }, (_, c) => (
          <ellipse key={`${r}-${c}`} cx={39 + c * 7.4} cy={20 + r * 8.6} rx="3.4" ry="3.9" fill={kernel} />
        )),
      )}
      <path d="M50 92C40 80 26 66 22 44C34 56 42 66 50 92Z" fill="#65A30D" />
      <path d="M50 92C60 80 76 64 80 42C68 56 58 66 50 92Z" fill="#84CC16" />
    </g>
  )
}

function Pineapple() {
  return (
    <>
      <circle cx="50" cy="50" r="42" fill="#A16207" />
      <circle cx="50" cy="50" r="37" fill="#FDE047" />
      {[...Array(16)].map((_, i) => (
        <path key={i} d="M50 50L50 16" stroke="#FACC15" strokeWidth="2" transform={`rotate(${i * 22.5} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="11" fill="#FEF9C3" />
      <circle cx="50" cy="50" r="37" fill="none" stroke="#FEF08A" strokeWidth="2" />
    </>
  )
}

function Cinnamon() {
  return (
    <>
      {[0, 14].map((o, i) => (
        <g key={i} transform={`rotate(${-35 + i * 10} 50 50) translate(${o - 7} 0)`}>
          <rect x="40" y="8" width="18" height="84" rx="6" fill={i ? '#92400E' : '#78350F'} />
          <rect x="42" y="8" width="5" height="84" rx="2.5" fill="#B45309" />
          <ellipse cx="49" cy="10" rx="9" ry="4" fill="#451A03" />
          <path d="M44 10a5 3 0 1 1 9 0" stroke="#D97706" strokeWidth="1.5" fill="none" />
        </g>
      ))}
    </>
  )
}

export function Ingredient({ kind, className }: { kind: FloaterKind; className?: string }) {
  let art
  switch (kind) {
    case 'lime':
      art = <Lime />
      break
    case 'limeSlice':
      art = <LimeSlice />
      break
    case 'onion':
      art = <Onion />
      break
    case 'chiliRed':
      art = <Chili body="#F87171" dark="#B91C1C" />
      break
    case 'chiliYellow':
      art = <Chili body="#FDE047" dark="#EA8A0B" />
      break
    case 'chiliPanca':
      art = <Chili body="#B91C1C" dark="#450A0A" />
      break
    case 'tomato':
      art = <Tomato />
      break
    case 'fries':
      art = <Fries />
      break
    case 'pecan':
      art = <Pecan />
      break
    case 'olive':
      art = <Olive />
      break
    case 'avocado':
      art = <Avocado />
      break
    case 'leaf':
      art = <Leaf />
      break
    case 'corn':
      art = <Corn kernel="#FDE68A" kernelDark="#CA8A04" />
      break
    case 'purpleCorn':
      art = <Corn kernel="#7E22CE" kernelDark="#3B0764" />
      break
    case 'pineapple':
      art = <Pineapple />
      break
    case 'cinnamon':
      art = <Cinnamon />
      break
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      {art}
    </svg>
  )
}

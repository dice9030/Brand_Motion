import { useState } from 'react'
import { flavors } from '../data/flavors'

interface Props {
  /** id de la imagen en /public/img (sin extensión). */
  id: string
  alt: string
  /** Texto del fallback (por defecto, el alt). */
  label?: string
  className?: string
  /** El hero carga en prioridad; el resto en lazy. */
  priority?: boolean
  shape?: 'circle' | 'rect'
  sizes?: string
  /** Color base del fallback (si no, se toma del sabor o de una paleta cálida). */
  tone?: string
}

const WARM = ['#E8602C', '#C2410C', '#B45309', '#A51F18']

function hash(s: string) {
  let h = 0
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0
  return Math.abs(h)
}

/**
 * Imagen de plato con fallback elegante: si el archivo no existe o falla,
 * muestra un degradado con el nombre del plato en lugar de una imagen rota.
 */
export function DishImage({ id, alt, label, className = '', priority, shape = 'rect', sizes, tone }: Props) {
  // 0 = WebP, 1 = JPG de respaldo, 2 = fallback ilustrado
  const [stage, setStage] = useState(0)
  const failed = stage >= 2
  const fail = () => setStage((s) => s + 1)


  const round = shape === 'circle' ? 'rounded-full' : ''

  if (failed) {
    const base = tone ?? flavors.find((f) => f.image === id)?.color ?? WARM[hash(id) % WARM.length]
    return (
      <div
        {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
        className={`relative grid place-items-center overflow-hidden [container-type:inline-size] ${round} ${className}`}
        style={{
          background: `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${base} 45%, #fff) 0%, ${base} 45%, color-mix(in srgb, ${base} 60%, #000) 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 25%, rgba(255,255,255,.7), transparent 40%), repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,.15) 0 2px, transparent 2px 14px)',
          }}
        />
        <span className="relative px-[12%] text-center font-display text-[clamp(0.7rem,11cqi,3.5rem)] leading-none tracking-wide text-white uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,.35)]">
          {label ?? alt}
        </span>
      </div>
    )
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}img/${id}.${stage === 0 ? 'webp' : 'jpg'}`}
      alt={alt}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      onError={fail}
      className={`object-cover ${round} ${className}`}
    />
  )
}

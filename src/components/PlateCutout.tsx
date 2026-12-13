import { useState } from 'react'
import { DishImage } from './DishImage'

/**
 * Plato real sin fondo (foto recortada, transparente) apoyado sobre la bandeja.
 * Carga WebP con alfa → PNG de respaldo → si falla, la foto circular normal.
 */
export function PlateCutout({
  cutout,
  image,
  name,
  alt = '',
  priority,
  tone,
}: {
  cutout: string
  image: string
  name: string
  alt?: string
  priority?: boolean
  tone?: string
}) {
  const [stage, setStage] = useState(0)

  return (
    <div className="relative flex aspect-[1/0.78] w-full items-end justify-center">
      {/* sombra de contacto sobre la bandeja */}
      <div className="absolute inset-x-[10%] bottom-[2%] h-[16%] rounded-[50%] bg-[#4a1806]/55 blur-md" />
      {stage < 2 ? (
        <img
          src={`${import.meta.env.BASE_URL}img/${cutout}.${stage === 0 ? 'webp' : 'png'}`}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          draggable={false}
          onError={() => setStage((s) => s + 1)}
          className="relative max-h-full w-full object-contain object-bottom drop-shadow-[0_18px_18px_rgba(0,0,0,.35)] select-none"
        />
      ) : (
        <DishImage id={image} alt={alt} label={name} shape="circle" priority={priority} tone={tone} className="relative aspect-square h-full" />
      )}
    </div>
  )
}

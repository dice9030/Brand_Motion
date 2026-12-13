import { DishImage } from './DishImage'

/**
 * Bowl de cerámica visto en 3/4: la foto cenital se recorta en círculo y se
 * aplasta en Y (perspectiva), con borde blanco, cuerpo esmaltado y sombra.
 */
export function Bowl({
  image,
  name,
  alt = '',
  priority,
  tone,
}: {
  image: string
  name: string
  alt?: string
  priority?: boolean
  tone?: string
}) {
  return (
    <div className="relative aspect-[1/0.78] w-full">
      {/* sombra en la bandeja */}
      <div className="absolute inset-x-[8%] -bottom-[5%] h-[18%] rounded-[50%] bg-[#5a1d08]/55 blur-md" />
      {/* cuerpo del bowl */}
      <div
        className="absolute inset-x-[3%] top-[34%] bottom-0 overflow-hidden"
        style={{
          borderRadius: '0 0 50% 50% / 0 0 92% 92%',
          background: 'linear-gradient(90deg, #cbd5e1 0%, #ffffff 30%, #f8fafc 55%, #94a3b8 100%)',
        }}
      >
        {/* franja andina azul */}
        <div
          className="absolute inset-x-0 top-[42%] h-[11%]"
          style={{
            background:
              'repeating-linear-gradient(90deg, #1E40AF 0 6%, transparent 6% 8%, #1E40AF 8% 10%, transparent 10% 12.5%)',
            opacity: 0.9,
          }}
        />
        <div className="absolute inset-x-0 top-[36%] h-[2.5%] bg-[#1E40AF]" />
        <div className="absolute inset-x-0 top-[57%] h-[2.5%] bg-[#1E40AF]" />
      </div>
      {/* boca del bowl: círculo aplastado */}
      <div className="absolute inset-x-0 top-0 aspect-square origin-top scale-y-[0.6]">
        <div className="h-full w-full rounded-full bg-gradient-to-b from-white to-slate-200 p-[5.5%] shadow-[0_6px_0_#cbd5e1]">
          <div className="relative h-full w-full overflow-hidden rounded-full">
            <DishImage id={image} alt={alt} label={name} shape="circle" priority={priority} tone={tone} className="h-full w-full" />
            <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_14px_22px_rgba(0,0,0,.45)]" />
          </div>
        </div>
      </div>
    </div>
  )
}

/** Plato cenital redondo con aro blanco tipo cerámica. */
export function TopPlate({
  image,
  name,
  alt,
  className = '',
  priority,
}: {
  image: string
  name: string
  alt?: string
  className?: string
  priority?: boolean
}) {
  return (
    <div
      className={`rounded-full bg-gradient-to-br from-white via-slate-50 to-slate-300 p-[6%] shadow-[0_20px_40px_-10px_rgba(0,0,0,.55)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-full ring-2 ring-[#1E40AF]/70">
        <DishImage id={image} alt={alt ?? ''} label={name} shape="circle" priority={priority} className="h-full w-full" />
        <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_6px_16px_rgba(0,0,0,.4)]" />
      </div>
    </div>
  )
}

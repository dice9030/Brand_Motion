import { useEffect, type RefObject } from 'react'
import { useMotionValue, useSpring } from 'motion/react'

/**
 * Posición normalizada del puntero (-0.5 … 0.5) sobre un elemento, suavizada con spring.
 * Solo escucha punteros finos (mouse); en táctil y con reduced motion se queda en 0.
 */
export function useMouseParallax(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 })
  const y = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 })

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled || !window.matchMedia('(pointer: fine)').matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        rawX.set((e.clientX - r.left) / r.width - 0.5)
        rawY.set((e.clientY - r.top) / r.height - 0.5)
      })
    }
    const onLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [ref, enabled, rawX, rawY])

  return { x, y }
}

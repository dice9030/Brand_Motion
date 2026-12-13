import { useEffect, useState } from 'react'
import { animate } from 'motion/react'

/** Cuenta de 0 al objetivo cuando `start` es true. Con reduced motion devuelve el valor final. */
export function useCountUp(target: number, start: boolean, reduced: boolean, duration = 1.8) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start || reduced) return
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setValue,
    })
    return () => controls.stop()
  }, [start, target, reduced, duration])
  return reduced ? target : value
}

import { useCallback, useEffect, useState } from 'react'

/**
 * Índice que avanza solo cada `delay` ms. Se pausa con `paused` y
 * reinicia el temporizador cada vez que cambia el índice (manual o automático).
 */
export function useAutoRotate(count: number, delay: number, paused: boolean) {
  const [index, setIndex] = useState(0)

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count])
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])

  useEffect(() => {
    if (paused || count < 2) return
    const id = window.setTimeout(next, delay)
    return () => window.clearTimeout(id)
  }, [index, paused, delay, next, count])

  return { index, go, next, prev }
}

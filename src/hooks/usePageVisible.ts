import { useSyncExternalStore } from 'react'

/** false cuando la pestaña está oculta: evita que el carrusel avance en segundo plano. */
export function usePageVisible() {
  return useSyncExternalStore(
    (cb) => {
      document.addEventListener('visibilitychange', cb)
      return () => document.removeEventListener('visibilitychange', cb)
    },
    () => document.visibilityState === 'visible',
    () => true,
  )
}

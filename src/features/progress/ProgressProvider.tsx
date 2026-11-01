import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { ProgressContext } from './progressContext'
import { createInitialProgress, progressReducer } from './state'
import type { ProgressStore } from './store'

export function ProgressProvider({ store, children }: { store: ProgressStore; children: ReactNode }) {
  const [progress, dispatch] = useReducer(progressReducer, store, (s) => s.load() ?? createInitialProgress())

  useEffect(() => {
    store.save(progress)
  }, [store, progress])

  // Si la app está abierta en dos pestañas, ninguna pisa el avance de la otra.
  useEffect(
    () =>
      store.subscribe?.((state) => dispatch({ type: 'progressReplaced', state: state ?? createInitialProgress() })),
    [store],
  )

  const value = useMemo(() => ({ progress, dispatch }), [progress])
  return <ProgressContext value={value}>{children}</ProgressContext>
}

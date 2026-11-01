import { createContext, useContext, type Dispatch } from 'react'
import type { ProgressAction, ProgressState } from './state'

export interface ProgressContextValue {
  progress: ProgressState
  dispatch: Dispatch<ProgressAction>
}

export const ProgressContext = createContext<ProgressContextValue | null>(null)

export function useProgress(): ProgressContextValue {
  const value = useContext(ProgressContext)
  if (!value) throw new Error('useProgress debe usarse dentro de <ProgressProvider>.')
  return value
}

/** Fecha y hora para registrar el avance. */
export const timestamp = () => new Date().toISOString()

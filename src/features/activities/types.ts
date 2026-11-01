import type { ActivityConfig } from '../../content/types'
import type { CalloutTone } from '../../ui/Callout'

/** Observación sobre lo que hizo el estudiante. Admite **negritas** y ==marcatextos==. */
export interface Note {
  tone: CalloutTone
  text: string
}

/** Lo que una actividad le informa a la lección mientras el estudiante la usa. */
export interface ActivityOutcome {
  /** Ya hizo lo suficiente para ver la explicación. */
  ready: boolean
  /** Qué falta para poder ver el resultado. */
  hint: string
  /** Resumen de su resultado en una frase. */
  headline: string
  notes: Note[]
}

export interface ActivityProps<C extends ActivityConfig> {
  config: C
  /** El estudiante ya pidió ver qué pasó: la actividad muestra sus correcciones. */
  revealed: boolean
  onOutcome: (outcome: ActivityOutcome) => void
}

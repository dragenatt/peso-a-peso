import { ingresosYGastos } from './nivel-1/unidad-1/ingresos-y-gastos'
import { necesidadesYDeseos } from './nivel-1/unidad-1/necesidades-y-deseos'
import { queEsElAhorro } from './nivel-1/unidad-1/que-es-el-ahorro'
import { queEsElDinero } from './nivel-1/unidad-1/que-es-el-dinero'
import { tuPrimerPresupuesto } from './nivel-1/unidad-1/tu-primer-presupuesto'
import { inflacion } from './nivel-1/unidad-2/inflacion'
import { introduccionALosIntereses } from './nivel-1/unidad-2/introduccion-a-los-intereses'
import { queSonLosBancos } from './nivel-1/unidad-2/que-son-los-bancos'
import type { Lesson, Level, PlannedLesson, Unit, UpcomingLevel } from './types'

const planned = (id: string, title: string): PlannedLesson => ({ kind: 'planned', id, title })

export const nivel1: Level = {
  id: 'nivel-1',
  number: 1,
  title: 'Fundamentos financieros',
  audience: 'Secundaria',
  units: [
    {
      id: 'el-dinero-y-tu',
      number: 1,
      title: 'El dinero y tú',
      summary: 'Qué es el dinero, cómo entra y sale de tu bolsillo, y cómo hacer que alcance.',
      lessons: [queEsElDinero, necesidadesYDeseos, ingresosYGastos, queEsElAhorro, tuPrimerPresupuesto],
    },
    {
      id: 'el-dinero-en-el-mundo',
      number: 2,
      title: 'El dinero en el mundo',
      summary: 'Bancos, intereses e inflación: lo que pasa con tu dinero fuera de tu monedero.',
      lessons: [queSonLosBancos, introduccionALosIntereses, inflacion],
    },
    {
      id: 'decidir-con-cabeza',
      number: 3,
      title: 'Decidir con cabeza',
      summary: 'Comprar con criterio y entender el riesgo antes de pensar en invertir.',
      lessons: [
        planned('consumo-responsable', 'Consumo responsable'),
        planned('riesgo-e-inversiones', 'Introducción al riesgo y las inversiones'),
      ],
    },
  ],
}

/** Niveles que la estructura ya admite y que se construirán después. */
export const upcomingLevels: UpcomingLevel[] = [
  { number: 2, title: 'Finanzas intermedias', audience: 'Preparatoria' },
  { number: 3, title: 'Finanzas avanzadas', audience: 'Universidad' },
]

export interface LessonLocation {
  lesson: Lesson
  unit: Unit
  level: Level
  /** Posición dentro de la unidad, empezando en 1. */
  position: number
}

export function findLesson(lessonId: string, level: Level = nivel1): LessonLocation | null {
  for (const unit of level.units) {
    const index = unit.lessons.findIndex((entry) => entry.id === lessonId)
    const entry = unit.lessons[index]
    if (entry?.kind === 'lesson') return { lesson: entry, unit, level, position: index + 1 }
  }
  return null
}

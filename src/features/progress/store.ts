import {
  cleanName,
  PROGRESS_VERSION,
  type LessonProgress,
  type PracticeProgress,
  type ProgressState,
  type Score,
} from './state'

/**
 * Dónde se guarda el progreso. Hoy es el navegador (localStorage); para cuentas
 * de usuario basta con otra implementación (por ejemplo, una base de datos)
 * sin tocar los componentes.
 */
export interface ProgressStore {
  load(): ProgressState | null
  save(state: ProgressState): void
  clear(): void
  /**
   * Avisa cuando el progreso cambia en otra pestaña (null si se borró).
   * Devuelve la función para dejar de escuchar.
   */
  subscribe?(listener: (state: ProgressState | null) => void): () => void
}

export const STORAGE_KEY = 'peso-a-peso:progreso'

/** Lo mínimo de `window` que se necesita para escuchar cambios de otras pestañas. */
export interface StorageEvents {
  addEventListener(type: 'storage', listener: (event: StorageEvent) => void): void
  removeEventListener(type: 'storage', listener: (event: StorageEvent) => void): void
}

const browserEvents = (): StorageEvents | null => (typeof window === 'undefined' ? null : window)

/** localStorage puede no existir o lanzar error (modo privado, permisos bloqueados). */
export function browserStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export function createStorageStore(
  getStorage: () => Storage | null,
  key = STORAGE_KEY,
  events: StorageEvents | null = browserEvents(),
): ProgressStore {
  return {
    subscribe(listener) {
      if (!events) return () => {}
      const onStorage = (event: StorageEvent) => {
        // key null: alguien vació todo el almacenamiento del sitio.
        if (event.key === key || event.key === null) listener(parseProgress(event.newValue))
      }
      events.addEventListener('storage', onStorage)
      return () => events.removeEventListener('storage', onStorage)
    },
    load() {
      try {
        return parseProgress(getStorage()?.getItem(key) ?? null)
      } catch {
        return null
      }
    },
    save(state) {
      try {
        getStorage()?.setItem(key, JSON.stringify(state))
      } catch {
        // Sin almacenamiento disponible: la app sigue funcionando en memoria.
      }
    },
    clear() {
      try {
        getStorage()?.removeItem(key)
      } catch {
        // Nada que borrar si el almacenamiento no está disponible.
      }
    },
  }
}

type UnknownRecord = Record<string, unknown>

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const isCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0
const isText = (value: unknown): value is string => typeof value === 'string'
const isTextOrNull = (value: unknown): value is string | null => value === null || isText(value)

function parseScore(value: unknown): Score | null | undefined {
  if (value === null) return null
  if (isRecord(value) && isCount(value.correct) && isCount(value.total)) {
    return { correct: value.correct, total: value.total }
  }
  return undefined
}

function parseLesson(value: unknown): LessonProgress | null {
  if (!isRecord(value)) return null
  const { status, stepIndex, prediction, attempts, completedAt, updatedAt } = value
  const bestScore = parseScore(value.bestScore)
  const lastScore = parseScore(value.lastScore)
  if (
    (status !== 'in-progress' && status !== 'completed') ||
    !isCount(stepIndex) ||
    !isTextOrNull(prediction) ||
    !isCount(attempts) ||
    bestScore === undefined ||
    lastScore === undefined ||
    !isTextOrNull(completedAt) ||
    !isText(updatedAt)
  ) {
    return null
  }
  return { status, stepIndex, prediction, attempts, bestScore, lastScore, completedAt, updatedAt }
}

function parsePractice(value: unknown): PracticeProgress | null {
  if (!isRecord(value)) return null
  const { completed, attempts, completedAt, updatedAt } = value
  if (typeof completed !== 'boolean' || !isCount(attempts) || !isTextOrNull(completedAt) || !isText(updatedAt)) {
    return null
  }
  return { completed, attempts, completedAt, updatedAt }
}

function pickValid<T>(value: unknown, parse: (entry: unknown) => T | null): Record<string, T> {
  const result: Record<string, T> = {}
  if (!isRecord(value)) return result
  for (const [key, entry] of Object.entries(value)) {
    const parsed = parse(entry)
    if (parsed) result[key] = parsed
  }
  return result
}

/** Lee el progreso guardado. Si está dañado o es de otra versión, devuelve null en lugar de romper la app. */
export function parseProgress(raw: string | null): ProgressState | null {
  if (!raw) return null
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return null
  }
  if (!isRecord(data) || data.version !== PROGRESS_VERSION) return null
  const profile = isRecord(data.profile) ? data.profile : {}
  return {
    version: PROGRESS_VERSION,
    profile: { name: isText(profile.name) ? cleanName(profile.name) : null },
    lessons: pickValid(data.lessons, parseLesson),
    practice: pickValid(data.practice, parsePractice),
  }
}

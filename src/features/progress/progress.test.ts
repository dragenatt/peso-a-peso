import { describe, expect, it } from 'vitest'
import type { Lesson, Level } from '../../content/types'
import { getContinueTarget, nextLessonAfter, unitProgress } from './selectors'
import { createInitialProgress, progressReducer, type ProgressAction, type ProgressState } from './state'
import { createStorageStore, parseProgress, STORAGE_KEY } from './store'

const lesson = (id: string): Lesson => ({
  kind: 'lesson',
  id,
  title: id,
  minutes: 5,
  icon: 'coins',
  goal: '',
  steps: [],
  summary: [],
})

const level: Level = {
  id: 'nivel-1',
  number: 1,
  title: 'Fundamentos',
  audience: 'Secundaria',
  units: [
    {
      id: 'u1',
      number: 1,
      title: 'Unidad 1',
      summary: '',
      lessons: [lesson('a'), lesson('b'), lesson('c'), { kind: 'planned', id: 'd', title: 'D' }],
    },
  ],
}

const run = (...actions: ProgressAction[]) =>
  actions.reduce<ProgressState>(progressReducer, createInitialProgress())

describe('progressReducer', () => {
  it('registra el paso alcanzado y la predicción para poder retomar', () => {
    const state = run(
      { type: 'lessonStepReached', lessonId: 'a', stepIndex: 2, at: 't1' },
      { type: 'lessonPredicted', lessonId: 'a', optionId: 'x', at: 't2' },
    )
    expect(state.lessons.a).toMatchObject({ status: 'in-progress', stepIndex: 2, prediction: 'x', updatedAt: 't2' })
  })

  it('al completar guarda el puntaje, cuenta el intento y reinicia el paso', () => {
    const state = run(
      { type: 'lessonStepReached', lessonId: 'a', stepIndex: 5, at: 't1' },
      { type: 'lessonCompleted', lessonId: 'a', score: { correct: 2, total: 4 }, at: 't2' },
    )
    expect(state.lessons.a).toMatchObject({
      status: 'completed',
      stepIndex: 0,
      prediction: null,
      attempts: 1,
      bestScore: { correct: 2, total: 4 },
      lastScore: { correct: 2, total: 4 },
      completedAt: 't2',
    })
  })

  it('repetir una lección completada no la vuelve a marcar como pendiente', () => {
    const state = run(
      { type: 'lessonCompleted', lessonId: 'a', score: { correct: 3, total: 4 }, at: 't1' },
      { type: 'lessonStepReached', lessonId: 'a', stepIndex: 1, at: 't2' },
      { type: 'lessonCompleted', lessonId: 'a', score: { correct: 2, total: 4 }, at: 't3' },
    )
    expect(state.lessons.a).toMatchObject({
      status: 'completed',
      attempts: 2,
      bestScore: { correct: 3, total: 4 },
      lastScore: { correct: 2, total: 4 },
      completedAt: 't1',
    })
  })

  it('un reto queda logrado desde el primer intento exitoso', () => {
    const state = run(
      { type: 'practiceAttempted', challengeId: 'r1', success: false, at: 't1' },
      { type: 'practiceAttempted', challengeId: 'r1', success: true, at: 't2' },
      { type: 'practiceAttempted', challengeId: 'r1', success: false, at: 't3' },
    )
    expect(state.practice.r1).toEqual({ completed: true, attempts: 3, completedAt: 't2', updatedAt: 't3' })
  })

  it('el nombre es opcional y se limpia', () => {
    expect(run({ type: 'profileUpdated', name: '  Ana  ' }).profile.name).toBe('Ana')
    expect(run({ type: 'profileUpdated', name: '   ' }).profile.name).toBeNull()
    expect(run({ type: 'profileUpdated', name: 'x'.repeat(50) }).profile.name).toHaveLength(30)
  })

  it('adopta el progreso guardado desde otra pestaña', () => {
    const otherTab = run({ type: 'lessonCompleted', lessonId: 'a', score: { correct: 1, total: 1 }, at: 't1' })
    const state = progressReducer(createInitialProgress(), { type: 'progressReplaced', state: otherTab })
    expect(state).toEqual(otherTab)
  })

  it('borrar el progreso deja todo como nuevo', () => {
    const state = run(
      { type: 'profileUpdated', name: 'Ana' },
      { type: 'lessonCompleted', lessonId: 'a', score: { correct: 1, total: 1 }, at: 't1' },
      { type: 'progressReset' },
    )
    expect(state).toEqual(createInitialProgress())
  })
})

describe('selectores', () => {
  it('sin avance, recomienda empezar por la primera lección', () => {
    expect(getContinueTarget(level, createInitialProgress())).toMatchObject({ mode: 'start', stepIndex: 0, lesson: { id: 'a' } })
  })

  it('prioriza la lección en curso más reciente', () => {
    const state = run(
      { type: 'lessonStepReached', lessonId: 'c', stepIndex: 1, at: '2026-11-01T10:00:00Z' },
      { type: 'lessonStepReached', lessonId: 'b', stepIndex: 3, at: '2026-11-01T11:00:00Z' },
    )
    expect(getContinueTarget(level, state)).toMatchObject({ mode: 'continue', stepIndex: 3, lesson: { id: 'b' } })
  })

  it('después de completar, sigue con la siguiente pendiente', () => {
    const state = run({ type: 'lessonCompleted', lessonId: 'a', score: { correct: 1, total: 1 }, at: 't1' })
    expect(getContinueTarget(level, state)).toMatchObject({ mode: 'start', lesson: { id: 'b' } })
  })

  it('con todo completado no hay lección pendiente', () => {
    const done = (id: string): ProgressAction => ({ type: 'lessonCompleted', lessonId: id, score: { correct: 1, total: 1 }, at: 't' })
    expect(getContinueTarget(level, run(done('a'), done('b'), done('c')))).toBeNull()
  })

  it('cuenta solo las lecciones disponibles de la unidad', () => {
    const state = run({ type: 'lessonCompleted', lessonId: 'b', score: { correct: 1, total: 1 }, at: 't1' })
    expect(unitProgress(level.units[0], state)).toEqual({ completed: 1, available: 3, total: 4 })
  })

  it('encuentra la lección siguiente disponible', () => {
    expect(nextLessonAfter(level, 'a')?.id).toBe('b')
    expect(nextLessonAfter(level, 'c')).toBeNull()
  })
})

describe('almacenamiento', () => {
  const memoryStorage = () => {
    const data = new Map<string, string>()
    return {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => void data.set(key, value),
      removeItem: (key: string) => void data.delete(key),
    } as unknown as Storage
  }

  it('guarda y vuelve a cargar el progreso', () => {
    const storage = memoryStorage()
    const store = createStorageStore(() => storage)
    const state = run({ type: 'lessonStepReached', lessonId: 'a', stepIndex: 2, at: 't1' })
    store.save(state)
    expect(store.load()).toEqual(state)
    store.clear()
    expect(store.load()).toBeNull()
  })

  it('ignora datos dañados o de otra versión', () => {
    expect(parseProgress('{no es json')).toBeNull()
    expect(parseProgress(JSON.stringify({ version: 99 }))).toBeNull()
    expect(parseProgress(null)).toBeNull()
  })

  it('descarta entradas inválidas sin perder las buenas', () => {
    const raw = JSON.stringify({
      version: 1,
      profile: { name: 'Ana' },
      lessons: {
        a: { status: 'completed', stepIndex: 0, prediction: null, attempts: 1, bestScore: null, lastScore: null, completedAt: 't', updatedAt: 't' },
        b: { status: 'inventado' },
      },
      practice: {},
    })
    const parsed = parseProgress(raw)
    expect(Object.keys(parsed?.lessons ?? {})).toEqual(['a'])
    expect(parsed?.profile.name).toBe('Ana')
  })

  it('avisa cuando otra pestaña guarda progreso nuevo', () => {
    const listeners: ((event: StorageEvent) => void)[] = []
    const target = {
      addEventListener: (_: string, fn: (event: StorageEvent) => void) => listeners.push(fn),
      removeEventListener: (_: string, fn: (event: StorageEvent) => void) => listeners.splice(listeners.indexOf(fn), 1),
    }
    const store = createStorageStore(() => memoryStorage(), STORAGE_KEY, target)
    const received: (ProgressState | null)[] = []
    const unsubscribe = store.subscribe!((state) => received.push(state))

    const saved = run({ type: 'profileUpdated', name: 'Ana' })
    listeners[0]({ key: 'otra-clave', newValue: JSON.stringify(saved) } as StorageEvent)
    listeners[0]({ key: STORAGE_KEY, newValue: JSON.stringify(saved) } as StorageEvent)
    listeners[0]({ key: STORAGE_KEY, newValue: null } as StorageEvent)
    expect(received).toEqual([saved, null])

    unsubscribe()
    expect(listeners).toHaveLength(0)
  })

  it('si el navegador bloquea el almacenamiento, no rompe la app', () => {
    const broken = {
      getItem: () => {
        throw new Error('bloqueado')
      },
      setItem: () => {
        throw new Error('bloqueado')
      },
      removeItem: () => {
        throw new Error('bloqueado')
      },
    } as unknown as Storage
    const store = createStorageStore(() => broken)
    expect(store.load()).toBeNull()
    expect(() => store.save(createInitialProgress())).not.toThrow()
    expect(STORAGE_KEY).toBe('peso-a-peso:progreso')
  })
})

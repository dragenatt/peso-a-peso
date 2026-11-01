import { semanaDe200 } from '../nivel-1/unidad-1/tu-primer-presupuesto'
import type { Challenge } from '../types'

export const challenges: Challenge[] = [
  {
    id: 'semana-200',
    title: 'Tu semana con $200',
    summary: 'Cubre comida y camión, ahorra para tus audífonos y no dejes pesos sin destino.',
    practices: 'Presupuesto y ahorro',
    situation: {
      title: 'Una semana normal',
      body: [
        'Recibes **$200** de domingo. Comer en la escuela te cuesta al menos **$15** al día y el camión de regreso **$10**.',
        'El viernes hay cine con tus amigos (**$70**) y quieres seguir ahorrando para unos audífonos de **$600**.',
      ],
    },
    scenario: semanaDe200,
    initial: { comida: 0, transporte: 0, gustos: 0, ahorro: 0 },
    criteria: [
      { type: 'needs-covered', label: 'Comida y camión cubiertos toda la semana' },
      { type: 'min', categoryId: 'ahorro', amount: 30, label: 'Al menos $30 de ahorro' },
      { type: 'no-unassigned', label: 'Cada peso tiene destino' },
    ],
    success:
      'Tu plan cubre lo indispensable, ahorra y no deja dinero suelto. Si lo repites cada semana, el ahorro se acumula solo.',
    relatedLessonId: 'tu-primer-presupuesto',
  },
  {
    id: 'salida-del-sabado',
    title: 'La salida del sábado',
    summary: 'Organiza $350 para el cumpleaños de Emi en el boliche, con dinero para imprevistos.',
    practices: 'Presupuesto para una salida',
    situation: {
      title: 'El cumpleaños de Emi',
      body: [
        'El sábado celebran el cumpleaños de Emi en el boliche y tienes **$350** para todo el día.',
        'Los camiones de ida y vuelta cuestan **$40**, la entrada al boliche **$120** con zapatos y tu parte de la pizza será de al menos **$60**. Quieres llevarle un regalo de unos **$80**. ¿Y si algo sale más caro de lo que pensabas?',
      ],
    },
    scenario: {
      total: 350,
      categories: [
        { id: 'comida', label: 'Tu parte de la pizza', min: 60 },
        { id: 'transporte', label: 'Camiones de ida y vuelta', min: 40 },
        { id: 'gustos', label: 'Entrada al boliche', min: 120 },
        { id: 'imprevistos', label: 'Imprevistos', hint: 'Por si algo sale más caro o tienes que regresar en taxi.' },
        { id: 'regalo', label: 'Regalo para Emi', target: { label: 'el regalo que pensabas', amount: 80 } },
      ],
    },
    initial: { comida: 0, transporte: 0, gustos: 0, imprevistos: 0, regalo: 0 },
    criteria: [
      { type: 'needs-covered', label: 'Pizza, camiones y boliche pagados' },
      { type: 'min', categoryId: 'regalo', amount: 80, label: 'Un regalo de al menos $80' },
      { type: 'min', categoryId: 'imprevistos', amount: 30, label: 'Al menos $30 para imprevistos' },
      { type: 'no-unassigned', label: 'Cada peso tiene destino' },
    ],
    success:
      'Planeaste todo el día y guardaste un margen para imprevistos: si la pizza sale más cara o tienes que regresar en taxi, no te quedas atorado. Ese margen es la versión pequeña de un fondo de emergencia.',
    relatedLessonId: 'tu-primer-presupuesto',
  },
  {
    id: 'audifonos-en-8-semanas',
    title: 'Audífonos en 8 semanas',
    summary: 'Junta $600 en 8 semanas o menos con $250 a la semana, sin descuidar lo necesario.',
    practices: 'Ahorro con meta',
    situation: {
      title: 'Una meta con fecha',
      body: [
        'Ahora ayudas en el negocio de tu familia los sábados y recibes **$250** a la semana.',
        'Quieres tus audífonos de **$600** en 8 semanas como máximo. La comida en la escuela te cuesta al menos **$90** a la semana y el camión **$50**.',
      ],
    },
    scenario: {
      total: 250,
      categories: [
        { id: 'comida', label: 'Comida en la escuela', min: 90, dailyCost: 18, days: 5 },
        { id: 'transporte', label: 'Camión', min: 50, dailyCost: 10, days: 5 },
        { id: 'gustos', label: 'Salidas y gustos' },
        { id: 'ahorro', label: 'Ahorro para los audífonos', isSavings: true },
      ],
      goal: { label: 'los audífonos', amount: 600 },
    },
    initial: { comida: 0, transporte: 0, gustos: 0, ahorro: 0 },
    criteria: [
      { type: 'needs-covered', label: 'Comida y camión cubiertos' },
      { type: 'goal-within', weeks: 8, label: 'Audífonos en 8 semanas o menos' },
      { type: 'no-unassigned', label: 'Cada peso tiene destino' },
    ],
    success:
      'Para llegar en 8 semanas necesitas al menos $75 por semana ($600 ÷ 8). Lo lograste sin tocar lo necesario: tu meta tiene fecha y un plan para cumplirla.',
    relatedLessonId: 'que-es-el-ahorro',
  },
]

export function findChallenge(challengeId: string): Challenge | null {
  return challenges.find((challenge) => challenge.id === challengeId) ?? null
}

import type { BudgetScenario } from '../../../lib/budget'
import type { Lesson } from '../../types'

/** La semana de $200: se usa en esta lección y en el primer reto de práctica. */
export const semanaDe200: BudgetScenario = {
  total: 200,
  categories: [
    { id: 'comida', label: 'Comida en la escuela', min: 75, dailyCost: 15, days: 5 },
    { id: 'transporte', label: 'Camión de regreso', min: 50, dailyCost: 10, days: 5 },
    { id: 'gustos', label: 'Salidas y gustos', target: { label: 'el cine con tus amigos', amount: 70 } },
    { id: 'ahorro', label: 'Ahorro para los audífonos', isSavings: true },
  ],
  goal: { label: 'los audífonos', amount: 600 },
}

export const tuPrimerPresupuesto: Lesson = {
  kind: 'lesson',
  id: 'tu-primer-presupuesto',
  title: 'Tu primer presupuesto',
  minutes: 9,
  icon: 'pie',
  goal: 'Repartir el dinero de tu semana con un plan que cubra lo necesario y te deje ahorrar.',
  steps: [
    {
      kind: 'situation',
      title: 'Tienes $200 para la semana',
      body: [
        'Es lunes y recibes **$200** de domingo. Con eso comes en la escuela y pagas el camión de regreso.',
        'El viernes tus amigos van al cine, y quieres unos audífonos de **$600**.',
      ],
      prediction: {
        question: '¿Te alcanza para todo?',
        options: [
          { id: 'todo', label: 'Sí, alcanza para todo' },
          { id: 'plan', label: 'Alcanza si reparto bien y decido qué va primero' },
          { id: 'nada', label: 'No alcanza para nada' },
        ],
        answerId: 'plan',
        reveal:
          'Con un plan, $200 alcanzan para lo necesario y para ahorrar o salir, pero no para todo al mismo tiempo. Presupuestar es decidir qué va primero.',
      },
    },
    {
      kind: 'idea',
      title: 'Un presupuesto es un plan para tu dinero',
      body: ['Un ==presupuesto== es decidir, antes de gastar, a qué destinarás cada peso.'],
      visual: {
        type: 'bill',
        title: 'Un plan para $200',
        total: 200,
        parts: [
          { category: 'comida', label: 'Comida', amount: 75 },
          { category: 'transporte', label: 'Camión', amount: 50 },
          { category: 'gustos', label: 'Gustos', amount: 35 },
          { category: 'ahorro', label: 'Ahorro', amount: 40 },
        ],
      },
      pointsTitle: 'Se arma en tres pasos',
      points: [
        { title: 'Calcula tus ingresos', text: 'Por ejemplo, $200 a la semana.' },
        { title: 'Cubre tus necesidades', text: 'Aparta primero comida y transporte.' },
        { title: 'Reparte lo demás', text: 'Entre ahorro y gustos.' },
      ],
      ordered: true,
      keyTerm: {
        term: 'Costo de oportunidad',
        definition: 'Lo que dejas de hacer cuando eliges otra cosa: $70 en el cine son $70 que no ahorras.',
      },
    },
    {
      kind: 'example',
      title: 'El presupuesto de Paola',
      intro: 'Paola también recibe $200 a la semana. Este es su plan:',
      rows: [
        { label: 'Domingo', amount: 200, kind: 'income' },
        { label: 'Comida en la escuela', amount: 90, kind: 'expense', note: '$18 × 5 días' },
        { label: 'Camión de regreso', amount: 50, kind: 'expense', note: '$10 × 5 días' },
        { label: 'Ahorro', amount: 40, kind: 'saving' },
        { label: 'Salidas y gustos', amount: 20, kind: 'expense' },
        { label: 'Dinero sin destino', amount: 0, kind: 'total' },
      ],
      takeaway:
        'Cada peso tiene un destino. Si algo cambia, Paola mueve dinero entre categorías: el presupuesto se ajusta, pero no se estira.',
    },
    {
      kind: 'activity',
      title: 'Reparte tus $200',
      instructions:
        'Mueve cada control. La comida y el camión tienen un mínimo, y no puedes repartir más dinero del que tienes.',
      activity: {
        type: 'budget',
        scenario: semanaDe200,
        initial: { comida: 0, transporte: 0, gustos: 0, ahorro: 0 },
        insight:
          'Con **$125** de necesidades te quedan **$75** para repartir entre el cine y tus audífonos. Cada peso que mueves tiene un ==costo de oportunidad==: el cine completo deja tu ahorro en $5 a la semana; sin cine, llegas a tus audífonos en 8 semanas.',
      },
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'order',
          id: 'pasos',
          prompt: 'Ordena los pasos para armar tu presupuesto.',
          items: [
            { id: 'ingresos', label: 'Calcula cuánto vas a recibir' },
            { id: 'necesidades', label: 'Aparta lo que necesitas' },
            { id: 'resto', label: 'Reparte lo demás entre ahorro y gustos' },
          ],
          explanation: 'No puedes repartir lo que no sabes que tienes. Después van las necesidades y, al final, lo demás.',
        },
        {
          kind: 'number',
          id: 'para-gustos',
          prompt:
            'Recibes **$250** a la semana. Gastas **$100** en comida y **$60** en transporte, y quieres ahorrar **$50**. ¿Cuánto te queda para gustos?',
          answer: 40,
          unit: 'pesos',
          explanation: '$250 − $100 − $60 − $50 = **$40** para gustos.',
        },
        {
          kind: 'choice',
          id: 'costo-oportunidad',
          prompt: 'Gastas **$70** en el cine en lugar de ahorrarlos. ¿Cuál es tu costo de oportunidad?',
          options: [
            {
              id: 'ahorro',
              label: 'Los $70 que ya no ahorras para tu meta',
              correct: true,
              feedback: 'Exacto: es lo que dejas de hacer con ese dinero por elegir el cine.',
            },
            {
              id: 'nada',
              label: 'Ninguno, porque te divertiste',
              correct: false,
              feedback: 'Divertirte está bien, pero la decisión sí tiene un costo: el ahorro que no hiciste.',
            },
            {
              id: 'boleto',
              label: 'El precio del boleto',
              correct: false,
              feedback: 'El precio es lo que pagas. El costo de oportunidad es lo que dejas de hacer con ese dinero.',
            },
          ],
        },
        {
          kind: 'truefalse',
          id: 'imprevisto',
          prompt: 'Si a media semana te piden **$30** que no tenías contemplados, lo mejor es dejar de comer en la escuela.',
          answer: false,
          explanation: 'Falso: la comida es una necesidad. Mejor toma los $30 de tus gustos o de tu ahorro de esa semana.',
        },
      ],
    },
  ],
  summary: [
    'Un presupuesto es un plan: decides a dónde va cada peso antes de gastarlo.',
    'El orden es ingresos, necesidades y después ahorro y gustos.',
    'Cada decisión tiene un costo de oportunidad: lo que gastas en una cosa ya no lo usas en otra.',
  ],
}

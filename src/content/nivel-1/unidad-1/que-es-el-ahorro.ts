import type { Lesson } from '../../types'

export const queEsElAhorro: Lesson = {
  kind: 'lesson',
  id: 'que-es-el-ahorro',
  title: '¿Qué es el ahorro?',
  minutes: 7,
  icon: 'piggy',
  goal: 'Entender qué es ahorrar y calcular cuánto tardas en llegar a una meta.',
  steps: [
    {
      kind: 'situation',
      title: 'Unos audífonos de $600',
      character: { name: 'Sofía', age: 13 },
      body: [
        'Sofía quiere unos audífonos inalámbricos que cuestan **$600**. Cada semana recibe **$200** de domingo, y con eso paga su comida en la escuela y sus salidas.',
        'Decidió apartar **$50** cada semana para los audífonos.',
      ],
      prediction: {
        question: '¿Cuántas semanas crees que tardará en juntar los $600?',
        options: [
          { id: '4', label: '4 semanas' },
          { id: '8', label: '8 semanas' },
          { id: '12', label: '12 semanas' },
        ],
        answerId: '12',
        reveal: '$600 ÷ $50 = **12 semanas**, casi tres meses. Apartar un poco más cada semana acorta mucho el camino.',
      },
    },
    {
      kind: 'idea',
      title: 'Ahorrar es guardar para después',
      body: [
        '==Ahorrar== es apartar una parte de tu dinero hoy para usarla después. Lo que no gastas ahora puede convertirse en algo más grande mañana.',
        'Ahorrar es más fácil con un plan, y un plan tiene tres partes:',
      ],
      points: [
        { title: 'Una meta', text: 'Qué quieres y cuánto cuesta: unos audífonos de $600.' },
        { title: 'Una cantidad fija', text: 'Cuánto apartarás cada semana, siempre la misma.' },
        { title: 'Ahorrar primero', text: 'Aparta tu ahorro en cuanto recibas tu dinero, no con lo que sobre al final.' },
      ],
      ordered: true,
      formula: 'Semanas para tu meta = Meta ÷ Ahorro por semana',
    },
    {
      kind: 'example',
      title: 'Dos formas de ahorrar',
      intro: 'Andrés y Paola reciben $200 a la semana y quieren ahorrar. Después de un mes:',
      cases: [
        {
          text: 'Andrés espera a ver qué le sobra al final de cada semana. Dos semanas le sobraron $30 y las otras dos, nada.',
          verdict: 'Juntó $60',
        },
        {
          text: 'Paola aparta $50 en cuanto recibe su dinero y se organiza con los $150 restantes.',
          verdict: 'Juntó $200',
        },
      ],
      takeaway: 'Ahorrar primero y gastar después funciona mejor que esperar a que sobre: casi nunca sobra.',
    },
    {
      kind: 'activity',
      title: 'Arma el plan de Sofía',
      instructions:
        'Elige cuánto apartar cada semana. Mira cuándo llegaría a su meta y cuánto le queda para comer y salir.',
      activity: {
        type: 'savings-goal',
        person: 'Sofía',
        goal: { label: 'los audífonos', amount: 600 },
        income: 200,
        needs: 100,
        min: 10,
        max: 150,
        step: 10,
        initial: 50,
        insight:
          'Ahorrar más rápido tiene un límite: Sofía necesita **$100** a la semana para comer en la escuela. El mejor plan es el que llega a la meta sin dejarla sin lo necesario y que puede sostener semana tras semana.',
      },
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'number',
          id: 'balon',
          prompt: 'Quieres un balón de **$450** y puedes ahorrar **$75** por semana. ¿Cuántas semanas necesitas?',
          answer: 6,
          unit: 'semanas',
          explanation: '$450 ÷ $75 = **6 semanas**.',
        },
        {
          kind: 'choice',
          id: 'mejor-forma',
          prompt: '¿Cuál es la forma más efectiva de ahorrar?',
          options: [
            {
              id: 'sobra',
              label: 'Ahorrar lo que sobre al final de la semana',
              correct: false,
              feedback: 'Casi nunca sobra: los gastos pequeños se comen lo que pensabas guardar. Recuerda a Andrés.',
            },
            {
              id: 'primero',
              label: 'Apartar una cantidad fija en cuanto recibes tu dinero',
              correct: true,
              feedback: 'Correcto: si apartas primero, tu ahorro no depende de que sobre algo.',
            },
            {
              id: 'todo',
              label: 'Ahorrar todo y no gastar nada',
              correct: false,
              feedback:
                'Ahorrar no significa dejar de comer o de cubrir lo necesario. Un plan que no puedes sostener no dura.',
            },
          ],
        },
        {
          kind: 'number',
          id: 'sofia-10-semanas',
          prompt: 'Sofía decide ahorrar **$60** por semana. ¿Cuánto tendrá después de 10 semanas?',
          answer: 600,
          unit: 'pesos',
          explanation: '$60 × 10 semanas = **$600**: justo lo que cuestan sus audífonos.',
        },
      ],
    },
  ],
  summary: [
    'Ahorrar es apartar dinero hoy para usarlo después.',
    'Un plan de ahorro tiene una meta y una cantidad fija. Semanas para tu meta = meta ÷ ahorro por semana.',
    'Ahorra primero y gasta después, sin descuidar tus necesidades.',
  ],
}

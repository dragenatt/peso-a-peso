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
        'Sofía quiere unos audífonos de **$600**. Cada semana recibe **$200** de domingo para su comida y sus salidas.',
        'Decidió apartar **$50** cada semana.',
      ],
      prediction: {
        question: '¿Cuántas semanas tardará en juntar los $600?',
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
        '==Ahorrar== es apartar una parte de tu dinero hoy para usarla después.',
        'Funciona mejor si ahorras primero, en cuanto recibes tu dinero, y no con lo que sobre al final.',
      ],
      visual: {
        type: 'bars',
        title: 'Lo que juntaron en un mes, con $200 a la semana',
        format: 'money',
        bars: [
          { label: 'Andrés ahorra lo que le sobra', value: 60 },
          { label: 'Paola aparta $50 al recibir su dinero', value: 200, highlight: 'Ahorra primero' },
        ],
      },
      formula: 'Semanas para tu meta = Meta ÷ Ahorro por semana',
    },
    {
      kind: 'example',
      title: 'Cuánto falta para la meta',
      intro: 'Divide la meta entre lo que ahorras cada semana:',
      cases: [
        { text: 'Una mochila de **$400**, ahorrando **$50** por semana.', verdict: '8 semanas' },
        { text: 'Unos tenis de **$900**, ahorrando **$100** por semana.', verdict: '9 semanas' },
        { text: 'Un libro de **$150**, ahorrando **$30** por semana.', verdict: '5 semanas' },
      ],
      takeaway: 'Si apartas un poco más cada semana, llegas antes a tu meta.',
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
          'Ahorrar más rápido tiene un límite: Sofía necesita **$100** a la semana para comer en la escuela. El mejor plan llega a la meta sin dejarla sin lo necesario, y lo puede sostener semana tras semana.',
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
          kind: 'order',
          id: 'plan',
          prompt: 'Ordena los pasos de un plan de ahorro.',
          items: [
            { id: 'meta', label: 'Elige tu meta y cuánto cuesta' },
            { id: 'cantidad', label: 'Decide cuánto apartarás cada semana' },
            { id: 'primero', label: 'Apártalo en cuanto recibas tu dinero' },
          ],
          explanation: 'Primero sabes qué quieres y cuánto cuesta; luego decides cuánto apartar, y lo apartas antes de gastar.',
        },
        {
          kind: 'truefalse',
          id: 'sobra',
          prompt: 'Lo mejor es ahorrar lo que te sobre al final de la semana.',
          answer: false,
          explanation: 'Falso: casi nunca sobra. Si apartas tu ahorro en cuanto recibes tu dinero, no depende de lo que quede.',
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

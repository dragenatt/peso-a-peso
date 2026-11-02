import { sources } from '../../fuentes'
import type { Lesson } from '../../types'

export const introduccionALosIntereses: Lesson = {
  kind: 'lesson',
  id: 'introduccion-a-los-intereses',
  title: 'Introducción a los intereses',
  minutes: 8,
  icon: 'percent',
  goal: 'Calcular cuánto ganas o pagas de intereses con interés simple.',
  steps: [
    {
      kind: 'situation',
      title: '¿Alcancía o cuenta?',
      character: { name: 'Ximena', age: 12 },
      body: [
        'Ximena tiene **$2,000** que le regalaron en su cumpleaños y quiere guardarlos **3 años**.',
        'Puede dejarlos en su alcancía o en una cuenta que paga **10 % de interés al año**.',
      ],
      prediction: {
        question: 'Si los deja 3 años en la cuenta, ¿cuánto tendrá al final?',
        options: [
          { id: '2000', label: '$2,000, igual que en la alcancía' },
          { id: '2200', label: '$2,200' },
          { id: '2600', label: '$2,600' },
        ],
        answerId: '2600',
        reveal:
          'Cada año la cuenta le paga **$200**, el 10 % de $2,000. En 3 años son **$600** de intereses: termina con **$2,600**. En la alcancía seguiría con los mismos $2,000.',
      },
      fictional: 'La tasa de 10 % es de ejemplo, redonda para hacer las cuentas. Las tasas reales cambian según el banco y el momento.',
    },
    {
      kind: 'idea',
      title: 'El interés es el precio del dinero',
      body: [
        'Si guardas dinero en una cuenta, el banco te paga un ==interés==. Si pides prestado, tú lo pagas.',
        'Depende de cuánto dinero es (el ==capital==), del porcentaje (la **tasa**) y del tiempo. **10 % al año** son **$10 por cada $100**, cada año.',
      ],
      visual: {
        type: 'bars',
        title: '$1,000 en una cuenta que paga 10 % al año',
        format: 'money',
        bars: [
          { label: 'Hoy', value: 1000 },
          { label: 'Después de 1 año', value: 1100 },
          { label: 'Después de 2 años', value: 1200 },
        ],
        reference: { value: 1000, label: 'En la alcancía' },
      },
      formula: 'Interés = Capital × Tasa × Tiempo',
      keyTerm: {
        term: 'Interés simple',
        definition: 'Se calcula siempre sobre el capital inicial: cada año ganas lo mismo.',
      },
      fictional: 'La tasa de 10 % es un ejemplo para explicar qué quiere decir un porcentaje.',
    },
    {
      kind: 'example',
      title: 'Ganar intereses o pagarlos',
      intro: 'La misma cuenta sirve para ganar o pagar:',
      cases: [
        {
          text: 'Andrés deposita **$1,000** al **10 % anual** durante **2 años**.',
          verdict: 'Gana $200',
        },
        {
          text: 'Su hermana pide **$1,000** al **5 % mensual** y los paga en **6 meses**. Cada mes paga $50.',
          verdict: 'Paga $300',
        },
      ],
      takeaway:
        'Fíjate si la tasa es al mes o al año: **5 % al mes son $60 por cada $100 en un año**. Para comparar créditos, usa el ==CAT==.',
      sources: [sources.cat],
      fictional: 'Las tasas de estos ejemplos son ficticias.',
    },
    {
      kind: 'activity',
      title: 'Alcancía contra cuenta',
      instructions:
        'Mueve el control para elegir cuántos años deja Ximena sus $2,000 en la cuenta, y compara con su alcancía.',
      activity: {
        type: 'interest',
        person: 'Ximena',
        principal: 2000,
        rate: 10,
        years: { max: 10, initial: 1 },
        insight:
          'La alcancía guarda tu dinero, pero no lo hace crecer. Con ==interés simple==, cada año ganas lo mismo: capital × tasa. Con más tiempo o más capital, ganas más. Y hay otra razón para no dejarlo todo en la alcancía: los precios suben. Lo verás en la siguiente lección.',
      },
      fictional: 'La tasa de 10 % es de ejemplo.',
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'number',
          id: 'deposito',
          prompt:
            'Depositas **$1,500** en una cuenta que paga **8 % al año** de interés simple. ¿Cuánto ganas de intereses en **2 años**?',
          answer: 240,
          unit: 'pesos',
          explanation: 'El 8 % de $1,500 son $120 al año. En 2 años: $120 × 2 = **$240**.',
        },
        {
          kind: 'fill',
          id: 'formula',
          prompt: 'Completa la fórmula del interés simple.',
          sentence: 'Interés = ___ × ___ × Tiempo',
          answers: ['Capital', 'Tasa'],
          distractors: ['Precio', 'Ahorro'],
          explanation: 'El interés depende de cuánto dinero es, del porcentaje que se cobra y de cuánto tiempo pasa.',
        },
        {
          kind: 'number',
          id: 'prestamo',
          prompt: 'Te prestan **$1,000** al **5 % mensual**. ¿Cuánto pagas de intereses en **12 meses**?',
          answer: 600,
          unit: 'pesos',
          explanation: 'El 5 % de $1,000 son $50 al mes. En 12 meses: $50 × 12 = **$600**, más de la mitad de lo que te prestaron.',
        },
        {
          kind: 'truefalse',
          id: 'credito',
          prompt: 'Si compras algo a crédito con intereses, terminas pagando más que el precio de contado.',
          answer: true,
          explanation: 'Verdadero: los intereses se suman al precio. Por eso conviene comparar el CAT antes de pedir prestado.',
        },
      ],
    },
  ],
  summary: [
    'El interés es el precio de usar dinero ajeno: lo recibes cuando ahorras y lo pagas cuando pides prestado.',
    'Con interés simple, interés = capital × tasa × tiempo, y cada año se gana o se paga lo mismo.',
    'Fíjate si una tasa es al mes o al año. Para comparar créditos, busca el CAT.',
  ],
}

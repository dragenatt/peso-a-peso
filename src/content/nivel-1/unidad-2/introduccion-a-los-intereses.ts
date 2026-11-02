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
        'Ximena tiene **$2,000** que le regalaron en su cumpleaños. No piensa usarlos pronto: quiere guardarlos **3 años**, hasta que entre a la prepa.',
        'Puede dejarlos en su alcancía o en una cuenta que paga **10 % de interés al año**.',
      ],
      prediction: {
        question: 'Si deja sus $2,000 en la cuenta durante 3 años, ¿cuánto crees que tendrá al final?',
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
        'Cuando guardas dinero en una cuenta, el banco lo usa para prestar y te paga un ==interés== a cambio. Cuando tú pides prestado, pasa al revés: tú pagas el interés.',
        'El interés depende de cuánto dinero es (el ==capital==), de qué porcentaje se cobra (la **tasa**) y de cuánto tiempo pasa. Una tasa de **10 % al año** quiere decir **$10 por cada $100**, cada año.',
      ],
      formula: 'Interés = Capital × Tasa × Tiempo',
      keyTerm: {
        term: 'Interés simple',
        definition:
          'Cuando el interés se calcula siempre sobre el capital inicial, todos los años ganas lo mismo. Si los intereses se suman a tu saldo y también ganan intereses, se llama interés compuesto.',
      },
      fictional: 'La tasa de 10 % es un ejemplo para explicar qué quiere decir un porcentaje.',
    },
    {
      kind: 'example',
      title: 'Ganar intereses o pagarlos',
      intro: 'La cuenta es la misma para los dos lados: capital × tasa × tiempo.',
      cases: [
        {
          text: 'Andrés deposita **$1,000** en una cuenta que paga **10 % al año** y los deja **2 años**. Cada año gana $100.',
          verdict: 'Gana $200',
        },
        {
          text: 'Su hermana pide prestados **$1,000** al **5 % mensual** y los paga en **6 meses**. Cada mes paga $50 de interés.',
          verdict: 'Paga $300',
        },
      ],
      takeaway:
        'Fíjate si una tasa es al mes o al año: **5 % al mes son $60 por cada $100 en un año**. Para comparar créditos existe el ==CAT== (costo anual total): una sola cifra al año que incluye los intereses y las comisiones.',
      sources: [sources.cat],
      fictional: 'Las tasas de estos ejemplos son ficticias.',
    },
    {
      kind: 'activity',
      title: 'Alcancía contra cuenta',
      instructions:
        'Mueve el control para elegir cuántos años deja Ximena sus $2,000 en la cuenta, y compara con lo que tendría en la alcancía.',
      activity: {
        type: 'interest',
        person: 'Ximena',
        principal: 2000,
        rate: 10,
        years: { max: 10, initial: 1 },
        insight:
          'La alcancía guarda tu dinero, pero no lo hace crecer. En una cuenta con ==interés simple==, cada año ganas lo mismo: capital × tasa. Por eso, con más tiempo o con más capital, ganas más intereses. Y hay otra razón para no dejarlo todo en la alcancía: los precios suben con el tiempo. Lo verás en la siguiente lección.',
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
          kind: 'choice',
          id: 'que-significa',
          prompt: '¿Qué quiere decir que una cuenta pague **10 % al año**?',
          options: [
            {
              id: 'diez',
              label: 'Que cada año ganas $10, tengas lo que tengas',
              correct: false,
              feedback: 'El 10 % depende de cuánto tengas: con $500 ganas $50 al año; con $2,000, $200.',
            },
            {
              id: 'por-cada-100',
              label: 'Que cada año ganas $10 por cada $100 que tienes',
              correct: true,
              feedback: 'Correcto: por eso con $2,000 ganas $200 al año.',
            },
            {
              id: 'veces',
              label: 'Que tu dinero se multiplica por 10',
              correct: false,
              feedback: 'Un 10 % es la décima parte de tu dinero. Multiplicarlo por 10 sería ganar 900 %.',
            },
          ],
        },
        {
          kind: 'number',
          id: 'prestamo',
          prompt: 'Te prestan **$1,000** al **5 % mensual**. ¿Cuánto pagas de intereses en **12 meses**?',
          answer: 600,
          unit: 'pesos',
          explanation:
            'El 5 % de $1,000 son $50 al mes. En 12 meses: $50 × 12 = **$600**, más de la mitad de lo que te prestaron.',
        },
        {
          kind: 'choice',
          id: 'quien-cobra',
          prompt: 'Tu hermano compra un celular a crédito y paga intereses. ¿Quién recibe esos intereses?',
          options: [
            {
              id: 'quien-presta',
              label: 'Quien le prestó el dinero, por ejemplo, el banco o la tienda',
              correct: true,
              feedback: 'Así es: quien presta cobra intereses por dejarte usar su dinero.',
            },
            {
              id: 'el',
              label: 'Tu hermano, porque compró',
              correct: false,
              feedback: 'Es al revés: quien pide prestado es quien paga los intereses.',
            },
            {
              id: 'nadie',
              label: 'Nadie: comprar a crédito cuesta lo mismo que de contado',
              correct: false,
              feedback: 'Si el crédito cobra intereses, terminas pagando más que el precio de contado.',
            },
          ],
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

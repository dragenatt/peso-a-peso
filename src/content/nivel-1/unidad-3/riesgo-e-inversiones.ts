import { sources } from '../../fuentes'
import type { Lesson } from '../../types'

export const riesgoEInversiones: Lesson = {
  kind: 'lesson',
  id: 'riesgo-e-inversiones',
  title: 'Introducción al riesgo y las inversiones',
  minutes: 9,
  icon: 'updown',
  goal: 'Explicar qué es invertir, por qué toda inversión tiene riesgo y cómo repartir tu dinero reduce el golpe de un mal año.',
  steps: [
    {
      kind: 'situation',
      title: 'Una inversión que ganó 30 %',
      character: { name: 'Iker', age: 15 },
      body: [
        'Iker juntó **$5,000** vendiendo pulseras. Son para una computadora, dentro de unos años.',
        'Su primo le dice que meta todo en una inversión que el año pasado ganó **30 %**: «En un año tendrías **$6,500**».',
      ],
      prediction: {
        question: 'Si lo hace, ¿qué crees que pase el próximo año?',
        options: [
          { id: 'otra-vez', label: 'Ganará 30 % otra vez: tendrá $6,500' },
          { id: 'nadie-sabe', label: 'Puede ganar mucho, poco o perder: nadie lo sabe' },
          { id: 'pierde', label: 'Seguro perderá: invertir es como apostar' },
        ],
        answerId: 'nadie-sabe',
        reveal:
          'Que una inversión haya ganado **30 %** un año no garantiza que lo vuelva a hacer: el siguiente puede ganar, quedarse igual o perder. Eso es el ==riesgo==. Pero tampoco es apostar a ciegas: Iker puede decidir cuánto arriesga.',
      },
      fictional: 'La inversión y su rendimiento de 30 % son de ejemplo.',
    },
    {
      kind: 'idea',
      title: 'Invertir es buscar ganancias, sin garantía',
      body: [
        '==Invertir== es poner tu dinero a trabajar para ganar en el futuro. Lo que gana o pierde es su **rendimiento**, y nadie lo sabe de antemano: eso es el ==riesgo==.',
        'Lo que puede rendir más también puede perder más. Si alguien te garantiza ganancias altas, desconfía.',
      ],
      visual: {
        type: 'range',
        title: 'Lo peor y lo mejor que puede pasar en un año',
        format: 'percent',
        rows: [
          { label: 'Cuenta de ahorro', min: 3, max: 3 },
          { label: 'Inversión de riesgo medio', min: -4, max: 12 },
          { label: 'Inversión de riesgo alto', min: -20, max: 30 },
        ],
      },
      keyTerm: {
        term: 'El IPAB no cubre inversiones',
        definition: 'Su seguro protege tus depósitos si un banco quiebra, no lo que pierda una inversión.',
      },
      sources: [sources.investing, sources.investmentMyths, sources.depositInsurance],
      fictional: 'Los rendimientos de la gráfica son de ejemplo.',
    },
    {
      kind: 'example',
      title: 'Tres lugares para $1,000',
      intro: 'Así terminarían **$1,000** después de un año, según dónde estén:',
      cases: [
        { text: 'Cuenta de ahorro: **$1,030**, sea bueno o malo el año.', verdict: 'Sin sorpresas' },
        { text: 'Riesgo medio: **$1,120** en un año bueno; **$960** en uno malo.', verdict: 'Puede perder' },
        { text: 'Riesgo alto: **$1,300** en un año bueno; **$800** en uno malo.', verdict: 'Puede perder mucho' },
      ],
      takeaway: 'Lo que puede ganar más también puede perder más. Y nadie sabe si el próximo año será bueno o malo.',
      fictional: 'Las inversiones y sus rendimientos son de ejemplo, con números redondos para hacer las cuentas.',
    },
    {
      kind: 'activity',
      title: 'Reparte los ahorros de Iker',
      instructions:
        'Lo que Iker no invierta se queda en su cuenta de ahorro. Mueve dinero a las inversiones y mira cuánto tendría después de un año bueno, uno normal y uno malo.',
      activity: {
        type: 'risk',
        person: 'Iker',
        money: 5000,
        step: 500,
        options: [
          { id: 'cuenta', label: 'Cuenta de ahorro', risk: 'bajo', returns: { bueno: 3, normal: 3, malo: 3 } },
          {
            id: 'medio',
            label: 'Inversión de riesgo medio',
            risk: 'medio',
            returns: { bueno: 12, normal: 6, malo: -4 },
          },
          {
            id: 'alto',
            label: 'Inversión de riesgo alto',
            risk: 'alto',
            returns: { bueno: 30, normal: 9, malo: -20 },
          },
        ],
        insight:
          'Nadie sabe de antemano si el año será bueno o malo. Por eso, a mayor rendimiento esperado, mayor riesgo. Repartir tu dinero entre varias opciones, o ==diversificar==, hace que un mal año pese menos. Y el dinero que vas a necesitar pronto, mejor sin riesgo.',
      },
      fictional: 'Las inversiones y sus rendimientos son de ejemplo. En la realidad, un año puede ser todavía mejor o peor.',
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'choice',
          id: 'mas-riesgo',
          prompt: '¿Qué quiere decir que una inversión tenga **más riesgo** que otra?',
          options: [
            {
              id: 'pierde',
              label: 'Que seguro vas a perder dinero',
              correct: false,
              feedback: 'No es seguro que pierdas: puede irte bien o mal. Más riesgo quiere decir que no sabes cuál de las dos.',
            },
            {
              id: 'incierto',
              label: 'Que su resultado es más incierto: puede ganar o perder más',
              correct: true,
              feedback: 'Correcto: entre más lejos pueden quedar el mejor y el peor resultado, más riesgo tiene.',
            },
            {
              id: 'gana',
              label: 'Que siempre gana más que una cuenta de ahorro',
              correct: false,
              feedback: 'En un año bueno puede ganar más, pero en uno malo puede perder, y la cuenta no.',
            },
          ],
        },
        {
          kind: 'number',
          id: 'ano-malo',
          prompt: 'Inviertes **$2,000** y en un año malo tu inversión pierde **10 %**. ¿Cuánto te queda?',
          answer: 1800,
          unit: 'pesos',
          explanation: 'El 10 % de $2,000 son $200: $2,000 − $200 = **$1,800**.',
        },
        {
          kind: 'choice',
          id: 'garantizado',
          prompt: 'En redes sociales, alguien te ofrece **duplicar** tu dinero en un mes, «garantizado». ¿Qué haces?',
          options: [
            {
              id: 'probar',
              label: 'Invierto poquito, para probar',
              correct: false,
              feedback: 'Aunque sea poco, podrías perderlo: nadie puede garantizar ganancias tan altas.',
            },
            {
              id: 'desconfio',
              label: 'Desconfío: nadie puede garantizar ganancias tan altas',
              correct: true,
              feedback:
                'Exacto. Una ganancia muy alta, rápida y «segura» es señal de fraude. Antes de invertir, revisa que la institución esté autorizada.',
            },
            {
              id: 'capturas',
              label: 'Invierto si me enseña capturas de otras personas que ganaron',
              correct: false,
              feedback: 'Las capturas se pueden inventar. Y en un fraude, los primeros a veces cobran con el dinero de los que entran después.',
            },
          ],
        },
        {
          kind: 'truefalse',
          id: 'inscripcion',
          prompt: 'Si vas a necesitar tu dinero en 3 meses, conviene ponerlo en una inversión de riesgo alto para que crezca más.',
          answer: false,
          explanation: 'Falso: en esos meses podría bajar justo cuando lo necesitas. El dinero que vas a usar pronto, mejor sin riesgo.',
        },
      ],
    },
  ],
  summary: [
    'Invertir es poner tu dinero a trabajar para ganar en el futuro, pero sin garantía: toda inversión tiene riesgo.',
    'Por lo general, a mayor rendimiento esperado, mayor riesgo: lo que puede ganar más también puede perder más.',
    'Reparte tu dinero, invierte solo lo que no vas a necesitar pronto y desconfía de quien te garantice ganancias altas.',
  ],
}

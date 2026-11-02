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
        'Iker juntó **$5,000** vendiendo pulseras que él mismo teje. No los necesita pronto: son para su primera computadora, dentro de unos años.',
        'Su primo le dice que meta todo en una inversión que el año pasado ganó **30 %**: «En un año tendrías **$6,500**». En una cuenta de ahorro ganaría mucho menos, pero sin sorpresas.',
      ],
      prediction: {
        question: 'Si Iker pone sus $5,000 en esa inversión, ¿qué crees que pase el próximo año?',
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
        '==Invertir== es poner tu dinero a trabajar para obtener una ganancia en el futuro: por ejemplo, prestárselo al gobierno o a una empresa a cambio de intereses, o comprar una parte de una empresa.',
        'Lo que gana o pierde una inversión es su **rendimiento**, y nadie lo sabe de antemano: eso es el ==riesgo==. Por lo general, las inversiones que pueden rendir más también pueden perder más.',
      ],
      pointsTitle: 'Antes de invertir',
      points: [
        {
          title: 'Piensa cuándo lo vas a necesitar',
          text: 'El dinero que vas a usar pronto, mejor sin riesgo: un mal año te puede dejar con menos.',
        },
        {
          title: 'No lo pongas todo en un solo lugar',
          text: 'Repartirlo entre varias opciones reduce el golpe si a una le va mal.',
        },
        {
          title: 'Desconfía de las ganancias garantizadas',
          text: 'Nadie puede prometerte rendimientos altos y seguros. Si te los prometen, puede ser un fraude.',
        },
      ],
      keyTerm: {
        term: 'El IPAB no cubre inversiones',
        definition:
          'Su seguro protege tus depósitos si un banco quiebra, pero no cubre los fondos de inversión. Y si una inversión baja de valor, ningún seguro te devuelve la diferencia.',
      },
      sources: [sources.investing, sources.investmentMyths, sources.depositInsurance],
    },
    {
      kind: 'example',
      title: 'Tres lugares para $1,000',
      intro: 'Así podrían terminar **$1,000** después de un año bueno o de uno malo, según dónde estén:',
      cases: [
        {
          text: 'En una **cuenta de ahorro** ganan **3 %** cada año, sea bueno o malo: terminan en $1,030.',
          verdict: 'Gana poco, sin sorpresas',
        },
        {
          text: 'En una inversión de **riesgo medio**, en un año bueno ganan **12 %** ($1,120); en uno malo pierden **4 %** ($960).',
          verdict: 'Gana más, puede perder',
        },
        {
          text: 'En una de **riesgo alto**, en un año bueno ganan **30 %** ($1,300); en uno malo pierden **20 %** ($800).',
          verdict: 'Puede ganar o perder mucho',
        },
      ],
      takeaway:
        'Lo que puede ganar más también puede perder más: eso quiere decir más riesgo. Y nadie sabe de antemano si el próximo año será bueno o malo.',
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
          'Nadie sabe de antemano si el año será bueno o malo. Por eso, a mayor rendimiento esperado, mayor riesgo: lo que puede ganar más también puede perder más. Repartir tu dinero entre varias opciones, o ==diversificar==, hace que un mal año pese menos. Y el dinero que vas a necesitar pronto, mejor sin riesgo.',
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
              label: 'Que su resultado es más incierto: puede ganar más, pero también perder más',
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
              feedback:
                'Las capturas se pueden inventar. Y en un fraude, los primeros a veces sí cobran, con el dinero de los que entran después.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'inscripcion',
          prompt: 'Tienes **$3,000** para la inscripción a la prepa, que pagarás en **3 meses**. ¿Dónde te conviene tenerlos?',
          options: [
            {
              id: 'alto',
              label: 'En una inversión de riesgo alto, para que crezcan más',
              correct: false,
              feedback:
                'Si en esos meses le va mal, podrías no completar la inscripción. El dinero que vas a usar pronto, mejor sin riesgo.',
            },
            {
              id: 'cuenta',
              label: 'En una cuenta de ahorro, aunque gane poco',
              correct: true,
              feedback: 'Correcto: los vas a necesitar pronto y no te conviene arriesgarte a perder una parte.',
            },
            {
              id: 'repartir',
              label: 'Repartidos entre varias inversiones de riesgo',
              correct: false,
              feedback:
                'Repartir reduce el riesgo, pero no lo elimina. Para un dinero que necesitas en 3 meses, lo sensato es no arriesgarlo.',
            },
          ],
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

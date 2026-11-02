import { sources } from '../../fuentes'
import type { Lesson } from '../../types'

export const queSonLosBancos: Lesson = {
  kind: 'lesson',
  id: 'que-son-los-bancos',
  title: '¿Qué son los bancos?',
  minutes: 8,
  icon: 'bank',
  goal: 'Explicar qué hace un banco con el dinero que guardas y por qué puedes confiar en él.',
  steps: [
    {
      kind: 'situation',
      title: '$1,800 en una caja de zapatos',
      character: { name: 'Emiliano', age: 14 },
      body: [
        'Emiliano juntó **$1,800** entre su cumpleaños y lo que ganó en el puesto de tamales de su familia. Los guarda en una caja de zapatos.',
        'Su mamá le propone abrirle una cuenta de ahorro. Él duda: «¿Y si el banco usa mi dinero?».',
      ],
      prediction: {
        question: '¿Qué crees que hace un banco con el dinero que le guardas?',
        options: [
          { id: 'caja', label: 'Lo guarda en una caja fuerte' },
          { id: 'presta', label: 'Presta una parte a otras personas y negocios' },
          { id: 'gasta', label: 'Lo usa para pagar sus gastos' },
        ],
        answerId: 'presta',
        reveal:
          'El banco presta una parte de lo que le confían y guarda otra para los retiros; sus gastos los paga con lo que cobra por prestar. Tu dinero no se queda quieto, pero el banco debe devolvértelo cuando lo pidas.',
      },
    },
    {
      kind: 'idea',
      title: 'Un banco guarda, presta y mueve dinero',
      body: [
        'Un ==banco== recibe el dinero de quienes ahorran y presta una parte a quienes lo necesitan. Cobra **intereses** por prestar, y con eso paga a quienes ahorran.',
        'Por algunos servicios cobra ==comisiones==: pregunta cuáles antes de abrir una cuenta.',
      ],
      visual: {
        type: 'flow',
        title: 'Cómo circula el dinero en un banco',
        rows: [
          {
            label: 'El dinero',
            steps: [
              { label: 'Ahorradores', icon: 'users' },
              { label: 'Banco', icon: 'landmark', via: 'guardan' },
              { label: 'Negocios y familias', icon: 'store', via: 'presta' },
            ],
          },
          {
            label: 'Los intereses',
            steps: [
              { label: 'Negocios y familias', icon: 'store' },
              { label: 'Banco', icon: 'landmark', via: 'pagan más' },
              { label: 'Ahorradores', icon: 'users', via: 'paga menos' },
            ],
          },
        ],
      },
      keyTerm: {
        term: 'IPAB: el seguro de tus depósitos',
        definition:
          'Si un banco quiebra, te devuelve tu dinero hasta por 400 mil UDIS por persona en cada banco. Es gratuito y automático.',
      },
      sources: [sources.depositInsurance, sources.minorsAccounts],
    },
    {
      kind: 'example',
      title: 'Las cuentas de un banco pequeño',
      intro:
        'Imagina un banco en tu colonia. Los vecinos le confiaron **$10,000** y prestó **$6,000**. Al terminar el año:',
      rows: [
        { label: 'Intereses que cobra por prestar', amount: 600, kind: 'income', note: '10 % de los $6,000 que prestó' },
        { label: 'Intereses que paga a quienes ahorran', amount: 200, kind: 'expense', note: '2 % de los $10,000 que le confiaron' },
        { label: 'Le queda para sueldos, sucursal y ganancia', amount: 400, kind: 'total' },
      ],
      takeaway:
        'Gana porque cobra más de lo que paga. Y como no prestó todo, le quedan **$4,000** para los retiros.',
      fictional: 'El banco y sus tasas son de ejemplo, con números redondos para hacer las cuentas.',
    },
    {
      kind: 'activity',
      title: 'Dirige el banco de tu colonia',
      instructions:
        'Los vecinos te confiaron $10,000 y les prometiste 2 % al año. Por prestar cobras 10 % al año. Decide cuánto prestar: prueba no prestar nada y prestar todo.',
      activity: {
        type: 'bank',
        deposits: 10000,
        depositRate: 2,
        loanRate: 10,
        withdrawals: 2000,
        step: 1000,
        initial: 0,
        insight:
          'Un ==banco== no guarda tu dinero en una caja con tu nombre: presta una parte, guarda otra para los retiros y gana con la diferencia de intereses. Si presta muy poco, no le alcanza para pagarles a quienes ahorran; si presta todo, no tiene para los retiros.',
      },
      fictional: 'El banco y sus tasas son de ejemplo.',
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'match',
          id: 'funciones',
          prompt: 'Une cada cosa que hace un banco con un ejemplo.',
          pairs: [
            { id: 'guarda', left: 'Guarda', right: 'Tu cuenta de ahorro' },
            { id: 'presta', left: 'Presta', right: 'Un crédito para una máquina' },
            { id: 'mueve', left: 'Mueve', right: 'Una transferencia desde el celular' },
          ],
          explanation:
            'Guarda tu dinero en una cuenta, presta una parte a quien lo necesita y te deja pagar o transferir sin efectivo.',
        },
        {
          kind: 'choice',
          id: 'ganancia',
          prompt: '¿De dónde sale, sobre todo, lo que gana un banco?',
          options: [
            {
              id: 'diferencia',
              label: 'De cobrar más intereses por prestar de los que paga por guardar',
              correct: true,
              feedback: 'Exacto: esa diferencia, más algunas comisiones, paga sus gastos y le deja ganancia.',
            },
            {
              id: 'ahorros',
              label: 'Se queda con una parte del dinero de quienes ahorran',
              correct: false,
              feedback: 'El dinero de quienes ahorran no es del banco: debe devolverlo completo.',
            },
            {
              id: 'billetes',
              label: 'Imprime billetes cuando los necesita',
              correct: false,
              feedback: 'Los billetes y las monedas los emite el Banco de México, no los bancos donde la gente ahorra.',
            },
          ],
        },
        {
          kind: 'truefalse',
          id: 'quiebra',
          prompt: 'Si el banco donde ahorras quiebra, el IPAB te devuelve tus depósitos sin que contrates nada.',
          answer: true,
          explanation: 'Verdadero: el seguro del IPAB es gratuito y automático, hasta por 400 mil UDIS por persona en cada banco.',
        },
        {
          kind: 'choice',
          id: 'comisiones',
          prompt:
            'Emiliano tiene **$1,800**. Una cuenta cobra **$30** al mes si el saldo baja de **$2,000**; otra no cobra comisiones ni paga intereses. ¿Cuál le conviene?',
          options: [
            {
              id: 'segunda',
              label: 'La que no cobra comisiones',
              correct: true,
              feedback: 'Bien visto: con $1,800 pagaría $30 cada mes, $360 al año, más de lo que ganaría de intereses.',
            },
            {
              id: 'primera',
              label: 'La que paga intereses, siempre',
              correct: false,
              feedback: 'Con $1,800 no llega al saldo mínimo: pagaría $360 al año de comisiones.',
            },
            {
              id: 'igual',
              label: 'Da igual: todas las cuentas son iguales',
              correct: false,
              feedback: 'No lo son: cambian las comisiones, los requisitos y los intereses. Compararlas te ahorra dinero.',
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'Un banco guarda el dinero de quienes ahorran, presta una parte a quien lo necesita y te ayuda a pagar sin efectivo.',
    'Gana porque cobra más intereses por prestar de los que paga por guardar, y siempre conserva efectivo para los retiros.',
    'En México, el IPAB protege tus depósitos hasta por 400 mil UDIS por persona en cada banco. Antes de abrir una cuenta, revisa sus comisiones.',
  ],
}

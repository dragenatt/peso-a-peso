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
        'Emiliano juntó **$1,800** entre su cumpleaños y lo que ganó ayudando en el puesto de tamales de su familia. Los guarda en una caja de zapatos debajo de su cama.',
        'Su mamá le propone abrirle una cuenta de ahorro para menores en un banco. Él duda: «¿Y si el banco usa mi dinero?».',
      ],
      prediction: {
        question: '¿Qué crees que hace un banco con el dinero que le guardas?',
        options: [
          { id: 'caja', label: 'Lo guarda en una caja fuerte con tu nombre' },
          { id: 'presta', label: 'Presta una parte a otras personas y negocios' },
          { id: 'gasta', label: 'Lo usa para pagar sus sucursales y sueldos' },
        ],
        answerId: 'presta',
        reveal:
          'El banco presta una parte de lo que le confían y guarda otra para los retiros; sus gastos los paga con lo que cobra por prestar y por sus servicios. Tu dinero no se queda quieto, pero el banco debe devolvértelo cuando lo pidas.',
      },
    },
    {
      kind: 'idea',
      title: 'Un banco guarda, presta y mueve dinero',
      body: [
        'Un ==banco== es una empresa que recibe el dinero de quienes ahorran y presta una parte a quienes lo necesitan, como una familia que quiere arreglar su casa o una tortillería que quiere comprar una máquina.',
        'A quien pide prestado le cobra **intereses**: un pago extra por usar dinero ajeno. Con eso les paga algo a quienes ahorran, cubre sus gastos y gana.',
        'Por algunos servicios cobra ==comisiones==, por ejemplo, si no mantienes un saldo mínimo o si repones tu tarjeta. Antes de abrir una cuenta, pregunta cuáles cobra.',
      ],
      pointsTitle: 'Lo que hace un banco',
      points: [
        { title: 'Guarda', text: 'Recibe tu dinero en una cuenta y te lo devuelve completo cuando lo pides.' },
        { title: 'Presta', text: 'Usa una parte de lo que recibe para dar préstamos, y cobra intereses por ellos.' },
        { title: 'Mueve', text: 'Te permite pagar con tarjeta de débito y transferir dinero desde el celular, sin efectivo.' },
      ],
      keyTerm: {
        term: 'IPAB: el seguro de tus depósitos',
        definition:
          'Si un banco quiebra, el Instituto para la Protección al Ahorro Bancario te devuelve tu dinero hasta por 400 mil UDIS por persona en cada banco (unos $3,250,000 en junio de 2024). Es gratuito y automático: no hay que contratarlo.',
      },
      sources: [sources.depositInsurance, sources.minorsAccounts],
    },
    {
      kind: 'example',
      title: 'Las cuentas de un banco pequeño',
      intro:
        'Imagina un banco en tu colonia. Los vecinos le confiaron **$10,000** y el banco prestó **$6,000** a tres negocios. Al terminar el año, sus cuentas quedan así:',
      rows: [
        { label: 'Intereses que cobra por prestar', amount: 600, kind: 'income', note: '10 % de los $6,000 que prestó' },
        { label: 'Intereses que paga a quienes ahorran', amount: 200, kind: 'expense', note: '2 % de los $10,000 que le confiaron' },
        { label: 'Le queda para sueldos, sucursal y ganancia', amount: 400, kind: 'total' },
      ],
      takeaway:
        'El banco gana porque cobra más por prestar de lo que paga por guardar. Y como no prestó todo, le quedan **$4,000** para quienes quieran retirar su dinero.',
      fictional: 'El banco y sus tasas son de ejemplo, con números redondos para hacer las cuentas.',
    },
    {
      kind: 'activity',
      title: 'Dirige el banco de tu colonia',
      instructions:
        'Los vecinos te confiaron $10,000 y les prometiste pagarles 2 % al año. Por cada préstamo cobras 10 % al año. Decide cuánto prestar: prueba no prestar nada y prestar todo.',
      activity: {
        type: 'bank',
        deposits: 10000,
        depositRate: 2,
        loanRate: 10,
        withdrawals: 2000,
        step: 1000,
        initial: 0,
        insight:
          'Un ==banco== no guarda tu dinero en una caja con tu nombre: presta una parte, guarda otra para los retiros y gana con la diferencia entre lo que cobra y lo que paga. Si presta muy poco, no le alcanza para pagarles a quienes ahorran; si presta todo, no tiene para los retiros. Por eso las autoridades financieras vigilan a los bancos, y el IPAB protege tus depósitos.',
      },
      fictional: 'El banco y sus tasas son de ejemplo.',
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'choice',
          id: 'retirar',
          prompt:
            'Guardas **$1,000** en tu cuenta y el banco presta una parte. Si mañana quieres retirar tus $1,000, ¿qué pasa?',
          options: [
            {
              id: 'devuelve',
              label: 'El banco te los devuelve completos',
              correct: true,
              feedback:
                'Correcto: tu saldo es tuyo y el banco debe devolvértelo. Para eso guarda efectivo y no presta todo.',
            },
            {
              id: 'esperar',
              label: 'Tienes que esperar a que le paguen los préstamos',
              correct: false,
              feedback: 'El banco no depende de un préstamo en particular: guarda efectivo para los retiros de todos los días.',
            },
            {
              id: 'parte',
              label: 'Solo te devuelve la parte que no prestó',
              correct: false,
              feedback: 'Tu saldo completo es tuyo. Lo que el banco preste es su responsabilidad, no la tuya.',
            },
          ],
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
          kind: 'choice',
          id: 'quiebra',
          prompt: 'El banco donde tu familia tiene su cuenta de ahorro quiebra. ¿Qué pasa con su dinero?',
          options: [
            {
              id: 'pierde',
              label: 'Lo pierde todo',
              correct: false,
              feedback:
                'En México hay un seguro: el IPAB devuelve los depósitos hasta por 400 mil UDIS por persona en cada banco.',
            },
            {
              id: 'ipab',
              label: 'El IPAB se lo devuelve, hasta por 400 mil UDIS por persona en ese banco',
              correct: true,
              feedback: 'Correcto. Es un seguro del gobierno, gratuito y automático: no hay que contratarlo.',
            },
            {
              id: 'contratar',
              label: 'Depende de si contrató un seguro aparte',
              correct: false,
              feedback:
                'No hace falta: el seguro del IPAB cubre por sí solo las cuentas de ahorro, de cheques y de débito.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'comisiones',
          prompt:
            'Imagina que Emiliano compara dos cuentas. La primera paga un poco de intereses, pero cobra **$30** al mes si el saldo baja de **$2,000**. La segunda no paga intereses ni cobra comisiones. Él tiene **$1,800**. ¿Cuál le conviene?',
          options: [
            {
              id: 'segunda',
              label: 'La que no cobra comisiones',
              correct: true,
              feedback:
                'Bien visto: con $1,800 pagaría $30 cada mes, $360 al año, mucho más de lo que ganaría de intereses.',
            },
            {
              id: 'primera',
              label: 'La que paga intereses, siempre',
              correct: false,
              feedback:
                'Con $1,800 no llega al saldo mínimo: pagaría $360 al año de comisiones, más de lo que ganaría de intereses.',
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

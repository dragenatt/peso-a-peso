import { sources } from '../../fuentes'
import type { Lesson } from '../../types'

export const consumoResponsable: Lesson = {
  kind: 'lesson',
  id: 'consumo-responsable',
  title: 'Consumo responsable',
  minutes: 8,
  icon: 'basket',
  goal: 'Comparar precios por unidad y decidir si una promoción de verdad te conviene.',
  steps: [
    {
      kind: 'situation',
      title: 'Tres yogures por el precio de dos',
      character: { name: 'Fernanda', age: 13 },
      body: [
        'Fernanda se lleva un yogur bebible a la escuela cada lunes. En la tienda cuesta **$15**, pero hoy hay promoción: **3×2**, te llevas tres y pagas dos.',
        'Un letrero dice «¡Aprovecha!». Los yogures caducan en una semana, y en su casa nadie más los toma.',
      ],
      prediction: {
        question: '¿Le conviene a Fernanda aprovechar el 3×2?',
        options: [
          { id: 'si', label: 'Sí: así cada yogur le sale más barato' },
          { id: 'depende', label: 'Solo si se va a tomar los tres antes de que caduquen' },
          { id: 'nunca', label: 'No: las promociones siempre son trampas' },
        ],
        answerId: 'depende',
        reveal:
          'Con el 3×2 cada yogur sale en **$10**, pero Fernanda pagaría **$30** y tiraría dos: el único que se toma le costaría el doble que comprarlo suelto. Una promoción te ahorra dinero solo si de todos modos ibas a usar lo que compras.',
      },
    },
    {
      kind: 'idea',
      title: 'El precio que importa es el de lo que aprovechas',
      body: [
        '==Consumir con responsabilidad== es comprar lo que necesitas, comparar antes de pagar y aprovechar lo que compras. No se trata de gastar lo menos posible, sino de que cada peso rinda.',
        'Para comparar presentaciones de distinto tamaño, el precio de la etiqueta no basta: divide el precio entre la cantidad. Así sabes cuánto pagas por cada pieza, cada litro o cada 100 gramos. Ese es el ==precio por unidad==.',
      ],
      formula: 'Precio por unidad = Precio ÷ Cantidad',
      pointsTitle: 'Antes de pagar, pregúntate',
      points: [
        { title: '¿Lo necesito o lo quiero?', text: 'Si es un deseo, puede esperar a que lo planees.' },
        {
          title: '¿Cuánto cuesta por unidad?',
          text: 'Lo más grande o lo que está en promoción no siempre es lo más barato.',
        },
        { title: '¿Lo voy a aprovechar?', text: 'Lo que se echa a perder o no usas también lo pagaste.' },
      ],
      keyTerm: {
        term: 'PROFECO',
        definition:
          'La Procuraduría Federal del Consumidor defiende tus derechos cuando compras. Por ejemplo, el precio que exhibe una tienda debe ser el total a pagar, con impuestos, y te lo deben respetar en la caja. Si te cobran más, puedes reclamar.',
      },
      sources: [sources.unitPrice, sources.displayedPrice, sources.consumerRights],
    },
    {
      kind: 'example',
      title: 'Tres formas de comprar galletas',
      intro:
        'En el súper venden las mismas galletas de tres formas. Para compararlas, divide el precio entre el número de galletas:',
      cases: [
        { text: 'Paquete chico: **4 galletas** por **$24**.', verdict: '$6 cada una' },
        { text: 'Paquete grande: **10 galletas** por **$50**.', verdict: '$5 cada una' },
        { text: 'Paquetes chicos en **3×2**: **12 galletas** por **$48**.', verdict: '$4 cada una' },
      ],
      takeaway:
        'Con el 3×2 cada galleta sale más barata, pero son 12. Si se ponen duras antes de que te las comas, pagaste de más. El precio que importa es el de lo que sí aprovechas.',
    },
    {
      kind: 'activity',
      title: '¿Cuál conviene?',
      instructions:
        'Fernanda hace las compras de la semana con su mamá. En cada producto, elige la opción que más rinde para lo que van a usar. Cuando termines, revisa tus respuestas.',
      activity: {
        type: 'compare',
        rounds: [
          {
            id: 'cereal',
            product: 'Cereal para el desayuno',
            context: 'No se echa a perder pronto: en su casa se acaba cualquiera de las dos cajas.',
            unit: { per: 100, label: 'cada 100 g' },
            options: [
              { id: 'chica', label: 'Caja de 300 g', price: 45, quantity: 300 },
              { id: 'grande', label: 'Caja de 500 g', price: 70, quantity: 500 },
            ],
            feedback:
              'La caja grande cuesta más hoy, pero rinde más: cada 100 g sale en **$14**, contra **$15** en la chica. Como no se echa a perder, la aprovechan toda.',
          },
          {
            id: 'shampoo',
            product: 'Shampoo',
            context: 'A Fernanda le dura meses: se termina cualquiera de las dos botellas.',
            unit: { per: 100, label: 'cada 100 ml' },
            options: [
              { id: 'chica', label: 'Botella de 400 ml', price: 36, quantity: 400 },
              { id: 'grande', label: 'Botella de 750 ml', price: 75, quantity: 750 },
            ],
            feedback:
              'Más grande no siempre es más barato: en la botella chica, cada 100 ml cuesta **$9**; en la grande, **$10**.',
          },
          {
            id: 'yogur',
            product: 'Yogur bebible',
            context: 'Fernanda solo se toma uno, y caducan en una semana.',
            uses: 1,
            unit: { per: 1, label: 'cada yogur' },
            options: [
              { id: 'suelto', label: 'Uno suelto', price: 15, quantity: 1 },
              { id: 'promo', label: 'Promoción 3×2', price: 30, quantity: 3 },
            ],
            feedback:
              'Con el 3×2 cada yogur sale en $10, pero Fernanda solo se toma uno: pagaría **$30** y tiraría dos. Suelto le cuesta **$15**.',
          },
          {
            id: 'jugos',
            product: 'Jugos para el recreo',
            context: 'Necesita tres para esta semana, y no caducan pronto.',
            uses: 3,
            unit: { per: 1, label: 'cada jugo' },
            options: [
              { id: 'sueltos', label: 'Tres sueltos', price: 36, quantity: 3 },
              { id: 'promo', label: 'Promoción 3×2', price: 24, quantity: 3 },
            ],
            feedback:
              'Si de todos modos necesita tres, el 3×2 sí le ahorra: paga **$24** en lugar de **$36**, $8 por cada jugo.',
          },
        ],
        insight:
          'Para comparar presentaciones, usa el ==precio por unidad==: divide el precio entre la cantidad. A veces rinde más lo grande y a veces lo chico, así que hay que hacer la cuenta. Con una promoción, la pregunta es otra: ¿vas a aprovechar todo lo que te llevas? Por eso la PROFECO recomienda comparar precios y no dejarte llevar solo por el atractivo de una oferta o promoción.',
      },
      sources: [sources.promotions],
      fictional: 'Los productos y sus precios son de ejemplo; la recomendación es de PROFECO.',
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'number',
          id: 'jabon',
          prompt: 'Una botella de jabón líquido de **500 ml** cuesta **$40**. ¿Cuánto cuesta cada **100 ml**?',
          answer: 8,
          unit: 'pesos',
          explanation: '500 ml son 5 veces 100 ml: $40 ÷ 5 = **$8** por cada 100 ml.',
        },
        {
          kind: 'choice',
          id: 'plumas',
          prompt: '¿Qué paquete de plumas rinde más?',
          options: [
            {
              id: 'tres',
              label: '3 plumas por $27',
              correct: false,
              feedback: 'Cada pluma sale en $9 ($27 ÷ 3). En el otro paquete, cada una sale en $8.',
            },
            {
              id: 'cinco',
              label: '5 plumas por $40',
              correct: true,
              feedback: 'Correcto: $40 ÷ 5 = $8 por pluma, contra $9 en el paquete de 3.',
            },
            {
              id: 'igual',
              label: 'Rinden igual',
              correct: false,
              feedback: 'Divide el precio entre el número de plumas: $9 contra $8 cada una.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'conchas',
          prompt:
            'En la panadería, las conchas de **$12** están en **3×2**. Quieres una para hoy, y mañana ya estarán duras. ¿Qué te conviene?',
          options: [
            {
              id: 'una',
              label: 'Comprar solo una',
              correct: true,
              feedback: 'Exacto: con el 3×2 pagarías $24 y tirarías dos. Una sola te cuesta $12.',
            },
            {
              id: 'promo',
              label: 'Aprovechar el 3×2, porque cada concha sale en $8',
              correct: false,
              feedback: 'Cada una sale en $8, pero pagarías $24 por la única que te comes. Comprar una te cuesta $12.',
            },
            {
              id: 'siempre',
              label: 'Da igual: una promoción siempre es ahorro',
              correct: false,
              feedback: 'Solo si aprovechas todo lo que compras. Si tiras dos conchas, pagaste $24 por una.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'caja',
          prompt: 'En el anaquel, unos audífonos marcan **$299**, pero en la caja te cobran **$349**. ¿Qué puedes hacer?',
          options: [
            {
              id: 'pagar',
              label: 'Pagar los $349: el precio de la caja es el que vale',
              correct: false,
              feedback:
                'Vale el precio que exhibe la tienda: cobrarte más va contra la Ley Federal de Protección al Consumidor.',
            },
            {
              id: 'reclamar',
              label: 'Pedir que te respeten los $299 y, si no, reclamar ante la PROFECO',
              correct: true,
              feedback: 'Correcto: la tienda debe respetar el precio que exhibe. Si te cobran de más, puedes reclamar.',
            },
            {
              id: 'nada',
              label: 'Nada: cada tienda cobra lo que quiere',
              correct: false,
              feedback:
                'Cada tienda decide sus precios, pero debe respetar los que exhibe. Si no lo hace, puedes reclamar ante la PROFECO.',
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'Para comparar presentaciones distintas, calcula el precio por unidad: precio ÷ cantidad.',
    'Lo más grande o lo que está en promoción no siempre es más barato: una promoción solo te ahorra si vas a aprovechar lo que compras.',
    'El precio que exhibe una tienda es el que te deben cobrar. Si no lo respetan, puedes reclamar ante la PROFECO.',
  ],
}

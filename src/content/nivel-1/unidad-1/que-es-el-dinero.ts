import type { Lesson } from '../../types'

export const queEsElDinero: Lesson = {
  kind: 'lesson',
  id: 'que-es-el-dinero',
  title: '¿Qué es el dinero?',
  minutes: 7,
  icon: 'coins',
  goal: 'Explicar para qué sirve el dinero y por qué es más práctico que el trueque.',
  steps: [
    {
      kind: 'situation',
      title: 'Un día sin dinero',
      body: [
        'Imagina que mañana desaparece el dinero: no hay billetes, ni monedas, ni transferencias. Para conseguir algo tienes que cambiarlo por otra cosa.',
        'Tu familia preparó **tortas** y tú quieres unos **audífonos**. El problema es que Lucía, quien los vende, no quiere tortas.',
      ],
      prediction: {
        question: '¿Cuántos intercambios crees que necesitarás para conseguir los audífonos?',
        options: [
          { id: 'uno', label: 'Uno: cambio las tortas por los audífonos' },
          { id: 'dos', label: 'Dos' },
          { id: 'tres', label: 'Tres o más' },
        ],
        answerId: 'tres',
        reveal:
          'Hicieron falta **tres** intercambios, y solo porque encontraste a las personas correctas. Con dinero habría bastado uno: pagar.',
      },
    },
    {
      kind: 'idea',
      title: 'El dinero es un acuerdo',
      body: [
        'El ==dinero== es algo que todas las personas de un lugar aceptan para pagar y cobrar. Funciona porque confiamos en que alguien más lo aceptará después.',
        'En México usamos el peso. Sus billetes y monedas los emite el Banco de México, y también existe en forma digital: una transferencia o un pago con tarjeta mueven pesos sin tocarlos.',
      ],
      pointsTitle: 'Para qué sirve',
      points: [
        {
          title: 'Medio de intercambio',
          text: 'Sirve para pagar. Ya no necesitas encontrar a alguien que quiera justo lo que tú tienes.',
        },
        {
          title: 'Unidad de medida',
          text: 'Le pone precio a las cosas para compararlas: una torta de $40 cuesta el doble que un jugo de $20.',
        },
        {
          title: 'Reserva de valor',
          text: 'Se puede guardar. Lo que no gastas hoy lo usas después; las tortas, en cambio, se echan a perder.',
        },
      ],
    },
    {
      kind: 'example',
      title: 'Las tres funciones en un día normal',
      intro: 'Mateo tiene 13 años. Sin darse cuenta, usa las tres funciones del dinero antes de llegar a su casa:',
      cases: [
        { text: 'Paga **$11** del camión con monedas.', verdict: 'Medio de intercambio' },
        { text: 'En la tiendita compara unas papas de **$22** con fruta picada de **$18**.', verdict: 'Unidad de medida' },
        { text: 'Guarda **$30** en su alcancía para el cumpleaños de su hermana.', verdict: 'Reserva de valor' },
      ],
      takeaway: 'Las tres funciones aparecen todos los días, aunque no las notes.',
    },
    {
      kind: 'activity',
      title: 'Consigue los audífonos',
      instructions:
        'Tienes tortas. Toca a una persona para proponerle un cambio: solo acepta si le das lo que busca. Si no, te dirá qué quiere.',
      activity: {
        type: 'barter',
        start: 'tortas',
        goal: 'audifonos',
        // Como se dicen después de «tienes»: «tienes tortas», «tienes un balón».
        items: {
          tortas: 'tortas',
          audifonos: 'audífonos',
          balon: 'un balón',
          libros: 'libros',
          gorra: 'una gorra',
          videojuego: 'un videojuego',
        },
        traders: [
          { id: 'lucia', name: 'Lucía', has: 'audifonos', wants: 'balon' },
          { id: 'beto', name: 'Beto', has: 'gorra', wants: 'videojuego' },
          { id: 'tono', name: 'Toño', has: 'balon', wants: 'libros' },
          { id: 'sara', name: 'Sara', has: 'libros', wants: 'tortas' },
        ],
        price: 300,
        insight:
          'El trueque exige una ==doble coincidencia==: que la otra persona tenga lo que quieres y que además quiera lo que tienes. El dinero rompe esa cadena. Lucía acepta tus pesos aunque no quiera tortas, porque sabe que con ellos podrá comprar su balón.',
      },
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'choice',
          id: 'alcancia',
          prompt:
            'Ana guarda **$50** cada semana en su alcancía para comprar un regalo en diciembre. ¿Qué función del dinero está usando?',
          options: [
            {
              id: 'intercambio',
              label: 'Medio de intercambio',
              correct: false,
              feedback: 'Todavía no paga nada. Esa función aparecerá en diciembre, cuando compre el regalo.',
            },
            {
              id: 'medida',
              label: 'Unidad de medida',
              correct: false,
              feedback: 'No está comparando precios: está guardando dinero para después.',
            },
            {
              id: 'reserva',
              label: 'Reserva de valor',
              correct: true,
              feedback: 'Exacto: el dinero conserva su valor mientras lo guarda, y lo podrá usar después.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'trueque',
          prompt: '¿Cuál es el principal problema del trueque?',
          options: [
            {
              id: 'valor',
              label: 'Las cosas no tienen valor',
              correct: false,
              feedback: 'Las cosas sí tienen valor. Lo difícil es encontrar con quién cambiarlas.',
            },
            {
              id: 'coincidencia',
              label: 'Hay que encontrar a alguien que tenga lo que quieres y que además quiera lo que tienes',
              correct: true,
              feedback: 'Correcto: es la doble coincidencia. Por eso necesitaste tres cambios para conseguir los audífonos.',
            },
            {
              id: 'prohibido',
              label: 'Está prohibido',
              correct: false,
              feedback: 'No está prohibido; hay quien lo sigue haciendo. Simplemente es poco práctico.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'digital',
          prompt: 'Le pagas a un amigo con una transferencia desde la app de un banco. ¿Eso es dinero?',
          options: [
            {
              id: 'no',
              label: 'No, el dinero solo son billetes y monedas',
              correct: false,
              feedback:
                'El dinero también puede ser digital: la transferencia mueve pesos de una cuenta a otra y sirve para pagar igual que el efectivo.',
            },
            {
              id: 'si',
              label: 'Sí, es dinero digital y sirve para pagar igual que el efectivo',
              correct: true,
              feedback: 'Así es. Cambia la forma, no la función: sigues pagando con pesos.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'papeleria',
          prompt:
            'En la papelería, un cuaderno cuesta **$45** y otro **$60**. Gracias a los precios sabes cuál es más barato. ¿Qué función cumple el dinero aquí?',
          options: [
            {
              id: 'reserva',
              label: 'Reserva de valor',
              correct: false,
              feedback: 'No estás guardando dinero: estás comparando precios.',
            },
            {
              id: 'medida',
              label: 'Unidad de medida',
              correct: true,
              feedback: 'Sí: los precios en pesos te permiten comparar el valor de cosas distintas.',
            },
            {
              id: 'intercambio',
              label: 'Medio de intercambio',
              correct: false,
              feedback: 'Eso pasará cuando pagues. Aquí todavía estás comparando.',
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'El dinero es un acuerdo: lo aceptamos porque confiamos en que otros también lo aceptarán.',
    'Sirve para pagar (medio de intercambio), para ponerle precio a las cosas (unidad de medida) y para guardar valor (reserva de valor).',
    'Sin dinero, el trueque exige encontrar a alguien que quiera justo lo que tienes.',
  ],
}

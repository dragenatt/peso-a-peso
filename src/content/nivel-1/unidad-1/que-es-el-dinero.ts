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
        'Imagina que mañana desaparece el dinero: para conseguir algo, tienes que cambiarlo por otra cosa.',
        'Tu familia preparó **tortas** y tú quieres unos **audífonos**. Pero Lucía, quien los vende, no quiere tortas.',
      ],
      prediction: {
        question: '¿Cuántos intercambios necesitarás para conseguir los audífonos?',
        options: [
          { id: 'uno', label: 'Uno: tortas por audífonos' },
          { id: 'dos', label: 'Dos' },
          { id: 'tres', label: 'Tres o más' },
        ],
        answerId: 'tres',
        reveal:
          'Hicieron falta **tres** intercambios, y solo porque encontraste a las personas correctas. Con dinero bastaba uno: pagar.',
      },
    },
    {
      kind: 'idea',
      title: 'El dinero es un acuerdo',
      body: [
        'El ==dinero== es algo que todos aceptan para pagar y cobrar. Funciona porque confiamos en que alguien más lo aceptará después.',
        'En México usamos el peso: lo emite el Banco de México y existe en billetes, monedas y en forma digital.',
      ],
      visual: {
        type: 'groups',
        title: 'Para qué sirve el dinero',
        groups: [
          { label: 'Medio de intercambio', items: [{ label: 'Pagar el camión', icon: 'bus' }] },
          { label: 'Unidad de medida', items: [{ label: 'Comparar precios', icon: 'tag' }] },
          { label: 'Reserva de valor', items: [{ label: 'Guardar para después', icon: 'piggy' }] },
        ],
      },
    },
    {
      kind: 'example',
      title: 'Las tres funciones en un día normal',
      intro: 'Mateo, de 13 años, usa las tres funciones del dinero antes de llegar a su casa:',
      cases: [
        { text: 'Paga **$11** del camión con monedas.', verdict: 'Medio de intercambio' },
        { text: 'Compara unas papas de **$22** con fruta de **$18**.', verdict: 'Unidad de medida' },
        { text: 'Guarda **$30** para el cumpleaños de su hermana.', verdict: 'Reserva de valor' },
      ],
      takeaway: 'Las tres funciones aparecen todos los días, aunque no las notes.',
    },
    {
      kind: 'activity',
      title: 'Consigue los audífonos',
      instructions:
        'Tienes tortas. Toca a una persona para proponerle un cambio: solo acepta si le das lo que busca. Si no, te dice qué quiere.',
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
          'El trueque exige una ==doble coincidencia==: que la otra persona tenga lo que quieres y quiera lo que tienes. Con dinero basta pagar: Lucía acepta tus pesos porque con ellos puede comprar su balón.',
      },
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'match',
          id: 'funciones',
          prompt: 'Une cada situación con la función del dinero que usa.',
          pairs: [
            { id: 'intercambio', left: 'Pagas el camión', right: 'Medio de intercambio' },
            { id: 'medida', left: 'Comparas dos precios', right: 'Unidad de medida' },
            { id: 'reserva', left: 'Guardas para diciembre', right: 'Reserva de valor' },
          ],
          explanation:
            'Pagar es usarlo como medio de intercambio; comparar precios, como unidad de medida; y guardar, como reserva de valor.',
        },
        {
          kind: 'order',
          id: 'cadena',
          prompt: 'Ordena los cambios que te llevaron de las tortas a los audífonos.',
          items: [
            { id: 'sara', label: 'Tortas por libros, con Sara' },
            { id: 'tono', label: 'Libros por un balón, con Toño' },
            { id: 'lucia', label: 'Balón por audífonos, con Lucía' },
          ],
          explanation: 'Cada quien quería algo distinto, por eso hicieron falta tres cambios. Con dinero bastaba uno.',
        },
        {
          kind: 'choice',
          id: 'trueque',
          prompt: 'Mira la gráfica. ¿Por qué con dinero basta un paso?',
          visual: {
            type: 'flow',
            title: 'De tortas a audífonos',
            rows: [
              {
                label: 'Con trueque',
                steps: [
                  { label: 'Tortas', icon: 'sandwich' },
                  { label: 'Libros', icon: 'book', via: 'con Sara' },
                  { label: 'Balón', icon: 'ball', via: 'con Toño' },
                  { label: 'Audífonos', icon: 'headphones', via: 'con Lucía' },
                ],
              },
              {
                label: 'Con dinero',
                steps: [
                  { label: '$300', icon: 'banknote' },
                  { label: 'Audífonos', icon: 'headphones', via: 'con Lucía' },
                ],
              },
            ],
          },
          options: [
            {
              id: 'barato',
              label: 'Porque con dinero todo es más barato',
              correct: false,
              feedback: 'Los audífonos valen lo mismo. Lo que cambia es que ya no buscas a alguien que quiera tus tortas.',
            },
            {
              id: 'coincidencia',
              label: 'Porque Lucía acepta pesos aunque no quiera tortas',
              correct: true,
              feedback: 'Exacto: el dinero rompe la doble coincidencia. Todos lo aceptan porque con él compran lo que quieren.',
            },
            {
              id: 'prohibido',
              label: 'Porque el trueque está prohibido',
              correct: false,
              feedback: 'No está prohibido; hay quien lo hace. Es poco práctico porque exige encontrar justo a la persona correcta.',
            },
          ],
        },
        {
          kind: 'truefalse',
          id: 'digital',
          prompt: 'Una transferencia desde la app de un banco también es dinero.',
          answer: true,
          explanation: 'Verdadero: es dinero digital. Cambia la forma, no la función: con ella también pagas con pesos.',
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

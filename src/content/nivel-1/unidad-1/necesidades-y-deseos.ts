import type { Lesson } from '../../types'

export const necesidadesYDeseos: Lesson = {
  kind: 'lesson',
  id: 'necesidades-y-deseos',
  title: 'Necesidades y deseos',
  minutes: 7,
  icon: 'scale',
  goal: 'Distinguir lo que necesitas de lo que quieres para decidir qué pagar primero.',
  steps: [
    {
      kind: 'situation',
      title: '$300 y una lista larga',
      character: { name: 'Diego', age: 14 },
      body: [
        'Diego ayudó a su tío en la tienda y ganó **$300**. De camino a su casa hace cuentas.',
        'Le pidieron un cuaderno para Matemáticas y copias para una exposición, y necesita los pasajes del camión de toda la semana. Pero también vio una gorra de su equipo, quiere el pase de temporada de su videojuego y se le antoja un helado.',
      ],
      prediction: {
        question: 'Si Diego compra primero lo que más se le antoja, ¿qué crees que pase?',
        options: [
          { id: 'todo', label: 'Le alcanza para todo' },
          { id: 'sin-necesario', label: 'Se queda sin dinero para lo que sí necesita' },
          { id: 'nada', label: 'No pasa nada: lo necesario puede esperar' },
        ],
        answerId: 'sin-necesario',
        reveal:
          'Solo la gorra cuesta **$250**. Si la compra primero, le quedan **$50** y ya no completa lo que necesita, que suma **$120**.',
      },
    },
    {
      kind: 'idea',
      title: 'Necesitar no es lo mismo que querer',
      body: [
        'Una ==necesidad== es algo indispensable para vivir bien y cumplir con tus responsabilidades: comer, llegar a la escuela, cuidar tu salud, tener tus útiles.',
        'Un ==deseo== es algo que te gusta o te hace la vida más divertida, pero puedes vivir sin él o esperar: una gorra, un videojuego, un antojo.',
        'Querer cosas no tiene nada de malo. La clave es el orden: primero cubre tus necesidades y después decide qué deseos te puedes permitir.',
      ],
      pointsTitle: 'Tres preguntas antes de comprar',
      points: [
        { title: '¿Qué pasa si no lo compro?', text: 'Si no pasa nada grave, probablemente es un deseo.' },
        { title: '¿Puede esperar?', text: 'Las necesidades suelen ser urgentes; un deseo puede esperar a que ahorres.' },
        {
          title: '¿Hay una opción más sencilla?',
          text: 'Unos tenis son necesidad si los tuyos están rotos; los de edición especial son un deseo.',
        },
      ],
    },
    {
      kind: 'example',
      title: 'Misma compra, distinta respuesta',
      intro: 'Algunas compras cambian según para qué las necesitas:',
      cases: [
        { text: 'Una recarga para entregar la tarea en línea, si no tienes internet en casa.', verdict: 'Necesidad' },
        { text: 'Una recarga para ver videos en el recreo.', verdict: 'Deseo' },
        { text: 'Agua para el recreo.', verdict: 'Necesidad' },
        { text: 'Un refresco grande en lugar del agua.', verdict: 'Deseo' },
      ],
      takeaway: 'No se trata del producto, sino de para qué lo necesitas y de si existe una opción más sencilla.',
    },
    {
      kind: 'activity',
      title: 'Ayuda a Diego a ordenar su lista',
      instructions: 'Marca cada compra como necesidad o deseo. Cuando termines, revisa tus respuestas.',
      activity: {
        type: 'sort',
        budget: 300,
        categories: [
          { id: 'necesidad', label: 'Necesidad' },
          { id: 'deseo', label: 'Deseo' },
        ],
        items: [
          {
            id: 'cuaderno',
            label: 'Cuaderno para Matemáticas',
            price: 45,
            category: 'necesidad',
            feedback: 'Se lo pidieron en la escuela: es parte de sus responsabilidades.',
          },
          {
            id: 'gorra',
            label: 'Gorra de su equipo',
            price: 250,
            category: 'deseo',
            feedback: 'Le encanta, pero puede vivir sin ella o esperar a juntar el dinero.',
          },
          {
            id: 'pasajes',
            label: 'Pasajes del camión de la semana',
            price: 50,
            category: 'necesidad',
            feedback: 'Sin camión no llega a la escuela.',
          },
          {
            id: 'pase',
            label: 'Pase de temporada de su videojuego',
            price: 90,
            category: 'deseo',
            feedback: 'Es diversión. No pasa nada grave si espera.',
          },
          {
            id: 'copias',
            label: 'Copias para su exposición',
            price: 25,
            category: 'necesidad',
            feedback: 'Las necesita para cumplir con un trabajo de la escuela.',
          },
          {
            id: 'helado',
            label: 'Helado a la salida',
            price: 30,
            category: 'deseo',
            feedback: 'Un antojo: rico, pero no indispensable.',
          },
        ],
        insight:
          'Las necesidades de Diego suman **$120**. Si las cubre primero, le quedan **$180** para deseos o para ahorrar: la gorra no le alcanza hoy, pero el videojuego y el helado sí caben. Si empieza por la gorra, solo le quedan **$50** y ya no completa lo necesario.',
      },
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'choice',
          id: 'tenis',
          prompt:
            'Tus tenis se rompieron y no tienes otros para ir a la escuela. ¿Qué opción cubre la necesidad sin gastar de más?',
          options: [
            {
              id: 'edicion',
              label: 'Los tenis de edición especial de $2,000',
              correct: false,
              feedback: 'Cubren la necesidad, pero el precio extra paga un deseo: la marca y el diseño.',
            },
            {
              id: 'sencillos',
              label: 'Unos tenis sencillos que te duren',
              correct: true,
              feedback: 'Correcto: cubres la necesidad sin pagar de más por la marca o el diseño.',
            },
            {
              id: 'esperar',
              label: 'Esperar a que te regalen unos en diciembre',
              correct: false,
              feedback:
                'Ir a la escuela con los tenis rotos te afecta todos los días. Una necesidad urgente no conviene posponerla.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'pasajes-helado',
          prompt:
            'Valeria tiene **$150**. Necesita **$90** para los pasajes de la semana y se le antoja un helado de **$40**. ¿Qué le conviene?',
          options: [
            {
              id: 'helado',
              label: 'Comprar el helado primero porque es barato',
              correct: false,
              feedback:
                'Aunque sea barato, empezar por los deseos es arriesgado: así es como el dinero deja de alcanzar para lo necesario.',
            },
            {
              id: 'primero-pasajes',
              label: 'Apartar primero los pasajes y después ver si le alcanza el helado',
              correct: true,
              feedback: 'Exacto. Después de apartar $90 le quedan $60: el helado sí cabe y todavía le sobran $20.',
            },
            {
              id: 'nunca',
              label: 'No comprar el helado nunca',
              correct: false,
              feedback: 'No hace falta renunciar al helado: después de cubrir los pasajes, le alcanza.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'afirmacion',
          prompt: '¿Cuál de estas afirmaciones es correcta?',
          options: [
            {
              id: 'malos',
              label: 'Los deseos son malos y hay que evitarlos',
              correct: false,
              feedback: 'Los deseos no son malos. Solo van después de las necesidades.',
            },
            {
              id: 'caro',
              label: 'Todo lo caro es un deseo',
              correct: false,
              feedback: 'No depende del precio: una medicina puede ser cara y es una necesidad.',
            },
            {
              id: 'depende',
              label: 'Una misma compra puede ser necesidad o deseo según la situación',
              correct: true,
              feedback: 'Así es: una recarga para hacer la tarea no es lo mismo que una recarga para ver videos.',
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'Una necesidad es indispensable para vivir y cumplir tus responsabilidades; un deseo te gusta, pero puede esperar.',
    'El orden importa: primero las necesidades, después los deseos.',
    'Antes de comprar, pregúntate: ¿qué pasa si no lo compro?, ¿puede esperar?, ¿hay una opción más sencilla?',
  ],
}

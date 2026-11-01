import type { Lesson } from '../../types'

export const ingresosYGastos: Lesson = {
  kind: 'lesson',
  id: 'ingresos-y-gastos',
  title: 'Ingresos y gastos',
  minutes: 8,
  icon: 'arrows',
  goal: 'Identificar tus ingresos y gastos y calcular cuánto te queda.',
  steps: [
    {
      kind: 'situation',
      title: '¿A dónde se fue mi dinero?',
      character: { name: 'Valeria', age: 13 },
      body: [
        'Cada lunes, Valeria recibe **$250** de domingo. Esta semana, además, ganó **$80** por cuidar a su primo.',
        'Aun así, el viernes revisó su monedero y solo le quedaban **$15**. Está segura de que no compró nada caro.',
      ],
      prediction: {
        question: '¿Qué crees que pasó con su dinero?',
        options: [
          { id: 'perdio', label: 'Se le perdió' },
          { id: 'hormiga', label: 'Hizo muchos gastos pequeños que se fueron sumando' },
          { id: 'grande', label: 'Hizo una compra grande y no se acuerda' },
        ],
        answerId: 'hormiga',
        reveal: 'Ningún gasto pasó de **$50**, pero juntos sumaron **$315**. Así funcionan los gastos hormiga.',
      },
    },
    {
      kind: 'idea',
      title: 'Lo que entra y lo que sale',
      body: [
        'Un ==ingreso== es el dinero que recibes: tu domingo, lo que ganas por ayudar en un negocio familiar o un regalo de cumpleaños.',
        'Un ==gasto== es el dinero que sale: comida, transporte, recargas, salidas.',
        'La diferencia entre lo que entra y lo que sale es tu ==saldo==. Si gastas más de lo que recibes, el saldo queda negativo: te falta dinero y tendrías que pedir prestado.',
      ],
      formula: 'Saldo = Ingresos − Gastos',
      keyTerm: {
        term: 'Gastos hormiga',
        definition:
          'Gastos pequeños y frecuentes que casi no notas, pero que al sumarse se llevan buena parte de tu dinero.',
      },
    },
    {
      kind: 'example',
      title: 'Las cuentas de Valeria',
      intro: 'Si Valeria anota todo lo que entró y salió en la semana, la cuenta queda así:',
      rows: [
        { label: 'Domingo', amount: 250, kind: 'income' },
        { label: 'Cuidar a su primo', amount: 80, kind: 'income' },
        { label: 'Tortas del recreo', amount: 140, kind: 'expense', note: '$35 × 4 días' },
        { label: 'Recarga de celular', amount: 50, kind: 'expense' },
        { label: 'Antojos y compras pequeñas', amount: 125, kind: 'expense', note: 'Refresco, papas, stickers y frappé' },
        { label: 'Saldo del viernes', amount: 15, kind: 'total' },
      ],
      takeaway:
        'Entraron $330 y salieron $315. Anotar tus movimientos es la forma más sencilla de ver a dónde se va tu dinero.',
    },
    {
      kind: 'activity',
      title: 'La semana de Valeria, día por día',
      instructions: 'Marca los gastos que Valeria pudo evitar y mira cómo cambia su saldo.',
      activity: {
        type: 'ledger',
        person: 'Valeria',
        days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
        movements: [
          { id: 'domingo', day: 'Lunes', label: 'Domingo', amount: 250, kind: 'income' },
          { id: 'torta-lun', day: 'Lunes', label: 'Torta en el recreo', amount: 35, kind: 'expense', essential: true },
          { id: 'refresco', day: 'Lunes', label: 'Refresco a la salida', amount: 20, kind: 'expense', ant: true },
          { id: 'torta-mar', day: 'Martes', label: 'Torta en el recreo', amount: 35, kind: 'expense', essential: true },
          {
            id: 'recarga',
            day: 'Martes',
            label: 'Recarga de celular',
            amount: 50,
            kind: 'expense',
            skipNote:
              'La recarga puede ser útil para la escuela. Evitarla o recargar menos depende de para qué la use Valeria.',
          },
          { id: 'papas', day: 'Miércoles', label: 'Papas y dulces', amount: 30, kind: 'expense', ant: true },
          { id: 'torta-mie', day: 'Miércoles', label: 'Torta en el recreo', amount: 35, kind: 'expense', essential: true },
          { id: 'primo', day: 'Jueves', label: 'Cuidar a su primo', amount: 80, kind: 'income' },
          { id: 'stickers', day: 'Jueves', label: 'Stickers para el cuaderno', amount: 25, kind: 'expense', ant: true },
          { id: 'torta-jue', day: 'Jueves', label: 'Torta en el recreo', amount: 35, kind: 'expense', essential: true },
          { id: 'frappe', day: 'Viernes', label: 'Frappé con sus amigas', amount: 50, kind: 'expense', ant: true },
        ],
        insight:
          'Los ==gastos hormiga== de Valeria (refresco, papas y dulces, stickers y frappé) sumaron **$125**: la mitad de su domingo. Ninguno parecía importante, pero juntos pesan más del doble que su recarga y casi tanto como su comida de la semana.',
      },
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'number',
          id: 'saldo-semana',
          prompt:
            'Esta semana recibiste **$200** de domingo y **$50** por lavar el coche de tu vecino. Gastaste **$180**. ¿Cuál es tu saldo?',
          answer: 70,
          unit: 'pesos',
          explanation: 'Ingresos: $200 + $50 = $250. Saldo: $250 − $180 = **$70**.',
        },
        {
          kind: 'choice',
          id: 'cual-ingreso',
          prompt: '¿Cuál de estos movimientos es un ingreso?',
          options: [
            {
              id: 'recarga',
              label: 'Lo que pagas por tu recarga',
              correct: false,
              feedback: 'Es dinero que sale: un gasto.',
            },
            {
              id: 'tienda',
              label: 'Lo que te pagan por ayudar en la tienda de tu familia',
              correct: true,
              feedback: 'Correcto: es dinero que entra a tu bolsillo.',
            },
            {
              id: 'prestamo',
              label: 'El dinero que le prestas a un amigo',
              correct: false,
              feedback: 'Prestar es dinero que sale. Vuelve a entrar cuando te lo devuelven.',
            },
          ],
        },
        {
          kind: 'number',
          id: 'refresco-mes',
          prompt:
            'Compras un refresco de **$20** cada día de clases, 5 días a la semana. ¿Cuánto gastas en refrescos en 4 semanas?',
          answer: 400,
          unit: 'pesos',
          explanation: '$20 × 5 días = $100 a la semana, y $100 × 4 semanas = **$400**. Así crece un gasto hormiga.',
        },
      ],
    },
  ],
  summary: [
    'Un ingreso es dinero que entra; un gasto, dinero que sale.',
    'Saldo = ingresos − gastos. Si queda negativo, te falta dinero.',
    'Los gastos hormiga son pequeños, pero al sumarse pesan mucho. Anotarlos te ayuda a detectarlos.',
  ],
}

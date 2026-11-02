import { sources } from '../../fuentes'
import type { Lesson } from '../../types'

export const inflacion: Lesson = {
  kind: 'lesson',
  id: 'inflacion',
  title: 'Conceptos básicos de inflación',
  minutes: 9,
  icon: 'trend',
  goal: 'Explicar qué es la inflación y cómo cambia lo que puedes comprar con tu dinero.',
  steps: [
    {
      kind: 'situation',
      title: 'Los mismos $500, unos tenis más caros',
      character: { name: 'Renata', age: 13 },
      body: [
        'Hace un año, Renata vio unos tenis de **$500** y empezó a ahorrar en su alcancía. Por fin juntó los **$500**, pero en la tienda ahora cuestan **$540**.',
        'Su papá le cuenta que no solo subieron los tenis: también la torta del recreo, el pasaje del camión y la recarga del celular.',
      ],
      prediction: {
        question: '¿Qué crees que pasó con el dinero de Renata?',
        options: [
          { id: 'menos-pesos', label: 'Tiene menos pesos que antes' },
          { id: 'compra-menos', label: 'Tiene los mismos $500, pero ahora compran menos' },
          { id: 'tienda', label: 'Nada: solo esa tienda subió sus precios' },
        ],
        answerId: 'compra-menos',
        reveal:
          'Sus **$500** siguen completos, pero los precios subieron y ahora compran menos. Eso es la inflación: no cambia tu dinero, cambia lo que puedes comprar con él.',
      },
    },
    {
      kind: 'idea',
      title: 'Cuando suben los precios, tu dinero alcanza para menos',
      body: [
        'La ==inflación== es el aumento general y sostenido de los precios. No es que suba una sola cosa: en promedio, sube casi todo lo que compramos.',
        'En México la mide el INEGI: cada mes revisa los precios de una canasta de productos y servicios que compran los hogares. En **septiembre de 2026**, esa canasta costaba **3.45 %** más que un año antes.',
        'El Banco de México busca que la inflación se mantenga cerca de **3 % al año**, entre 2 % y 4 %.',
      ],
      keyTerm: {
        term: 'Poder de compra',
        definition:
          'Lo que puedes comprar con tu dinero. Si los precios suben y tu dinero no, tu poder de compra baja.',
      },
      sources: [sources.inflationSep2026, sources.inflationTarget],
    },
    {
      kind: 'example',
      title: 'Un año de inflación',
      intro: 'Con la inflación de **septiembre de 2026**, esto pasó con **$100** en un año:',
      cases: [
        {
          text: 'Lo que en septiembre de 2025 costaba **$100**, en septiembre de 2026 costaba en promedio **$103.45**.',
          verdict: 'Precios: +3.45 %',
        },
        {
          text: 'Si guardaste **$100** en tu alcancía, siguen siendo **$100**: te faltan **$3.45** para comprar lo mismo.',
          verdict: 'Compran menos',
        },
        {
          text: 'Si los guardaste en una cuenta que pagó **6 %** al año, ahora tienes **$106**: te sobran **$2.55**.',
          verdict: 'Compran más',
        },
      ],
      takeaway:
        'La inflación no te quita pesos: te quita poder de compra. Para no perderlo, tus ahorros tienen que crecer más rápido que los precios.',
      sources: [sources.inflationSep2026],
      fictional: 'La tasa de 6 % de la cuenta es de ejemplo.',
    },
    {
      kind: 'activity',
      title: '¿Cuánto compran tus $100?',
      instructions:
        'Esta canasta cuesta $100 hoy. Elige cuánto suben los precios cada año y mueve el control para ver qué pasa con el paso de los años.',
      activity: {
        type: 'inflation',
        money: 100,
        basket: [
          { id: 'torta', label: 'Torta y jugo', price: 50 },
          { id: 'pasajes', label: 'Dos pasajes de camión', price: 20 },
          { id: 'helado', label: 'Un helado', price: 30 },
        ],
        rates: [
          { id: 'meta', rate: 3, label: '3 %', detail: 'La meta del Banco de México' },
          { id: 'sep-2026', rate: 3.45, label: '3.45 %', detail: 'México, septiembre de 2026' },
          { id: 'ago-2022', rate: 8.7, label: '8.70 %', detail: 'México, agosto de 2022' },
        ],
        initialRate: 'sep-2026',
        years: { max: 10, initial: 1 },
        insight:
          'Tu billete sigue siendo de $100, pero con los años compra menos: pierde ==poder de compra==. Para que tus ahorros no lo pierdan, tienen que crecer más que los precios. Por eso los bancos informan la **GAT real** de sus cuentas: lo que gana tu ahorro después de descontar la inflación esperada. Si es negativa, tu ahorro pierde poder de compra.',
      },
      sources: [sources.inflationSep2026, sources.inflationAug2022, sources.inflationTarget, sources.gat],
      fictional: 'Los precios de la canasta son de ejemplo; las inflaciones son reales.',
    },
    {
      kind: 'quiz',
      title: 'Comprueba lo que aprendiste',
      questions: [
        {
          kind: 'choice',
          id: 'que-es',
          prompt: '¿Qué es la inflación?',
          options: [
            {
              id: 'un-producto',
              label: 'Que sube el precio de un producto',
              correct: false,
              feedback:
                'Un producto puede subir por muchas razones. La inflación es cuando suben, en promedio, casi todos los precios.',
            },
            {
              id: 'general',
              label: 'El aumento general y sostenido de los precios',
              correct: true,
              feedback: 'Correcto: no es un solo precio, sino el promedio de muchos, y se mide mes con mes.',
            },
            {
              id: 'vale-mas',
              label: 'Que el dinero vale más',
              correct: false,
              feedback: 'Es al revés: con inflación, el mismo dinero compra menos.',
            },
          ],
        },
        {
          kind: 'number',
          id: 'cine',
          prompt: 'Un boleto de cine cuesta **$80**. Si los precios suben **10 %** en un año, ¿cuánto costará?',
          answer: 88,
          unit: 'pesos',
          explanation: 'El 10 % de $80 son $8: $80 + $8 = **$88**.',
        },
        {
          kind: 'choice',
          id: 'alcancia',
          prompt:
            'Guardaste **$1,000** en tu alcancía durante un año y la inflación fue de **4 %**. ¿Qué pasó con tu dinero?',
          options: [
            {
              id: 'compran-menos',
              label: 'Sigues teniendo $1,000, pero compran menos que hace un año',
              correct: true,
              feedback:
                'Exacto: lo que costaba $1,000 ahora cuesta $1,040. Tus billetes no cambian; su poder de compra, sí.',
            },
            {
              id: 'menos-dinero',
              label: 'Ahora tienes $960',
              correct: false,
              feedback: 'Tus billetes siguen sumando $1,000. Lo que baja es lo que puedes comprar con ellos.',
            },
            {
              id: 'nada',
              label: 'Nada: en la alcancía tu dinero está a salvo de la inflación',
              correct: false,
              feedback: 'Está a salvo de gastarse, pero no de que suban los precios.',
            },
          ],
        },
        {
          kind: 'choice',
          id: 'le-gana',
          prompt: 'Una cuenta paga **2 %** al año y se espera una inflación de **4 %**. ¿Qué pasa con lo que ahorras ahí?',
          options: [
            {
              id: 'gana',
              label: 'Gana poder de compra, porque recibe intereses',
              correct: false,
              feedback: 'Recibe intereses, pero los precios suben más rápido: su GAT real sería negativa.',
            },
            {
              id: 'pierde',
              label: 'Pierde poder de compra: los precios suben más de lo que gana',
              correct: true,
              feedback: 'Correcto. Para que tu ahorro no pierda, busca una cuenta con GAT real positiva.',
            },
            {
              id: 'empata',
              label: 'Nada: lo que gana compensa justo lo que suben los precios',
              correct: false,
              feedback: 'Para compensar, tendría que ganar al menos 4 %, lo mismo que suben los precios.',
            },
          ],
        },
      ],
    },
  ],
  summary: [
    'La inflación es el aumento general de los precios: tu dinero no cambia, pero compra menos.',
    'En México la mide el INEGI, y el Banco de México busca que se mantenga cerca de 3 % al año.',
    'Para que tus ahorros no pierdan poder de compra, tienen que crecer más que los precios: compara la GAT real.',
  ],
}

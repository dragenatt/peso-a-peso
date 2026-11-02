import type { Source } from './types'

/**
 * Fuentes oficiales de las cifras reales de México que usan las lecciones.
 * Si una cifra se actualiza, cambia aquí su fecha y revisa los textos que la mencionan.
 */
export const sources = {
  inflationSep2026: {
    label: 'INEGI, Índice Nacional de Precios al Consumidor, septiembre de 2026',
    url: 'https://www.inegi.org.mx/app/saladeprensa/noticia/11265',
    date: 'publicado el 8 de octubre de 2026',
  },
  inflationAug2022: {
    label: 'INEGI, Índice Nacional de Precios al Consumidor, agosto de 2022 (comunicado 500/22)',
    url: 'https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2022/inpc_2q/inpc_2q2022_09.pdf',
    date: 'publicado el 8 de septiembre de 2022',
  },
  inflationTarget: {
    label: 'Banco de México, «Cuidando el valor del dinero», Banxico Educa',
    url: 'https://educa.banxico.org.mx/recursos/videos/video--cuidando-valor-del-d.html',
    date: 'consultado el 1 de noviembre de 2026',
  },
  gat: {
    label: 'Banco de México, Calculadora de la Ganancia Anual Total (GAT)',
    url: 'https://www.banxico.org.mx/waGAT/',
    date: 'consultado el 1 de noviembre de 2026',
  },
  cat: {
    label: 'Banco de México, Calculadora del Costo Anual Total (CAT)',
    url: 'https://www.banxico.org.mx/CAT/',
    date: 'consultado el 1 de noviembre de 2026',
  },
  depositInsurance: {
    label: 'CONDUSEF, «Tus ahorros están a salvo», revista Proteja su Dinero',
    url: 'https://revista.condusef.gob.mx/usuario-inteligente/tu-bolsillo/2024/09/ipab/',
    date: 'publicado el 1 de septiembre de 2024',
  },
  minorsAccounts: {
    label: 'CONDUSEF, «Cuentas de ahorro para menores», revista Proteja su Dinero',
    url: 'https://revista.condusef.gob.mx/usuario-inteligente/mito-o-verdad/2023/04/cuentas-de-ahorro-para-menores/',
    date: 'publicado el 1 de abril de 2023',
  },
} satisfies Record<string, Source>

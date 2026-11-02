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
  unitPrice: {
    label: 'PROFECO, «Útiles escolares», sección «Cálculo por unidad de medida»',
    url: 'https://www.gob.mx/profeco/es/articulos/utiles-escolares',
    date: 'publicado el 29 de julio de 2016',
  },
  displayedPrice: {
    label: 'PROFECO, «Verificadores de precios en establecimientos comerciales»',
    url: 'https://www.gob.mx/profeco/documentos/verificadores-de-precios-en-establecimientos-comerciales',
    date: 'publicado el 13 de junio de 2011',
  },
  consumerRights: {
    label: 'PROFECO, «Profeco conmemora el Día Mundial de los Derechos del Consumidor»',
    url: 'https://www.gob.mx/profeco/prensa/profeco-conmemora-el-dia-mundial-de-los-derechos-del-consumidor-conoces-tus-derechos',
    date: 'publicado el 15 de marzo de 2025',
  },
  promotions: {
    label: 'PROFECO, «Oferta y promoción: Revista del Consumidor explica sus diferencias previo al Buen Fin»',
    url: 'https://www.gob.mx/profeco/prensa/oferta-y-promocion-revista-del-consumidor-explica-sus-diferencias-previo-al-buen-fin',
    date: 'publicado el 8 de noviembre de 2025',
  },
  investing: {
    label: 'CONDUSEF, «Inversión», Educa tu cartera',
    url: 'https://webappsos.condusef.gob.mx/EducaTuCartera/inversion.html',
    date: 'consultado el 2 de noviembre de 2026',
  },
  investmentMyths: {
    label: 'CONDUSEF, «Mitos alrededor de las inversiones»',
    url: 'https://www.gob.mx/condusef/articulos/mitos-alrededor-de-las-inversiones',
    date: 'publicado el 15 de marzo de 2019',
  },
} satisfies Record<string, Source>

# Peso a Peso · Plan del MVP

> Nombre provisional. Se cambia en un solo lugar: `src/config/app.ts` y el `<title>` de `index.html`.

Aplicación educativa de finanzas personales para estudiantes mexicanos, empezando por secundaria. Inspirada en InvesTracker, pero con otro propósito: no simular portafolios, sino enseñar desde cero cómo funciona el dinero, a través de decisiones.

**Filosofía:** aprender → comprender → practicar → aplicar.

---

## 1. Principios de diseño

1. **Cada elemento justifica su lugar.** Si una tarjeta, cifra o gráfica no ayuda a entender o a decidir, no va.
2. **Poca información, bien explicada.** Una idea por pantalla, con su gráfica. Párrafos de dos o tres líneas, con topes de palabras que vigila la prueba de contenido.
3. **Primero la situación, después la definición** («Aprende con situaciones reales»).
4. **Se aprende haciendo.** Cada lección tiene una actividad que reacciona a lo que el estudiante decide.
5. **Retroalimentación que explica**, no solo calificación: por qué está bien o mal cada respuesta.
6. **Sin competencia.** Hay progreso visible, pero no puntos, rachas, insignias ni rankings.
7. **Profesional sin ser infantil.** Lenguaje cercano, español de México, pesos mexicanos, rigor adaptado a la edad.
8. **Nada falso.** Ningún botón sin función, ninguna pantalla de relleno. Lo que no existe todavía se marca como «En preparación» y no se puede pulsar.

## 2. Modelo didáctico

Cada lección es una secuencia corta (6 a 9 minutos) de pantallas. Integra la metodología pedida con «Aprende con situaciones reales» y con la técnica *predice, observa, explica* que ya funcionó en el Laboratorio de InvesTracker.

| # | Pantalla | Qué hace | Paso de la metodología |
|---|---|---|---|
| 1 | **Situación** | Un caso cotidiano que plantea un problema y una pregunta: «¿qué crees que pasará?». El estudiante elige una predicción. | Situación real + introducción |
| 2 | **La idea** | El concepto en palabras sencillas y una gráfica que lo explica de un vistazo (barras, billete, flujo, rangos o grupos). | Introducción |
| 3 | **En tu vida** | Un ejemplo resuelto con números y situaciones conocidas. | Ejemplo cotidiano |
| 4 | **Pruébalo** | Actividad interactiva: mover valores, clasificar, decidir. Al terminar aparece **¿Qué pasó?**: la explicación de *su* resultado y la comparación con su predicción. | Interacción + explicación del resultado |
| 5 | **Comprueba** | 3 o 4 preguntas de al menos dos tipos: opción múltiple (a veces con una gráfica que leer), número, verdadero o falso, ordenar, unir parejas y completar. Todo se hace tocando. Cada respuesta recibe una explicación inmediata, acierte o no. | Ejercicio + retroalimentación |
| 6 | **Lo que aprendiste** | Resumen en tres ideas, repaso de errores con su explicación y el siguiente paso. | Retroalimentación |

Por qué en este orden:

- **La situación primero** crea la necesidad de saber; la definición llega cuando ya hay una pregunta que responder.
- **Predecir antes de ver** convierte el resultado en algo que se recuerda (predict-observe-explain).
- **Ejemplo resuelto antes de la actividad** baja la carga cognitiva del principiante (efecto del ejemplo resuelto, Sweller).
- **Retroalimentación inmediata y explicada**: en principiantes funciona mejor que una calificación al final.
- **Una idea por pantalla** (principio de segmentación, Mayer).

## 3. Pantallas indispensables

Solo cinco pantallas y un panel.

| Pantalla | Ruta | Contenido |
|---|---|---|
| **Inicio** | `/` | Saludo breve · la lección para continuar (destacada) · avance de la unidad · acceso a Aprender y a Practicar. Nada más. |
| **Aprender** | `/aprender` | Catálogo del Nivel 1 por unidades, con la ruta de lecciones (hecha, en curso, pendiente). Las unidades futuras aparecen como «En preparación». |
| **Lección** | `/aprender/:leccionId` | Reproductor a pantalla completa, sin menú, con barra de progreso discreta, *Atrás* y *Continuar*. Guarda el paso para retomar. |
| **Practicar** | `/practicar` | Retos con situaciones reales, separados de las lecciones. |
| **Reto** | `/practicar/:retoId` | Simulador guiado con objetivos que se marcan en vivo y revisión explicada. |
| *Panel de perfil* | (diálogo) | Nombre opcional y «Borrar mi progreso» (útil en computadoras compartidas de la escuela). |

Además: pantalla de «No encontrado» para rutas inexistentes.

## 4. Flujo de navegación

```
                      ┌──────────────────────────────┐
                      │            INICIO            │
                      │  «Continúa: Ingresos y…»  ───┼──────────────┐
                      └───────┬──────────────┬───────┘              │
                              │              │                      │
                    ┌─────────▼───┐   ┌──────▼───────┐              │
                    │  APRENDER   │   │  PRACTICAR   │              │
                    │ (catálogo)  │   │   (retos)    │              │
                    └──────┬──────┘   └──────┬───────┘              │
                           │                 │                      │
               ┌───────────▼──────────┐ ┌────▼─────────────┐        │
               │       LECCIÓN        │ │       RETO       │        │
               │ Situación → Idea →   │ │ Situación →      │        │
               │ Ejemplo → Pruébalo → │ │ Simulador →      │◄───────┘
               │ Comprueba → Cierre   │ │ Revisión         │ (o lección)
               └───────────┬──────────┘ └────┬─────────────┘
                           │                 │
             Siguiente lección · Repetir   Otro reto · Volver
```

- **Menú principal con tres secciones:** Inicio, Aprender, Practicar. En celular va abajo (al alcance del pulgar); en tableta y computadora, a la izquierda.
- **Lecciones y retos ocultan el menú** para que el estudiante se concentre. La ✕ regresa a donde estaba, y el avance queda guardado.
- **Nada se bloquea artificialmente.** Hay un orden recomendado, pero cualquier lección disponible se puede abrir o repetir.
- El botón *Atrás* del navegador funciona en todas las pantallas.

## 5. Contenido del MVP

### Nivel 1 · Fundamentos financieros (secundaria)

| Unidad | Lecciones | Estado |
|---|---|---|
| **1 · El dinero y tú** | ¿Qué es el dinero? · Necesidades y deseos · Ingresos y gastos · ¿Qué es el ahorro? · Tu primer presupuesto | **Completa en el MVP** |
| **2 · El dinero en el mundo** | ¿Qué son los bancos? · Introducción a los intereses · Conceptos básicos de inflación | **Completa** |
| **3 · Decidir con cabeza** | Consumo responsable · Introducción al riesgo y las inversiones | **Completa** |

Niveles 2 (preparatoria) y 3 (universidad) quedan en la hoja de ruta; la estructura de datos ya los admite.

### Unidad 1 · Detalle

| Lección | Situación | Actividad (Pruébalo) | Idea clave |
|---|---|---|---|
| ¿Qué es el dinero? | Un mundo sin dinero: tienes tortas y quieres audífonos | **Trueque:** consigue los audífonos con intercambios; después, págalos con dinero | Medio de intercambio, unidad de medida, reserva de valor |
| Necesidades y deseos | Diego gana $300 y tiene una lista larga | **Clasificar** compras con precio en necesidad o deseo; ver qué alcanza | Primero necesidades; un mismo producto puede ser una u otra cosa |
| Ingresos y gastos | Valeria se queda con $15 el viernes sin «comprar nada caro» | **Semana de movimientos:** marca los gastos que pudo evitar y mira cómo cambia su saldo día a día | Saldo = ingresos − gastos; gastos hormiga |
| ¿Qué es el ahorro? | Sofía quiere audífonos de $600 | **Meta de ahorro:** elige cuánto apartar por semana y mira cuándo llegas, sin descuidar lo necesario | Meta + plan + constancia; ahorra primero |
| Tu primer presupuesto | Tienes $200 para la semana | **Simulador de presupuesto:** reparte entre comida, transporte, gustos y ahorro | Cada peso con destino; costo de oportunidad |

### Unidad 2 · Detalle

| Lección | Situación | Actividad (Pruébalo) | Idea clave |
|---|---|---|---|
| ¿Qué son los bancos? | Emiliano guarda $1,800 en una caja de zapatos: «¿y si el banco usa mi dinero?» | **Dirige el banco de tu colonia:** decide cuánto prestar de $10,000; si prestas poco, pierdes; si prestas todo, no pagas los retiros | Guarda, presta y mueve dinero; gana con la diferencia de intereses; comisiones; IPAB |
| Introducción a los intereses | Ximena guarda $2,000 tres años: ¿alcancía o cuenta al 10 % (de ejemplo)? | **Alcancía contra cuenta:** mueve los años y mira crecer el interés simple | Interés = capital × tasa × tiempo; tasa mensual contra anual; CAT |
| Conceptos básicos de inflación | Renata juntó $500 para unos tenis que ya cuestan $540 | **¿Cuánto compran tus $100?:** elige una inflación real (meta de Banxico, sept. 2026, ago. 2022) y mueve los años | Inflación y poder de compra; INEGI la mide; meta de 3 %; GAT real |

### Unidad 3 · Detalle

| Lección | Situación | Actividad (Pruébalo) | Idea clave |
|---|---|---|---|
| Consumo responsable | Fernanda toma un yogur por semana y hoy hay 3×2: ¿le conviene? | **¿Cuál conviene?:** cuatro compras (dos tamaños y dos 3×2); al revisar, el precio por unidad y lo que sobra salen de la cuenta | Precio por unidad = precio ÷ cantidad; una promoción solo ahorra si aprovechas lo que compras; el precio exhibido se respeta (PROFECO) |
| Introducción al riesgo y las inversiones | A Iker le dicen que meta sus $5,000 en una inversión que ganó 30 % el año pasado | **Reparte los ahorros de Iker:** mueve dinero de la cuenta a inversiones de riesgo medio y alto, y mira cuánto tendría tras un año bueno, uno normal y uno malo | Invertir sin garantía; a mayor rendimiento esperado, mayor riesgo; diversificar; nadie garantiza ganancias altas; el IPAB no cubre inversiones |

### Practicar · Retos con situaciones reales

Los tres usan el mismo simulador de presupuesto con datos distintos:

1. **Tu semana con $200:** cubrir lo necesario, ahorrar y no dejar pesos sin destino.
2. **La salida del sábado:** organizar $350 para el cumpleaños de un amigo, con dinero para imprevistos.
3. **Audífonos en 8 semanas:** llegar a una meta de $600 con $250 semanales sin descuidar lo necesario.

Los precios son ejemplos verosímiles para una situación ficticia, no datos oficiales. Las cifras reales de México (inflación, tasas, comisiones) se toman de INEGI, Banxico o CONDUSEF, y los derechos del consumidor, de PROFECO; se registran en `src/content/fuentes.ts` y cada pantalla las cita al pie con liga y fecha. Cuando una tasa o un rendimiento son inventados para hacer cuentas, la pantalla lo avisa. La prueba de contenido exige una de las dos cosas en cada pantalla con un porcentaje. Es contenido educativo: no recomienda productos, marcas ni instituciones financieras.

## 6. Arquitectura técnica

### Stack

| Pieza | Elección | Por qué |
|---|---|---|
| Interfaz | React 19 + TypeScript + Vite 8 | Lo propuesto; arranque y recarga instantáneos, tipado para el contenido. |
| Rutas | React Router 8 | Enlaces directos a cada lección, botón *Atrás* del navegador y espacio para crecer. |
| Estilos | CSS Modules + variables CSS (tokens) | Cero dependencias, estilos aislados por componente y un solo archivo de diseño (`tokens.css`) para colores, tipografía y espacios. |
| Íconos | lucide-react | Un solo estilo de íconos; solo se empaquetan los que se usan. |
| Gráficas | SVG propio | Son gráficas pequeñas y específicas; una librería pesaría más que todo lo demás. |
| Tipografía | Lexend (títulos) y Atkinson Hyperlegible Next (texto), instaladas localmente | Las dos se diseñaron para la legibilidad; Atkinson distingue bien 0/O y 1/l/I, clave en cantidades de dinero. Funcionan sin internet. |
| Progreso | `localStorage` detrás de una interfaz `ProgressStore` | Sin cuentas ni servidor. Para pasar a base de datos se cambia la implementación, no los componentes. |
| Pruebas | Vitest | Lógica financiera y de evaluación con casos calculados a mano, más una revisión automática de la integridad del contenido. |

Sin servidor, sin registro, sin servicios de pago, sin CDN: una vez instaladas las dependencias, funciona sin conexión.

### Estructura de carpetas

```
src/
├── app/                  Enrutador y marco de la app (menú, diseño general)
├── pages/                Una carpeta por pantalla: Inicio, Aprender, Leccion, Practicar, Reto
├── content/              EL CONTENIDO, separado del código de la interfaz
│   ├── types.ts          Tipos de niveles, unidades, lecciones, pasos, preguntas y retos
│   ├── curriculum.ts     Índice del plan de estudios
│   ├── nivel-1/          Una lección por archivo
│   └── practica/         Retos de práctica
├── features/
│   ├── lesson/           Reproductor de lecciones y un componente por tipo de paso
│   ├── quiz/             Preguntas y su evaluación
│   ├── activities/       Actividades interactivas reutilizables (trueque, clasificar, semana, meta, presupuesto, banco, intereses, inflación, ¿cuál conviene?, riesgo)
│   ├── visuals/          Gráficas de «La idea»: barras, billete, flujo, rangos y grupos
│   └── progress/         Estado del progreso, selectores y almacenamiento
├── lib/                  Lógica pura sin React: dinero, presupuesto, ahorro, saldo
├── ui/                   Componentes base: botón, barra de progreso, deslizador, diálogo…
└── styles/               tokens.css (diseño) y base.css
```

### Modelo de contenido

Las lecciones son datos, no pantallas programadas una por una. Una lección es una lista de pasos tipados:

```ts
type Step =
  | { kind: 'situation'; title; body; character?; prediction? }
  | { kind: 'idea'; title; body; visual?; points?; formula?; keyTerm? }
  | { kind: 'example'; title; intro; rows? | items?; takeaway }
  | { kind: 'activity'; title; instructions; activity: ActivityConfig }
  | { kind: 'quiz'; title; questions: Question[] }
```

- `ActivityConfig` dice qué actividad usar y con qué datos (`barter`, `sort`, `ledger`, `savings-goal`, `budget`, `bank`, `interest`, `inflation`, `compare`, `risk`). Agregar una lección nueva con una actividad existente no requiere código de interfaz.
- Los pasos con cifras llevan `sources` (fuentes oficiales con liga y fecha) o `fictional` (aviso de cifra de ejemplo); se muestran al pie de la pantalla.
- `Question` admite opción múltiple (con gráfica opcional), respuesta numérica, verdadero o falso, ordenar pasos, unir parejas y completar con fichas; cada opción o pregunta trae su explicación. Ordenar y unir parejas se muestran revueltos con un orden fijo por pregunta, nunca el correcto.
- Formato ligero (desde el 2 de noviembre de 2026; diseño en `docs/superpowers/specs/`): la prueba de contenido limita las palabras de cada pantalla (75 en la situación; 70 en la idea y en el ejemplo; 35 en las instrucciones y 60 en la explicación de la actividad; 35 por pregunta, 15 por opción y 30 por explicación), exige una gráfica en «La idea» y dos tipos de pregunta o más en «Comprueba».
- La pantalla de cierre se genera con el resumen de la lección y las respuestas del estudiante.
- Una prueba automática revisa que cada lección tenga sus pasos, que cada pregunta tenga una sola respuesta correcta y explicaciones, y que cada reto tenga criterios alcanzables.

### Progreso

```ts
interface ProgressState {
  version: 1
  profile: { name: string | null }
  lessons: Record<LessonId, { status; stepIndex; attempts; bestScore; lastScore; completedAt; updatedAt }>
  practice: Record<ChallengeId, { completed; attempts; completedAt; updatedAt }>
  lastActivity: { type: 'lesson' | 'practice'; id; at } | null
}
```

- Un `useReducer` con acciones explícitas (`lessonStepReached`, `lessonCompleted`, `practiceAttempted`, `profileUpdated`, `progressReset`).
- `ProgressStore` (`load` / `save` / `clear`) con versión de esquema: si el formato cambia, se migra o se reinicia sin romper la app. Si el navegador bloquea el almacenamiento, la app sigue funcionando en memoria.
- **Preparado para crecer:** cuentas de usuario y base de datos = otra implementación de `ProgressStore` (por ejemplo, Supabase) más sincronización. Los componentes no cambian.

### Accesibilidad

AA como mínimo: contraste, foco visible, navegación con teclado, objetivos táctiles de 44 px, etiquetas en deslizadores (`aria-valuetext` en pesos), resultados dinámicos anunciados (`aria-live`), el color nunca es la única señal (íconos y texto en aciertos y errores) y `prefers-reduced-motion` respetado. Clasificar se hace tocando botones, no arrastrando.

## 7. Decisiones técnicas importantes

- **CSS Modules y no Tailwind:** el proyecto no necesita un framework de utilidades para un sistema de diseño pequeño; los tokens en CSS dan consistencia sin dependencias y el CSS por componente se lee fácil.
- **Sin librería de estado ni de gráficas:** el estado global es solo el progreso (Context + reducer) y las gráficas son tres variantes simples en SVG.
- **El simulador impide gastar más de lo que tienes:** cada deslizador se detiene cuando ya no queda dinero y lo dice. Así se aprende el costo de oportunidad: para subir una categoría hay que bajar otra.
- **Lecciones abiertas, no encadenadas:** el orden se recomienda, pero no se impone; un docente puede llevar al grupo directo a un tema.
- **Puntaje como información, no como premio:** se muestra «3 de 4» para orientar el repaso. Completar una lección no depende de aprobar.

## 8. Etapas de desarrollo

| Etapa | Entrega |
|---|---|
| 0 · Base | Proyecto Vite + TS, dependencias mínimas, este plan |
| 1 · Diseño y navegación | Tokens, componentes base, menú adaptable, rutas y pantallas con datos reales |
| 2 · Motor de lecciones | Tipos de contenido, reproductor, pasos, preguntas, cierre y progreso local |
| 3 · Unidad 1 | Las 5 lecciones con sus actividades |
| 4 · Práctica | Simulador de presupuesto en modo reto y los 3 retos |
| 5 · Verificación | Pruebas de lógica y contenido, revisión en navegador a 375 px y en escritorio, accesibilidad |

### Después del MVP (en orden sugerido)

El Nivel 1 ya está completo: unidades 1, 2 y 3, con datos citados de INEGI, Banxico, CONDUSEF y PROFECO.

1. Funcionamiento sin conexión instalable (PWA con service worker).
2. Modo docente: códigos de grupo y avance del grupo, con cuentas y base de datos.
3. Niveles 2 y 3, reutilizando el motor y sumando actividades (interés compuesto, tarjetas de crédito).
4. Medición del aprendizaje (prueba antes y después) con consentimiento, como en InvesTracker.
5. Publicación web.

## 9. Fuera del MVP, a propósito

Puntos, rachas, insignias y rankings · notificaciones · cuentas y registro · modo oscuro · sonido · tutor con IA · datos de mercado en vivo. Algunas pueden llegar después si aportan al aprendizaje; ninguna es necesaria para enseñar la Unidad 1.

## 10. Criterio de terminado del MVP

- Las 5 lecciones de la Unidad 1 se pueden completar de principio a fin, en celular y en computadora.
- Cada actividad reacciona a las decisiones y explica el resultado.
- Las preguntas explican aciertos y errores; el cierre repasa los errores.
- El progreso se guarda, se retoma y se puede borrar.
- Los 3 retos de práctica funcionan con objetivos verificables.
- `npm run build`, `npm run lint` y `npm test` pasan sin errores.
- Ningún botón sin función ni pantalla de relleno.

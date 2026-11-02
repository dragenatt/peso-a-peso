# Lecciones visuales: motor y piloto · Plan de implementación

> **Para quien lo ejecute:** se ejecuta en esta misma sesión, tarea por tarea (superpowers:executing-plans). Los pasos usan casillas (`- [ ]`). Sin commits: Angello los pide aparte.

**Objetivo:** cuatro tipos de pregunta nuevos (verdadero o falso, ordenar, unir parejas, completar), la base de las gráficas de «La idea» con `groups` y `flow`, y la lección piloto «¿Qué es el dinero?» reescrita con menos texto.

**Arquitectura:** las preguntas y gráficas siguen siendo datos en `src/content`. La lógica de calificar, saber si una respuesta está completa, describirla y revolver es pura y vive en `src/features/quiz/` con pruebas. Cada tipo de pregunta tiene su componente de entrada; cada tipo de gráfica, el suyo, elegido por un despachador como `ActivityRenderer`.

**Stack:** React 19, TypeScript 7, Vite 8, CSS Modules con tokens, Vitest 5, lucide-react, oxlint.

**Diseño:** [docs/superpowers/specs/2026-11-02-lecciones-visuales-design.md](../specs/2026-11-02-lecciones-visuales-design.md)

---

## Mapa de archivos

| Archivo | Qué hace |
|---|---|
| `src/content/types.ts` | Tipos `TrueFalseQuestion`, `OrderQuestion`, `MatchQuestion`, `FillQuestion`; `visual?` en `ChoiceQuestion` e `IdeaStep`; `Visual`, `GroupsVisual`, `FlowVisual`, `VisualIcon` |
| `src/features/quiz/shuffle.ts` (+ prueba) | `shuffled(items, seed)`: orden fijo por semilla, nunca el original si hay 2 o más |
| `src/features/quiz/grading.ts` (+ prueba) | `gradeTrueFalse`, `gradeOrder`, `gradeMatch`, `gradeFill` y el despachador `gradeAnswer` |
| `src/features/quiz/answers.ts` (+ prueba nueva) | `Answer`, `emptyAnswer`, `isComplete`, `describeAnswer`; `answerText` para los tipos nuevos |
| `src/features/quiz/inputs/*.tsx` + `inputs.module.css` | `TrueFalseInput`, `OrderInput`, `MatchInput`, `FillInput` |
| `src/features/quiz/QuestionView.tsx` | Elige la entrada por tipo; gráfica arriba de las opciones |
| `src/features/lesson/steps/QuizView.tsx` | Guarda una `Answer` en lugar de un texto |
| `src/features/visuals/*` | `VisualView`, `GroupsVisualView`, `FlowVisualView`, `VisualIcon`, `visuals.module.css` |
| `src/features/lesson/steps/IdeaView.tsx` | Muestra `step.visual` después del texto |
| `src/content/nivel-1/unidad-1/que-es-el-dinero.ts` | Piloto reescrito |
| `src/content/content.test.ts` | Integridad de los tipos nuevos, topes de palabras de las lecciones convertidas, cifras del piloto |

## Chunk 1: Lógica de las preguntas

### Task 1: Tipos

- [ ] En `src/content/types.ts`, ampliar `Question` y agregar:

```ts
export type Question = ChoiceQuestion | NumberQuestion | TrueFalseQuestion | OrderQuestion | MatchQuestion | FillQuestion

/** Una afirmación: ¿verdadera o falsa? */
export interface TrueFalseQuestion { kind: 'truefalse'; id: string; prompt: string; answer: boolean; explanation: string }

/** Pasos para tocar en orden: se escriben en el orden correcto y se muestran revueltos. */
export interface OrderQuestion { kind: 'order'; id: string; prompt: string; items: { id: string; label: string }[]; explanation: string }

/** Parejas para unir: la columna de la derecha se muestra revuelta. */
export interface MatchQuestion { kind: 'match'; id: string; prompt: string; pairs: { id: string; left: string; right: string }[]; explanation: string }

/** Una frase con huecos (___) que se completa con fichas. */
export interface FillQuestion { kind: 'fill'; id: string; prompt: string; sentence: string; answers: string[]; distractors: string[]; explanation: string }
```

### Task 2: Revolver con orden fijo (pruebas primero)

- [ ] `src/features/quiz/shuffle.test.ts`: la misma semilla da el mismo orden; el resultado es una permutación; con 2 o más elementos nunca queda en el orden original (varias semillas); con 2 queda invertido; con 0 o 1 no cambia.
- [ ] Correr `npx vitest run src/features/quiz/shuffle.test.ts`: falla porque no existe el módulo.
- [ ] `shuffle.ts`: hash de la semilla → generador mulberry32 → Fisher-Yates; si sale el orden original, rotar uno.
- [ ] Correr la prueba: pasa.

### Task 3: Calificar los tipos nuevos (pruebas primero)

- [ ] En `grading.test.ts`, casos a mano:
  - `gradeTrueFalse` (respuesta `true`): `true` acierta, `false` no; la retroalimentación es la explicación.
  - `gradeOrder` (`sara`, `tono`, `lucia`): el orden exacto acierta; con dos intercambiados o incompleto, no.
  - `gradeMatch` (intercambio, medida, reserva): todas con su pareja acierta; dos cruzadas o una sin pareja, no.
  - `gradeFill` («Interés = ___ × ___ × tiempo», `capital`, `tasa`): en orden acierta; al revés o con un hueco vacío, no.
  - `gradeAnswer` despacha por tipo y devuelve `null` si la cantidad escrita no se entiende.
- [ ] Correr: fallan porque no existen.
- [ ] Implementar en `grading.ts`. Correr: pasan.

### Task 4: Respuestas en curso y cómo se describen (pruebas primero)

- [ ] `answers.test.ts`: `emptyAnswer` por tipo; `isComplete` (opción elegida, número escrito, verdadero o falso elegido, todos los pasos puestos, todas las parejas, todos los huecos); `describeAnswer` («Verdadero», «1. … ; 2. …», «izquierda: derecha; …», la frase completa); `answerText` de los tipos nuevos describe la respuesta correcta.
- [ ] Correr: fallan. Implementar en `answers.ts`. Correr: pasan.

## Chunk 2: Interfaz de las preguntas

### Task 5: Entradas

- [ ] `inputs/TrueFalseInput.tsx`: dos botones grandes con `aria-pressed`; al calificar, palomita en la correcta y tache en la elegida si falló.
- [ ] `inputs/OrderInput.tsx`: casillas numeradas «Tu orden» y debajo las fichas revueltas (`shuffled(items, question.id)`); tocar una ficha la pone en la siguiente casilla; tocar una casilla la quita; al calificar, cada casilla con palomita o tache.
- [ ] `inputs/MatchInput.tsx`: izquierda en su orden, derecha revuelta; tocar izquierda y luego derecha forma la pareja con un número visible en las dos; tocar una pareja la deshace; al calificar, cada fila con palomita o tache.
- [ ] `inputs/FillInput.tsx`: la frase con huecos como botones y un banco de fichas revuelto (respuestas y distractores); tocar una ficha llena el primer hueco vacío; tocar un hueco lleno lo vacía; al calificar, cada hueco con palomita o tache.
- [ ] `inputs.module.css`: mismos tokens que las opciones actuales (44 px de alto mínimo, foco visible, estados con ícono y texto).

### Task 6: Integración

- [ ] `QuestionView`: elegir la entrada por tipo; `visual` arriba de las opciones de `choice`; título del aviso de error «No exactamente» con «La respuesta correcta es: …» para los tipos nuevos; entrada con animación corta.
- [ ] `QuizView`: estado `Answer` (`emptyAnswer` al cambiar de pregunta); «Comprobar» activo solo si `isComplete`; pista por tipo («Elige verdadero o falso.», «Toca los pasos en orden.», «Une cada pareja.», «Toca las fichas para completar.»); `response` con `describeAnswer`.
- [ ] `ClosingView`: ya usa `prompt` y `explanation`; comprobar que muestre bien los tipos nuevos.

## Chunk 3: Gráficas de «La idea»

### Task 7: Base y dos tipos

- [ ] Tipos: `VisualIcon` (lista cerrada de lucide), `GroupsVisual` (`title`, `groups[]` con `label` e `items[]` de `label` e `icon`), `FlowVisual` (`title`, `rows[]` con `label?` y `steps[]` de `label`, `icon` y `via?`, el texto de la flecha que llega a ese paso). `Visual = GroupsVisual | FlowVisual`.
- [ ] `VisualIcon.tsx`, `GroupsVisualView.tsx` (tarjetas con ícono grande, nombre y ejemplo; en fila en escritorio y apiladas en teléfono), `FlowVisualView.tsx` (pasos con flecha y su texto; en teléfono la fila se acomoda sin desbordar), `VisualView.tsx` (despachador). Cada una en un `figure` con su título visible y una descripción completa para lectores de pantalla.
- [ ] `IdeaView` muestra `step.visual` después del texto.

## Chunk 4: Piloto y verificación

### Task 8: Pruebas de contenido (antes del contenido)

- [ ] Integridad por tipo nuevo en todas las lecciones: `truefalse` con explicación; `order` con 3 o más pasos de id y texto únicos; `match` con 3 o más parejas de id, izquierda y derecha únicos; `fill` con tantos huecos como respuestas, sin repetir fichas y sin respuestas entre los distractores.
- [ ] Lecciones convertidas (por ahora solo `que-es-el-dinero`): topes de palabras del diseño; «La idea» con gráfica; «Comprueba» con dos tipos o más.
- [ ] Piloto: los pasos de la pregunta `order` son los de `shortestTradePath` (Sara, Toño, Lucía); la fila «Con trueque» de la gráfica `flow` repite esa cadena y la fila «Con dinero» paga `formatMoney(price)`.
- [ ] Correr: fallan (el piloto todavía no está convertido).

### Task 9: Piloto «¿Qué es el dinero?»

- [ ] Situación de unas 50 palabras; «La idea» con 2 frases y la gráfica `groups` de las tres funciones (pagar el camión, comparar precios, guardar para después); «En tu vida» de unas 55; instrucciones de 18 y explicación de la actividad de unas 35.
- [ ] «Comprueba»: `match` (situación ↔ función), `order` (la cadena de trueques), `choice` con la gráfica `flow` (trueque contra dinero) y `truefalse` (una transferencia también es dinero).
- [ ] Correr `npm test`: todo pasa.

### Task 10: Verificación

- [ ] `npm test`, `npm run lint`, `npm run build`.
- [ ] Recorrido del piloto en Edge sin interfaz a 375 px y a 1280 px: sin desbordamiento, sin errores de consola, un acierto y un error en cada tipo de pregunta.
- [ ] Capturas en teléfono para Angello.

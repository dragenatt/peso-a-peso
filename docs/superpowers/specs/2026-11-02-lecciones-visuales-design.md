# Lecciones más visuales y ligeras · Diseño

Fecha: 2 de noviembre de 2026. Aprobado por Angello con piloto («Sí, con piloto»); el piloto se aprobó el mismo día («Sí, sigue») y las 10 lecciones quedaron en este formato.

## Por qué

Angello quiere que la app se sienta amigable y visual, «como Duolingo: no te atiborra de información». Hoy una lección promedia unas 770 palabras; las pantallas de «La idea» tienen entre 90 y 190, y las preguntas de «Comprueba» son siempre de opción múltiple o numéricas.

De Duolingo se toma lo breve, lo visual y la respuesta inmediata. **No** se toman puntos, rachas, vidas ni rankings: el plan los deja fuera a propósito.

## Qué cambia (y qué no)

Se conserva el modelo de cinco pasos: `situation` → `idea` → `example` → `activity` → `quiz`, más el cierre. Cambian tres cosas.

### 1. Menos texto, vigilado por una prueba

Topes de palabras visibles (sin contar títulos, fuentes ni avisos de cifras de ejemplo):

| Pantalla | Qué se cuenta | Tope |
|---|---|---|
| Situación | cuerpo, pregunta de predicción y sus opciones | 75 |
| La idea | cuerpo, puntos y término clave | 70 |
| En tu vida | introducción, casos, veredictos y conclusión | 70 |
| Pruébalo | instrucciones · explicación final (`insight`) | 35 · 60 |
| Comprueba | cada enunciado · cada opción · cada explicación | 35 · 15 · 30 |

Lo que se recorta pasa a la gráfica si es un dato o una comparación; si no, se quita. Las fuentes siguen al pie de cada pantalla con cifras reales.

### 2. Una gráfica en cada «La idea»

`IdeaStep` gana `visual?: Visual`. Cinco tipos reutilizables, descritos con datos y dibujados con HTML y CSS (como las gráficas actuales), cada uno con una descripción para lectores de pantalla:

| Tipo | Qué muestra | Datos |
|---|---|---|
| `bars` | Barras horizontales con su cifra; una puede ir resaltada (con texto, no solo color) | `title`, `format` (`money`, `price`, `percent`), `bars[]` (`label`, `value`, `highlight?`), `reference?` |
| `bill` | El billete repartido por categoría, con los colores y el orden validados de `tokens.css` | `title`, `total`, `parts[]` (`category`, `label`, `amount`) |
| `flow` | Una o dos filas de pasos con flechas (trueque contra pago; ahorradores → banco → préstamos) | `rows[]` (`label?`, `steps[]` con `label` e `icon`, `arrows?`) |
| `range` | Rangos del peor al mejor caso, con la raya del cero | `title`, `format`, `rows[]` (`label`, `min`, `max`) |
| `groups` | Grupos de ejemplos con ícono (necesidades y deseos) | `groups[]` (`label`, `items[]` con `label` e `icon`) |

Los íconos salen de una lista cerrada de lucide (`VisualIcon`), como `LessonIcon`. Las cifras de cada gráfica se calculan con `src/lib` en la prueba de contenido.

| Lección | Gráfica en «La idea» |
|---|---|
| ¿Qué es el dinero? | `groups`: las tres funciones, cada una con ícono y ejemplo. La cadena de trueques (`flow`) va en «Comprueba», después de la actividad, para no adelantar la respuesta de la predicción |
| Necesidades y deseos | `groups`: necesidades y deseos, con ejemplos |
| Ingresos y gastos | `bars`: lo que entra, lo que sale y lo que queda |
| ¿Qué es el ahorro? | `bars`: el ahorro semana a semana hasta la meta |
| Tu primer presupuesto | `bill`: $200 repartidos por categoría |
| ¿Qué son los bancos? | `flow`: ahorradores → banco → préstamos |
| Introducción a los intereses | `bars`: $2,000 que crecen año con año |
| Inflación | `bars`: lo que cuesta la misma canasta cada año |
| Consumo responsable | `bars`: precio por unidad de dos presentaciones |
| Riesgo e inversiones | `range`: el peor y el mejor año de cada opción |

### 3. Ejercicios nuevos en «Comprueba»

`Question` suma cuatro tipos y la opción múltiple acepta una gráfica:

- `truefalse`: una afirmación (`prompt`), `answer: boolean`, `explanation`. Dos botones grandes.
- `order`: `items[]` en el orden correcto; se muestran revueltos con un orden fijo por pregunta (nunca el correcto). Se tocan en orden; tocar uno ya puesto lo quita.
- `match`: `pairs[]` (`id`, `left`, `right`). Se toca uno de la izquierda y luego su pareja; cada pareja lleva un número, no solo color.
- `fill`: `sentence` con `___` en cada hueco, `answers[]` en orden y `distractors[]`. Se tocan fichas; tocar un hueco lleno lo vacía.
- `choice` con `visual?`: «lee la gráfica».

Todo se hace tocando, sin arrastrar. «Comprobar» se activa cuando la respuesta está completa. La calificación es de todo o nada; la explicación dice por qué y el cierre muestra la respuesta correcta escrita (por ejemplo, «1. Sara, 2. Toño, 3. Lucía»). Cada lección mezcla al menos dos tipos.

La lógica nueva es pura y va con pruebas primero: calificar cada tipo, saber si una respuesta está completa, describirla para el cierre y revolver con un orden fijo.

### Amigable, sin competir

La retroalimentación entra con una animación corta (la regla global de `prefers-reduced-motion` la apaga). Sin puntos, rachas, vidas ni rankings.

## Pruebas

- Calificación, respuestas completas, descripción y revoltura: pruebas unitarias con casos a mano.
- Contenido: topes de palabras; integridad de cada tipo nuevo (`order` y `match` con 3 o más elementos únicos; los huecos de `fill` coinciden con sus respuestas y las respuestas no se repiten en los distractores; toda explicación tiene texto); cada «La idea» tiene gráfica; cada «Comprueba» mezcla dos tipos o más; el billete respeta el orden de categorías; las cifras de las gráficas salen de `src/lib`.
- Navegador: recorrido completo a 375 px y en escritorio, sin desbordamiento horizontal. El progreso real de `localhost:5180` se respalda antes y se restaura idéntico.

## Fases

1. **Motor:** los cuatro tipos de pregunta, con sus pruebas, y la base de las gráficas con los dos tipos que usa el piloto (`groups` y `flow`).
2. **Piloto:** «¿Qué es el dinero?» con gráfica `groups`, texto recortado y un «Comprueba» con `match`, `order`, opción múltiple con gráfica `flow` y `truefalse`. Capturas en teléfono para que Angello lo vea antes de seguir.
3. **Resto:** `bars`, `bill` y `range` llegan con sus lecciones; luego las otras nueve, unidad por unidad. Al terminar, los topes y las reglas de mezcla aplican a todas.

Sin commit hasta que Angello lo pida.

## Fuera de alcance

Pasos nuevos o lecciones intercaladas (otra opción que se descartó), ilustraciones o mascota, puntos o rachas, modo oscuro.

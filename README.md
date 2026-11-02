# Peso a Peso

Aplicación educativa de finanzas personales para estudiantes mexicanos, empezando por secundaria. Cada lección parte de una situación real, se aprende haciendo y la retroalimentación explica aciertos y errores.

> Nombre provisional. El plan completo (pantallas, flujo, modelo didáctico y arquitectura) está en [docs/PLAN.md](docs/PLAN.md).

## Qué incluye esta versión

- **Inicio** con la lección para continuar, tu avance y acceso a Aprender y Practicar.
- **Aprender**: catálogo del Nivel 1 (secundaria). La Unidad 1, *El dinero y tú*, está completa:
  1. ¿Qué es el dinero? (actividad: trueque)
  2. Necesidades y deseos (actividad: clasificar compras)
  3. Ingresos y gastos (actividad: la semana de Valeria, con saldo por día)
  4. ¿Qué es el ahorro? (actividad: meta de ahorro)
  5. Tu primer presupuesto (actividad: simulador de presupuesto)

  La Unidad 2, *El dinero en el mundo*, también:
  1. ¿Qué son los bancos? (actividad: dirige el banco de tu colonia)
  2. Introducción a los intereses (actividad: alcancía contra cuenta con interés simple)
  3. Conceptos básicos de inflación (actividad: cuánto compran tus $100 cuando suben los precios)

  Las cifras reales de México (inflación, meta de Banxico, seguro del IPAB) vienen de INEGI, Banxico y CONDUSEF, y cada pantalla muestra su fuente con liga y fecha. Las tasas inventadas para hacer cuentas se avisan como ejemplo.
- **Practicar**: tres retos con el simulador de presupuesto y objetivos verificables.
- **Progreso local**: se guarda en el navegador, se retoma donde te quedaste y se puede borrar desde *Tu perfil*. Sin cuentas ni servidor.

## Cómo correrla

Requiere Node 22 o más reciente.

```bash
npm install
```

```bash
npm run dev
```

Abre la dirección que aparece en la terminal (por omisión, http://localhost:5173). Una vez instaladas las dependencias funciona sin internet: las tipografías están incluidas en el proyecto.

| Comando | Para qué |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Pruebas (lógica financiera, evaluación, progreso e integridad del contenido) |
| `npm run lint` | Linter (oxlint) |
| `npm run build` | Revisión de tipos y compilación para publicar |
| `npm run preview` | Ver la versión compilada |

## Estructura

```
src/
├── app/           Enrutador, marco con menú y panel de perfil
├── pages/         Inicio, Aprender, Lección, Practicar, Reto
├── content/       El contenido: tipos, plan de estudios, lecciones y retos
├── features/
│   ├── lesson/      Reproductor de lecciones y un componente por tipo de paso
│   ├── quiz/        Preguntas y su evaluación
│   ├── activities/  Trueque, clasificar, semana de gastos, meta de ahorro, presupuesto, banco, intereses, inflación
│   ├── practice/    Retos de práctica
│   └── progress/    Estado del progreso, selectores y almacenamiento
├── lib/           Lógica pura, sin React: dinero, presupuesto, ahorro, saldo, trueque, banco, intereses, inflación
├── ui/            Componentes base
└── styles/        tokens.css (colores, tipografía, espacios) y base.css
```

## Cómo agregar una lección

Las lecciones son datos. Para crear una:

1. Copia una lección de `src/content/nivel-1/unidad-1/` o `unidad-2/` y cambia su contenido. Cada lección tiene cinco pasos en este orden: `situation`, `idea`, `example`, `activity` y `quiz`; el cierre se genera solo.
2. Elige una actividad existente (`barter`, `sort`, `ledger`, `savings-goal`, `budget`, `bank`, `interest` o `inflation`) y dale sus datos.
3. Agrégala a su unidad en `src/content/curriculum.ts` (si estaba como `planned`, reemplázala).
4. Corre `npm test`: la prueba de contenido revisa la estructura, que cada pregunta tenga una sola respuesta correcta con explicación, que los retos se puedan lograr y que cada porcentaje diga de dónde sale.

En los textos, `**texto**` pone negritas y `==texto==` resalta el término clave con marcatextos. Entre la cifra y el `%` va un espacio duro (U+00A0), para que no queden en renglones distintos.

**Cifras reales.** Una inflación, tasa o comisión real de México se toma de INEGI, Banxico o CONDUSEF: regístrala en `src/content/fuentes.ts` (con liga y fecha) y ponla en `sources` del paso donde aparece. Si la cifra es inventada para hacer cuentas, dilo en `fictional`. Las dos se muestran al pie de la pantalla.

## Decisiones principales

- **Situación antes que definición** y **predice, observa, explica**: el estudiante predice qué pasará y la actividad se lo confirma o corrige.
- **Sin puntos, rachas ni rankings.** El puntaje («3 de 4») orienta el repaso; completar no depende de aprobar.
- **El simulador no deja gastar más de lo que hay**: para subir una categoría hay que bajar otra (costo de oportunidad).
- **Colores de categoría validados para daltonismo** y siempre acompañados de su etiqueta.
- **Progreso detrás de una interfaz** (`ProgressStore`): para cuentas de usuario y base de datos se cambia la implementación, no los componentes. Si la app está abierta en dos pestañas, se sincronizan.

# ia101

**[ia101.pages.dev](https://ia101.pages.dev)** · La clase introductoria de IA.

Una guía interactiva para entender la inteligencia artificial desde cero, paso a paso: de Alan Turing a los agentes. Son 58 lecciones animadas, en español e inglés, sin registro.

![Portada del sitio](docs/portada.png)

> **In English:** ia101 (“AI 101” in Spanish) is an interactive guide to understanding AI from scratch. 58 animated lessons in 6 phases, each with a short quiz, fully available in Spanish and English. Switch the language with the button at the top left.

## Lecciones que se mueven

Cada concepto se explica con unas 7 diapositivas animadas. No son videos: son dibujos SVG hechos con código, así que se ven nítidos en cualquier pantalla y cambian de idioma al instante.

![Tres diapositivas animadas de la lección sobre embeddings](docs/leccion.webp)

## Quiz y laboratorio

Al terminar cada lección hay tres preguntas opcionales que explican la respuesta al momento. La lección de Temperatura trae además un laboratorio para ver cómo cambia la siguiente palabra que elige un modelo.

| Quiz | Laboratorio de Temperatura |
|:---:|:---:|
| <img src="docs/quiz.png" alt="Pregunta del quiz con la respuesta explicada" width="420"> | <img src="docs/laboratorio.png" alt="Control de temperatura, probabilidades y palabras sorteadas" width="420"> |

## Qué se aprende

| Fase | Temas | Lecciones |
|---|---|:---:|
| 0. El Origen | Turing, Dartmouth, los inviernos de la IA, Deep Blue, AlexNet, AlphaGo, ChatGPT | 13 |
| 1. El Ecosistema | Tipos de IA, machine learning, visión, lenguaje, IA predictiva y generativa | 9 |
| 2. La Arquitectura Interna | Neuronas, embeddings, bases vectoriales, LLMs, SLMs, MoE, pesos abiertos | 9 |
| 3. El Procesamiento | Tokens, atención, ventana de contexto, modelos de razonamiento | 7 |
| 4. Control, Entrenamiento y Seguridad | Pre-entrenamiento, fine-tuning, RLHF, prompts, temperatura, guardrails | 10 |
| 5. Sistemas Complejos | Alucinaciones, RAG, herramientas, agentes, multimodalidad, AGI | 10 |

Las tablas que comparan modelos actuales indican la fecha de sus datos (diciembre de 2026).

## Detalles del sitio

- **Retoma donde lo dejaste.** El progreso se guarda en el navegador, sin cuentas ni servidor, y la portada lleva a la siguiente lección pendiente.
- **Enlaces directos.** Cada diapositiva tiene su propia dirección, por ejemplo `/learn/2-1-2?slide=3`.
- **Teclado y táctil.** `←` `→` cambian de diapositiva, `R` repite la animación y en el móvil se desliza con el dedo.
- **Tema claro y oscuro**, y animaciones reducidas si el sistema lo pide.
- **Carga por partes.** Cada lección, quiz y laboratorio se descarga solo cuando se abre.

## Tecnología

React 18, TypeScript, Vite, Tailwind CSS, Motion para las animaciones, React Router y Vitest.

## Ponerlo en marcha

Necesitas Node.js 22.12 o superior.

```sh
git clone https://github.com/LuisGM117/ia101.git
cd ia101
npm install
npm run dev
```

El sitio queda en <http://localhost:8080>.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Versión de producción en `dist/` |
| `npm test` | Tests: abren todas las lecciones en los dos idiomas y revisan progreso, quiz y laboratorio |
| `npm run lint` | Revisión del código |

## Cómo está organizado

```
src/
├── data/
│   ├── roadmapData.ts      Fases y conceptos en español (roadmapDataEN.ts en inglés)
│   └── quizzes/            Preguntas de cada fase, en los dos idiomas
├── components/
│   ├── lessons/            Una lección por archivo
│   │   ├── kit/            Piezas comunes: tarjetas, listas, barras, líneas de tiempo…
│   │   └── registry.ts     Une cada concepto con su lección
│   ├── labs/               Laboratorios interactivos
│   └── LessonQuiz.tsx
├── hooks/                  Progreso, idioma y tema
├── pages/                  Portada y página de lección
└── test/
```

### Añadir una lección

1. Agrega el concepto en `roadmapData.ts` y `roadmapDataEN.ts` con un `id` nuevo. Los `id` guardan el progreso de la gente: no se cambian ni se reutilizan.
2. Crea la lección en `components/lessons/` con las piezas de `kit/` y regístrala en `registry.ts`.
3. Escribe sus tres preguntas en `data/quizzes/`. La primera opción es la correcta: se mezclan al mostrarlas.

Los tests avisan si falta alguno de estos pasos.

---

El proyecto nació en [Lovable](https://lovable.dev).

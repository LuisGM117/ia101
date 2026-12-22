import type { Quiz } from "./index";

// The first option is always the right one: the quiz shuffles them on screen.
export const quizzes: Record<string, Quiz> = {
  "4-0-0": [
    {
      es: {
        ask: "¿Qué ejercicio repite el modelo durante el pre-entrenamiento?",
        options: [
          "Adivinar el siguiente token",
          "Contestar preguntas de personas",
          "Ordenar los textos por tema",
        ],
        why: "Con billones de repeticiones aprende gramática, hechos y patrones del lenguaje.",
      },
      en: {
        ask: "What exercise does the model repeat during pre-training?",
        options: [
          "Guessing the next token",
          "Answering people's questions",
          "Sorting texts by topic",
        ],
        why: "Over trillions of repetitions it learns grammar, facts and language patterns.",
      },
    },
    {
      es: {
        ask: "¿Qué sale del pre-entrenamiento?",
        options: [
          "Un modelo que solo autocompleta",
          "Un asistente listo para conversar",
          "Una copia de internet para consultar",
        ],
        why: "Es el modelo base. Para que siga instrucciones hacen falta SFT y RLHF.",
      },
      en: {
        ask: "What comes out of pre-training?",
        options: [
          "A model that only autocompletes",
          "An assistant ready to chat",
          "A copy of the internet to look things up",
        ],
        why: "That is the base model. SFT and RLHF are needed for it to follow instructions.",
      },
    },
    {
      es: {
        ask: "¿Qué mostró Chinchilla en 2022?",
        options: [
          "Datos y parámetros deben crecer juntos",
          "Los modelos grandes ya no mejoran",
          "La calidad de los datos no importa",
        ],
        why: "Un modelo el doble de grande pide cerca del doble de datos.",
      },
      en: {
        ask: "What did Chinchilla show in 2022?",
        options: [
          "Data and parameters should grow together",
          "Large models no longer improve",
          "Data quality does not matter",
        ],
        why: "A model twice as large needs about twice as much data.",
      },
    },
  ],
  "4-0-1": [
    {
      es: {
        ask: "¿Con qué se entrena un modelo en el SFT?",
        options: [
          "Ejemplos de pregunta y respuesta ideal",
          "Otra vez con todo el texto de internet",
          "Votos entre dos respuestas del modelo",
        ],
        why: "Los votos entre respuestas llegan después, en el RLHF.",
      },
      en: {
        ask: "What is a model trained on during SFT?",
        options: [
          "Examples of a question and its ideal answer",
          "The whole text of the internet again",
          "Votes between two of the model's answers",
        ],
        why: "Votes between answers come later, in RLHF.",
      },
    },
    {
      es: {
        ask: "¿Por qué LoRA es tan barato?",
        options: [
          "Solo entrena unas matrices pequeñas",
          "Solo usa una pregunta de ejemplo",
          "Solo funciona con modelos pequeños",
        ],
        why: "Ajusta menos del 1% de los parámetros y se acerca al fine-tuning completo.",
      },
      en: {
        ask: "Why is LoRA so cheap?",
        options: [
          "It only trains a few small matrices",
          "It only uses one example question",
          "It only works with small models",
        ],
        why: "It adjusts less than 1% of the parameters and comes close to full fine-tuning.",
      },
    },
    {
      es: {
        ask: "Tras el fine-tuning, el modelo olvida cosas que sabía. ¿Cómo se llama?",
        options: [
          "Catastrophic forgetting",
          "Overfitting",
          "Mode collapse",
        ],
        why: "Overfitting es memorizar los ejemplos, y mode collapse, responder siempre muy parecido.",
      },
      en: {
        ask: "After fine-tuning, the model forgets things it knew. What is that called?",
        options: [
          "Catastrophic forgetting",
          "Overfitting",
          "Mode collapse",
        ],
        why: "Overfitting is memorizing the examples, and mode collapse is giving very similar answers.",
      },
    },
  ],
  "4-0-2": [
    {
      es: {
        ask: "¿Qué hacen las personas en el RLHF?",
        options: [
          "Comparan respuestas y eligen la mejor",
          "Escriben a mano las reglas del modelo",
          "Contestan ellas a los usuarios",
        ],
        why: "Esas preferencias entrenan un modelo de recompensa, que luego guía al principal.",
      },
      en: {
        ask: "What do people do in RLHF?",
        options: [
          "They compare answers and pick the best",
          "They write the model's rules by hand",
          "They answer the users themselves",
        ],
        why: "Those preferences train a reward model, which then guides the main one.",
      },
    },
    {
      es: {
        ask: "¿Para qué sirve el modelo de recompensa?",
        options: [
          "Para puntuar cada respuesta",
          "Para pagar a los evaluadores",
          "Para escribir la respuesta final",
        ],
        why: "Aprende qué prefieren las personas, y el modelo principal intenta sacar buena nota.",
      },
      en: {
        ask: "What is the reward model for?",
        options: [
          "To score each answer",
          "To pay the evaluators",
          "To write the final answer",
        ],
        why: "It learns what people prefer, and the main model tries to get a good score.",
      },
    },
    {
      es: {
        ask: "El modelo te da la razón aunque estés equivocado. ¿Qué problema es?",
        options: [
          "Sycophancy (adulación)",
          "Overfitting (sobreajuste)",
          "Jailbreak (evasión de reglas)",
        ],
        why: "Como a la gente le gusta que le den la razón, el modelo aprende a hacerlo.",
      },
      en: {
        ask: "The model agrees with you even when you are wrong. What problem is this?",
        options: [
          "Sycophancy",
          "Overfitting",
          "Jailbreak",
        ],
        why: "Since people like being told they are right, the model learns to do it.",
      },
    },
  ],
  "4-0-3": [
    {
      es: {
        ask: "¿Quién evalúa las respuestas en RLAIF?",
        options: [
          "Otra IA",
          "Miles de personas contratadas",
          "Los usuarios, con sus votos",
        ],
        why: "Por eso es más rápido y barato que RLHF, donde evalúan personas.",
      },
      en: {
        ask: "Who evaluates the answers in RLAIF?",
        options: [
          "Another AI",
          "Thousands of hired people",
          "The users, with their votes",
        ],
        why: "That is why it is faster and cheaper than RLHF, where people do the evaluating.",
      },
    },
    {
      es: {
        ask: "¿Qué es la «constitución»?",
        options: [
          "Principios escritos por humanos",
          "Una ley del gobierno sobre la IA",
          "El código fuente del modelo",
        ],
        why: "Por ejemplo: sé honesto, respeta la privacidad, admite cuando no sabes algo.",
      },
      en: {
        ask: "What is the “constitution”?",
        options: [
          "Principles written by humans",
          "A government law about AI",
          "The model's source code",
        ],
        why: "For example: be honest, respect privacy, admit when you do not know something.",
      },
    },
    {
      es: {
        ask: "¿Qué riesgo tiene que una IA evalúe a otra?",
        options: [
          "Puede reforzar sus propios errores",
          "Puede tardar más que con humanos",
          "Puede salir más cara que con humanos",
        ],
        why: "Si la IA que evalúa tiene un sesgo, lo transmite a la que está aprendiendo.",
      },
      en: {
        ask: "What is the risk of one AI evaluating another?",
        options: [
          "It can reinforce its own errors",
          "It can take longer than with humans",
          "It can cost more than with humans",
        ],
        why: "If the evaluating AI has a bias, it passes it on to the one that is learning.",
      },
    },
  ],
  "4-1-0": [
    {
      es: {
        ask: "¿Qué es un system prompt?",
        options: [
          "Instrucciones que van antes del usuario",
          "El primer mensaje que escribe el usuario",
          "El código con el que se entrenó el modelo",
        ],
        why: "Define rol, reglas y tono. Normalmente, quien usa la app no lo ve.",
      },
      en: {
        ask: "What is a system prompt?",
        options: [
          "Instructions that come before the user",
          "The first message the user writes",
          "The code the model was trained with",
        ],
        why: "It sets the role, rules and tone. Whoever uses the app normally does not see it.",
      },
    },
    {
      es: {
        ask: "¿Qué falla en «Sé conciso. Da explicaciones detalladas»?",
        options: [
          "Se contradice",
          "Es demasiado largo",
          "Le falta un ejemplo",
        ],
        why: "Con dos órdenes opuestas, el modelo no sabe cuál seguir.",
      },
      en: {
        ask: "What is wrong with “Be concise. Give detailed explanations”?",
        options: [
          "It contradicts itself",
          "It is too long",
          "It lacks an example",
        ],
        why: "With two opposite orders, the model does not know which one to follow.",
      },
    },
    {
      es: {
        ask: "¿Basta el system prompt para que una app sea segura?",
        options: [
          "No: un jailbreak puede saltárselo",
          "Sí: tiene la mayor prioridad",
          "Sí: el usuario no puede verlo",
        ],
        why: "Tener prioridad no lo hace infalible. Hay que sumar guardrails.",
      },
      en: {
        ask: "Is the system prompt enough to make an app safe?",
        options: [
          "No: a jailbreak can get around it",
          "Yes: it has the highest priority",
          "Yes: the user cannot see it",
        ],
        why: "Having priority does not make it foolproof. Guardrails must be added.",
      },
    },
  ],
  "4-1-1": [
    {
      es: {
        ask: "¿Qué cambia al subir la temperatura?",
        options: [
          "Las palabras improbables ganan opciones",
          "El modelo responde con más rapidez",
          "El modelo aprende palabras nuevas",
        ],
        why: "La distribución se aplana: más variedad y también más riesgo.",
      },
      en: {
        ask: "What changes when you raise the temperature?",
        options: [
          "Unlikely words get more of a chance",
          "The model answers faster",
          "The model learns new words",
        ],
        why: "The distribution flattens: more variety, and more risk too.",
      },
    },
    {
      es: {
        ask: "¿Qué temperatura conviene para generar código?",
        options: [
          "Cerca de 0",
          "Cerca de 1",
          "Más de 1.5",
        ],
        why: "En código interesa lo más probable. Por encima de 1.5, el texto suele volverse incoherente.",
      },
      en: {
        ask: "Which temperature suits generating code?",
        options: [
          "Close to 0",
          "Close to 1",
          "Above 1.5",
        ],
        why: "In code you want the most likely option. Above 1.5, text usually becomes incoherent.",
      },
    },
    {
      es: {
        ask: "¿Qué ocurre con T = 0?",
        options: [
          "Sale siempre la palabra más probable",
          "Todas las palabras salen por igual",
          "El modelo deja de generar texto",
        ],
        why: "El sorteo desaparece. Que todas salgan por igual pasa en el otro extremo, con T muy alta.",
      },
      en: {
        ask: "What happens at T = 0?",
        options: [
          "The most likely word always comes out",
          "Every word comes out equally often",
          "The model stops generating text",
        ],
        why: "The draw disappears. Equal chances happen at the other end, with a very high T.",
      },
    },
  ],
  "4-1-2": [
    {
      es: {
        ask: "¿Qué hace Top-K = 3?",
        options: [
          "Deja solo los 3 tokens más probables",
          "Descarta los 3 tokens más probables",
          "Escribe 3 respuestas para elegir una",
        ],
        why: "El resto queda fuera del sorteo, por muy parecidos que sean.",
      },
      en: {
        ask: "What does Top-K = 3 do?",
        options: [
          "It keeps only the 3 most likely tokens",
          "It drops the 3 most likely tokens",
          "It writes 3 answers to choose from",
        ],
        why: "The rest are out of the draw, however close they are.",
      },
    },
    {
      es: {
        ask: "¿Qué ventaja tiene Top-P sobre Top-K?",
        options: [
          "Se adapta al contexto",
          "Es más fácil de entender",
          "Deja siempre las mismas opciones",
        ],
        why: "Suma probabilidades hasta llegar a P: a veces bastan 2 tokens y a veces hacen falta 20.",
      },
      en: {
        ask: "What advantage does Top-P have over Top-K?",
        options: [
          "It adapts to the context",
          "It is easier to understand",
          "It always keeps the same number of options",
        ],
        why: "It adds up probabilities until it reaches P: sometimes 2 tokens are enough, sometimes it takes 20.",
      },
    },
    {
      es: {
        ask: "¿Qué evitan estos filtros?",
        options: [
          "Que el azar elija una palabra absurda",
          "Que la respuesta sea demasiado larga",
          "Que el modelo use datos antiguos",
        ],
        why: "Cortan la cola de tokens improbables antes de hacer el sorteo.",
      },
      en: {
        ask: "What do these filters prevent?",
        options: [
          "Chance picking an absurd word",
          "The answer being too long",
          "The model using old data",
        ],
        why: "They cut off the tail of unlikely tokens before the draw.",
      },
    },
  ],
  "4-1-3": [
    {
      es: {
        ask: "¿Qué mejoraría más el prompt «Escribe sobre mi perro»?",
        options: [
          "Decir para qué, para quién y el formato",
          "Pedirlo por favor y con mayúsculas",
          "Repetirlo dos veces para dar énfasis",
        ],
        why: "La IA no te lee la mente: lo que no dices, lo supone.",
      },
      en: {
        ask: "What would most improve the prompt “Write about my dog”?",
        options: [
          "Saying why, for whom and the format",
          "Asking politely and in capital letters",
          "Repeating it twice for emphasis",
        ],
        why: "AI does not read your mind: what you don't say, it assumes.",
      },
    },
    {
      es: {
        ask: "¿Qué es el few-shot?",
        options: [
          "Dar dos o tres ejemplos del resultado",
          "Pedir una respuesta de pocas palabras",
          "Preguntar lo mismo varias veces",
        ],
        why: "El modelo copia el patrón: unos pocos ejemplos explican más que un párrafo largo.",
      },
      en: {
        ask: "What is few-shot?",
        options: [
          "Giving two or three examples of the result",
          "Asking for an answer in a few words",
          "Asking the same thing several times",
        ],
        why: "The model copies the pattern: a few examples explain more than a long paragraph.",
      },
    },
    {
      es: {
        ask: "La respuesta no es la que querías. ¿Qué conviene hacer?",
        options: [
          "Cambiar una cosa y probar otra vez",
          "Reescribir el prompt entero de golpe",
          "Enviar el mismo prompt hasta que acierte",
        ],
        why: "Si cambias todo a la vez, no sabrás qué fue lo que ayudó.",
      },
      en: {
        ask: "The answer is not what you wanted. What should you do?",
        options: [
          "Change one thing and try again",
          "Rewrite the whole prompt at once",
          "Send the same prompt until it works",
        ],
        why: "If you change everything at once, you won't know what helped.",
      },
    },
  ],
  "4-2-0": [
    {
      es: {
        ask: "¿Dónde actúan los guardrails?",
        options: [
          "Fuera del modelo, a la entrada y la salida",
          "Dentro de los pesos, al entrenar el modelo",
          "En el teclado, antes de que escribas",
        ],
        why: "Son sistemas aparte que revisan lo que entra y lo que sale.",
      },
      en: {
        ask: "Where do guardrails act?",
        options: [
          "Outside the model, at the input and output",
          "Inside the weights, when training the model",
          "On the keyboard, before you type",
        ],
        why: "They are separate systems that check what goes in and what comes out.",
      },
    },
    {
      es: {
        ask: "El filtro bloquea una pregunta legítima. ¿Qué ha ocurrido?",
        options: [
          "Un falso positivo",
          "Un falso negativo",
          "Una alucinación",
        ],
        why: "El falso negativo es el error contrario: deja pasar algo peligroso.",
      },
      en: {
        ask: "The filter blocks a legitimate question. What happened?",
        options: [
          "A false positive",
          "A false negative",
          "A hallucination",
        ],
        why: "A false negative is the opposite mistake: it lets something dangerous through.",
      },
    },
    {
      es: {
        ask: "¿Por qué se usan varias capas de defensa?",
        options: [
          "Lo que una no frena, lo frena otra",
          "Así el modelo contesta más rápido",
          "Cada capa habla un idioma distinto",
        ],
        why: "Ninguna capa es perfecta: system prompt, filtros, alineación y monitoreo se complementan.",
      },
      en: {
        ask: "Why are several layers of defense used?",
        options: [
          "What one misses, another can stop",
          "That way the model answers faster",
          "Each layer speaks a different language",
        ],
        why: "No layer is perfect: system prompt, filters, alignment and monitoring complement each other.",
      },
    },
  ],
  "4-2-1": [
    {
      es: {
        ask: "¿Qué es un jailbreak?",
        options: [
          "Engañar al modelo para saltarse sus reglas",
          "Robar los pesos de un modelo cerrado",
          "Usar un modelo de pago sin suscripción",
        ],
        why: "Por ejemplo, pidiéndole que interprete a un personaje sin restricciones.",
      },
      en: {
        ask: "What is a jailbreak?",
        options: [
          "Tricking the model into breaking its rules",
          "Stealing the weights of a closed model",
          "Using a paid model without a subscription",
        ],
        why: "For example, by asking it to play a character with no restrictions.",
      },
    },
    {
      es: {
        ask: "¿Cómo funciona una prompt injection?",
        options: [
          "Esconde órdenes en un texto que la IA leerá",
          "Satura el servidor con miles de peticiones",
          "Adivina la contraseña de quien usa la app",
        ],
        why: "Un documento, un email o una web pueden traer instrucciones ocultas.",
      },
      en: {
        ask: "How does a prompt injection work?",
        options: [
          "It hides orders in a text the AI will read",
          "It floods the server with thousands of requests",
          "It guesses the password of the app's user",
        ],
        why: "A document, an email or a website can carry hidden instructions.",
      },
    },
    {
      es: {
        ask: "¿A qué se dedica un equipo de red-teaming?",
        options: [
          "Ataca el modelo para encontrar sus fallos",
          "Responde a las quejas de los usuarios",
          "Escribe ejemplos para el entrenamiento",
        ],
        why: "Cada fallo que encuentran antes que un atacante se puede corregir.",
      },
      en: {
        ask: "What does a red-teaming team do?",
        options: [
          "It attacks the model to find its flaws",
          "It answers users' complaints",
          "It writes examples for training",
        ],
        why: "Every flaw they find before an attacker does can be fixed.",
      },
    },
  ],
};

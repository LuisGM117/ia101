import type { Quiz } from "./index";

// The first option is always the right one: the quiz shuffles them on screen.
export const quizzes: Record<string, Quiz> = {
  "2-0-0": [
    {
      es: {
        ask: "¿Qué indica el peso de una entrada?",
        options: [
          "Cuánto importa ese dato",
          "Cuánta memoria ocupa",
          "Cuántas capas tiene la red",
        ],
        why: "Los pesos se ajustan durante el entrenamiento: en ellos queda lo aprendido.",
      },
      en: {
        ask: "What does the weight of an input tell you?",
        options: [
          "How much that piece of data matters",
          "How much memory it takes up",
          "How many layers the network has",
        ],
        why: "Weights are adjusted during training: what the network learns stays in them.",
      },
    },
    {
      es: {
        ask: "¿Qué devuelve ReLU si recibe un −2?",
        options: [
          "0",
          "2",
          "−2",
        ],
        why: "Deja pasar los números positivos y convierte los negativos en 0.",
      },
      en: {
        ask: "What does ReLU return if it receives −2?",
        options: [
          "0",
          "2",
          "−2",
        ],
        why: "It lets positive numbers through and turns negative ones into 0.",
      },
    },
    {
      es: {
        ask: "¿Qué pasaría en una red sin funciones de activación?",
        options: [
          "Solo podría hacer matemática lineal",
          "Aprendería el doble de rápido",
          "Se quedaría sin pesos que ajustar",
        ],
        why: "La activación aporta lo no lineal, y sin eso no se aprenden patrones complejos.",
      },
      en: {
        ask: "What would happen in a network without activation functions?",
        options: [
          "It could only do linear math",
          "It would learn twice as fast",
          "It would have no weights to adjust",
        ],
        why: "Activation adds the non-linear part, and without it complex patterns cannot be learned.",
      },
    },
  ],
  "2-0-1": [
    {
      es: {
        ask: "Dos conceptos están cerca en el espacio latente. ¿Qué significa?",
        options: [
          "Que se parecen en significado",
          "Que se escriben casi igual",
          "Que se aprendieron a la vez",
        ],
        why: "Por eso «gato» y «tigre» quedan juntos, y «auto» queda lejos.",
      },
      en: {
        ask: "Two concepts are close in latent space. What does that mean?",
        options: [
          "That they are similar in meaning",
          "That they are spelled almost the same",
          "That they were learned at the same time",
        ],
        why: "That is why “cat” and “tiger” sit together, and “car” is far away.",
      },
    },
    {
      es: {
        ask: "¿Qué hace el encoder?",
        options: [
          "Comprime los datos y guarda lo esencial",
          "Reconstruye la imagen a partir del código",
          "Añade ruido para crear variaciones",
        ],
        why: "Es como recordar una melodía y no cada onda sonora. Reconstruir le toca al decoder.",
      },
      en: {
        ask: "What does the encoder do?",
        options: [
          "It compresses the data and keeps the essentials",
          "It rebuilds the image from the code",
          "It adds noise to create variations",
        ],
        why: "It is like remembering a melody and not every sound wave. Rebuilding is the decoder's job.",
      },
    },
    {
      es: {
        ask: "En el espacio latente, ¿a qué se acerca «rey − hombre + mujer»?",
        options: [
          "Reina",
          "Princesa",
          "Rey",
        ],
        why: "Las relaciones entre ideas se pueden sumar y restar como vectores.",
      },
      en: {
        ask: "In latent space, what does “king − man + woman” come close to?",
        options: [
          "Queen",
          "Princess",
          "King",
        ],
        why: "Relationships between ideas can be added and subtracted as vectors.",
      },
    },
  ],
  "2-1-0": [
    {
      es: {
        ask: "Buscas «gato» en una base vectorial. ¿Qué más puede encontrar?",
        options: [
          "«Felino», porque significa algo cercano",
          "«Pato», porque se escribe parecido",
          "Nada más: solo la palabra exacta",
        ],
        why: "Busca por cercanía de significado. La coincidencia exacta es lo que hace SQL.",
      },
      en: {
        ask: "You search for “cat” in a vector database. What else can it find?",
        options: [
          "“Feline”, because its meaning is close",
          "“Bat”, because it is spelled similarly",
          "Nothing else: only the exact word",
        ],
        why: "It searches by closeness of meaning. Exact matching is what SQL does.",
      },
    },
    {
      es: {
        ask: "¿Para qué sirve un índice como HNSW?",
        options: [
          "Para buscar rápido sin comparar con todos",
          "Para comprobar que los datos son ciertos",
          "Para redactar la respuesta al usuario",
        ],
        why: "Recorre un grafo de vecinos. Comparar con todos (fuerza bruta) es exacto, pero lento.",
      },
      en: {
        ask: "What is an index like HNSW for?",
        options: [
          "To search fast without comparing against all",
          "To check that the data is true",
          "To write the answer for the user",
        ],
        why: "It moves through a graph of neighbors. Comparing against all (brute force) is exact, but slow.",
      },
    },
    {
      es: {
        ask: "¿Cuándo conviene más una base SQL?",
        options: [
          "Para coincidencias exactas y transacciones",
          "Para recomendar productos parecidos",
          "Para buscar documentos por su significado",
        ],
        why: "A menudo se combinan: SQL para la estructura y la base vectorial para el significado.",
      },
      en: {
        ask: "When is an SQL database the better choice?",
        options: [
          "For exact matches and transactions",
          "For recommending similar products",
          "For finding documents by meaning",
        ],
        why: "They are often combined: SQL for structure and the vector database for meaning.",
      },
    },
  ],
  "2-1-1": [
    {
      es: {
        ask: "¿Qué mide la similitud del coseno?",
        options: [
          "El ángulo entre dos vectores",
          "La distancia en línea recta entre ellos",
          "Cuántas palabras tienen en común",
        ],
        why: "Un ángulo pequeño significa que apuntan casi a lo mismo: son similares.",
      },
      en: {
        ask: "What does cosine similarity measure?",
        options: [
          "The angle between two vectors",
          "The straight-line distance between them",
          "How many words they have in common",
        ],
        why: "A small angle means they point almost the same way: they are similar.",
      },
    },
    {
      es: {
        ask: "Comparas un texto corto y uno largo, los dos sobre gatos. ¿Qué dirá el coseno?",
        options: [
          "Que son parecidos",
          "Que son muy distintos",
          "Que no se pueden comparar",
        ],
        why: "Se fija en la dirección, no en el tamaño. La distancia euclidiana sí los vería lejos.",
      },
      en: {
        ask: "You compare a short text and a long one, both about cats. What will cosine say?",
        options: [
          "That they are similar",
          "That they are very different",
          "That they cannot be compared",
        ],
        why: "It looks at direction, not size. Euclidean distance would see them as far apart.",
      },
    },
    {
      es: {
        ask: "¿Qué significa un coseno de 0?",
        options: [
          "Sin relación",
          "Idénticos",
          "Opuestos",
        ],
        why: "La escala va de −1 (opuestos) a 1 (idénticos).",
      },
      en: {
        ask: "What does a cosine of 0 mean?",
        options: [
          "Unrelated",
          "Identical",
          "Opposite",
        ],
        why: "The scale goes from −1 (opposite) to 1 (identical).",
      },
    },
  ],
  "2-1-2": [
    {
      es: {
        ask: "¿Qué es un embedding?",
        options: [
          "Una lista de números que recoge el significado",
          "Una copia comprimida del texto original",
          "Una definición breve sacada del diccionario",
        ],
        why: "«Gato» y «perro» reciben números parecidos; «coche», muy distintos.",
      },
      en: {
        ask: "What is an embedding?",
        options: [
          "A list of numbers that captures meaning",
          "A compressed copy of the original text",
          "A short definition from the dictionary",
        ],
        why: "“Cat” and “dog” get similar numbers; “car” gets very different ones.",
      },
    },
    {
      es: {
        ask: "¿Cómo aprende el modelo que «gato» y «perro» se parecen?",
        options: [
          "Aparecen en contextos parecidos",
          "Una persona se lo explica",
          "Tienen casi las mismas letras",
        ],
        why: "Las dos caben en «llevé a mi ____ al veterinario». El significado sale del contexto.",
      },
      en: {
        ask: "How does the model learn that “cat” and “dog” are similar?",
        options: [
          "They appear in similar contexts",
          "A person explains it to it",
          "They have almost the same letters",
        ],
        why: "Both fit in “I took my ____ to the vet”. Meaning comes from context.",
      },
    },
    {
      es: {
        ask: "¿Por qué no se mezclan embeddings de dos modelos?",
        options: [
          "Cada modelo tiene su propio mapa",
          "La licencia suele prohibirlo",
          "Ocuparían el doble de espacio",
        ],
        why: "La misma posición significa cosas distintas en cada uno.",
      },
      en: {
        ask: "Why shouldn't you mix embeddings from two models?",
        options: [
          "Each model has its own map",
          "The license usually forbids it",
          "They would take up twice the space",
        ],
        why: "The same position means different things in each one.",
      },
    },
  ],
  "2-2-0": [
    {
      es: {
        ask: "¿Por qué se les llama modelos «fundacionales»?",
        options: [
          "Sobre ellos se construyen muchas aplicaciones",
          "Fueron los primeros modelos de la historia",
          "Los desarrollan fundaciones sin fines de lucro",
        ],
        why: "Un mismo modelo sirve de base para chat, código, análisis o traducción.",
      },
      en: {
        ask: "Why are they called “foundation” models?",
        options: [
          "Many applications are built on top of them",
          "They were the first models in history",
          "They are developed by non-profit foundations",
        ],
        why: "A single model is the base for chat, code, analysis or translation.",
      },
    },
    {
      es: {
        ask: "¿Qué son los parámetros de un LLM?",
        options: [
          "Conexiones que aprendió de los datos",
          "Las opciones que ajustas en el chat",
          "Las páginas que leyó al entrenarse",
        ],
        why: "GPT-3 tenía 175 mil millones. Algunos modelos de 2026 pasan del billón.",
      },
      en: {
        ask: "What are an LLM's parameters?",
        options: [
          "Connections it learned from data",
          "The options you set in the chat",
          "The pages it read during training",
        ],
        why: "GPT-3 had 175 billion. Some 2026 models go beyond a trillion.",
      },
    },
    {
      es: {
        ask: "Un modelo tiene el doble de parámetros que otro. ¿Es mejor?",
        options: [
          "No siempre",
          "Sí, siempre",
          "No, siempre es peor",
        ],
        why: "La eficiencia también importa, y varias empresas ni siquiera publican el tamaño.",
      },
      en: {
        ask: "One model has twice as many parameters as another. Is it better?",
        options: [
          "Not always",
          "Yes, always",
          "No, it is always worse",
        ],
        why: "Efficiency matters too, and several companies do not even publish the size.",
      },
    },
  ],
  "2-2-1": [
    {
      es: {
        ask: "¿Cuál es la gran ventaja de un SLM?",
        options: [
          "Funciona en tu dispositivo, sin internet",
          "Sabe más cosas que un modelo grande",
          "No hace falta entrenarlo antes de usarlo",
        ],
        why: "Es menos potente, pero gratis, rápido y privado.",
      },
      en: {
        ask: "What is the big advantage of an SLM?",
        options: [
          "It runs on your device, without internet",
          "It knows more than a large model",
          "It needs no training before you use it",
        ],
        why: "It is less powerful, but free, fast and private.",
      },
    },
    {
      es: {
        ask: "¿Qué hace la cuantización?",
        options: [
          "Guarda cada número con menos bits",
          "Elimina las capas que menos se usan",
          "Divide el modelo entre varios equipos",
        ],
        why: "Con 4 bits ocupa 8 veces menos que con 32, y pierde poca calidad.",
      },
      en: {
        ask: "What does quantization do?",
        options: [
          "It stores each number with fewer bits",
          "It removes the least used layers",
          "It splits the model across several machines",
        ],
        why: "With 4 bits it takes up 8 times less than with 32, and loses little quality.",
      },
    },
    {
      es: {
        ask: "Los datos de una app médica no pueden salir del teléfono. ¿Qué modelo conviene?",
        options: [
          "Un SLM local",
          "Un LLM en la nube",
          "Cualquiera de los dos",
        ],
        why: "Un modelo local no envía nada a un servidor.",
      },
      en: {
        ask: "A medical app's data cannot leave the phone. Which model fits?",
        options: [
          "A local SLM",
          "An LLM in the cloud",
          "Either one",
        ],
        why: "A local model sends nothing to a server.",
      },
    },
  ],
  "2-2-2": [
    {
      es: {
        ask: "¿Qué hace el router de un modelo MoE?",
        options: [
          "Elige qué expertos usa cada token",
          "Reparte a los usuarios entre servidores",
          "Revisa que la respuesta sea correcta",
        ],
        why: "Solo trabajan unos pocos expertos cada vez; el resto descansa.",
      },
      en: {
        ask: "What does the router in an MoE model do?",
        options: [
          "It picks which experts each token uses",
          "It spreads users across servers",
          "It checks that the answer is correct",
        ],
        why: "Only a few experts work each time; the rest sit idle.",
      },
    },
    {
      es: {
        ask: "¿Qué NO mejora un modelo MoE?",
        options: [
          "La memoria que necesita",
          "El cómputo por token",
          "La energía por token",
        ],
        why: "Aunque trabajen pocos expertos, todos tienen que estar cargados en memoria.",
      },
      en: {
        ask: "What does an MoE model NOT improve?",
        options: [
          "The memory it needs",
          "The compute per token",
          "The energy per token",
        ],
        why: "Even if few experts work, all of them must be loaded in memory.",
      },
    },
    {
      es: {
        ask: "¿Se dedica cada experto a un tema, como la medicina?",
        options: [
          "No: se eligen token a token",
          "Sí: cada uno domina una materia",
          "Sí, pero solo en modelos grandes",
        ],
        why: "El nombre engaña. En una misma frase, cada token puede ir a expertos distintos.",
      },
      en: {
        ask: "Does each expert handle one topic, such as medicine?",
        options: [
          "No: they are chosen token by token",
          "Yes: each one masters a subject",
          "Yes, but only in large models",
        ],
        why: "The name is misleading. In one sentence, each token can go to different experts.",
      },
    },
  ],
  "2-2-3": [
    {
      es: {
        ask: "Un modelo publica solo sus pesos. ¿Qué puedes hacer?",
        options: [
          "Usarlo, pero no repetir su entrenamiento",
          "Reproducirlo desde cero paso a paso",
          "Usarlo solo a través de una API",
        ],
        why: "Sin el código y los datos, no se puede replicar cómo se hizo.",
      },
      en: {
        ask: "A model publishes only its weights. What can you do?",
        options: [
          "Use it, but not repeat its training",
          "Reproduce it from scratch, step by step",
          "Use it only through an API",
        ],
        why: "Without the code and the data, you cannot replicate how it was made.",
      },
    },
    {
      es: {
        ask: "¿Qué pide un modelo open source «real»?",
        options: [
          "Pesos, código y datos de entrenamiento",
          "Que cualquiera lo descargue gratis",
          "Que lo publique una universidad",
        ],
        why: "OLMo, de AI2, es de los pocos que comparten todo.",
      },
      en: {
        ask: "What does a “truly” open source model require?",
        options: [
          "Weights, code and training data",
          "That anyone can download it for free",
          "That a university publishes it",
        ],
        why: "OLMo, by AI2, is one of the few that share everything.",
      },
    },
    {
      es: {
        ask: "¿Qué se pierde si no se publican los datos?",
        options: [
          "Poder auditar los sesgos",
          "Poder ejecutar el modelo",
          "Poder leer su licencia",
        ],
        why: "Si no sabes de qué aprendió, no puedes revisar qué prejuicios heredó.",
      },
      en: {
        ask: "What is lost if the data is not published?",
        options: [
          "The ability to audit biases",
          "The ability to run the model",
          "The ability to read its license",
        ],
        why: "If you do not know what it learned from, you cannot check which biases it inherited.",
      },
    },
  ],
};

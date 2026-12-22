import type { Quiz } from "./index";

// The first option is always the right one: the quiz shuffles them on screen.
export const quizzes: Record<string, Quiz> = {
  "0-0-0": [
    {
      es: {
        ask: "¿Por qué Turing cambió la pregunta «¿pueden las máquinas pensar?»?",
        options: [
          "«Pensar» no se podía definir ni medir",
          "Ya se sabía que la respuesta era no",
          "Quería saber qué máquina calculaba más rápido",
        ],
        why: "La cambió por algo que sí se puede observar: si una máquina logra imitar a un humano conversando.",
      },
      en: {
        ask: "Why did Turing replace the question “can machines think?”",
        options: [
          "“Thinking” could not be defined or measured",
          "Everyone already knew the answer was no",
          "He wanted to know which machine was fastest",
        ],
        why: "He swapped it for something you can observe: whether a machine can imitate a human in conversation.",
      },
    },
    {
      es: {
        ask: "En el test, ¿qué recibe el juez de los dos participantes?",
        options: [
          "Solo mensajes de texto",
          "Su voz, pero no su cara",
          "Una copia del programa de la máquina",
        ],
        why: "Sin voz ni apariencia, el juez solo puede guiarse por las respuestas.",
      },
      en: {
        ask: "In the test, what does the judge get from the two participants?",
        options: [
          "Only text messages",
          "Their voice, but not their face",
          "A copy of the machine's program",
        ],
        why: "With no voice and no looks, the judge can only go by the answers.",
      },
    },
    {
      es: {
        ask: "Una máquina pasa el test. ¿Qué muestra eso, según Turing?",
        options: [
          "Que se comporta de forma inteligente",
          "Que tiene conciencia y sentimientos",
          "Que sabe más que cualquier persona",
        ],
        why: "Turing se fijó en el comportamiento observable, no en lo que la máquina siente por dentro.",
      },
      en: {
        ask: "A machine passes the test. What does that show, according to Turing?",
        options: [
          "That it behaves intelligently",
          "That it has consciousness and feelings",
          "That it knows more than any person",
        ],
        why: "Turing looked at observable behavior, not at what the machine feels inside.",
      },
    },
  ],
  "0-0-1": [
    {
      es: {
        ask: "¿Qué quiere mostrar Searle con la Habitación China?",
        options: [
          "Manejar símbolos no es comprenderlos",
          "Las máquinas nunca podrán hablar chino",
          "Para comprender basta con tener más reglas",
        ],
        why: "Quien sigue el manual responde bien en chino sin entender una palabra: sintaxis no es semántica.",
      },
      en: {
        ask: "What does Searle want to show with the Chinese Room?",
        options: [
          "Handling symbols is not understanding them",
          "Machines will never be able to speak Chinese",
          "Understanding only takes more rules",
        ],
        why: "Whoever follows the manual answers well in Chinese without understanding a word: syntax is not semantics.",
      },
    },
    {
      es: {
        ask: "¿Qué defiende la IA Fuerte?",
        options: [
          "Una máquina podría llegar a tener mente",
          "La IA es útil, pero solo simula que piensa",
          "Una IA debe ser más rápida que el cerebro",
        ],
        why: "La idea de que solo simula es la IA Débil, la postura con la que trabaja casi toda la investigación actual.",
      },
      en: {
        ask: "What does Strong AI claim?",
        options: [
          "A machine could come to have a mind",
          "AI is useful, but it only simulates thinking",
          "An AI must be faster than the brain",
        ],
        why: "The idea that it only simulates is Weak AI, the view most current research works under.",
      },
    },
    {
      es: {
        ask: "¿Qué se quiere decir al llamar «loro estocástico» a un LLM?",
        options: [
          "Que combina patrones sin comprenderlos",
          "Que aprende a hablar imitando voces",
          "Que ya muestra indicios de conciencia",
        ],
        why: "Es la visión más escéptica. En el otro extremo, hay quien ve en los LLM indicios de comprensión.",
      },
      en: {
        ask: "What do people mean when they call an LLM a “stochastic parrot”?",
        options: [
          "That it combines patterns without understanding them",
          "That it learns to speak by imitating voices",
          "That it already shows signs of consciousness",
        ],
        why: "It is the most skeptical view. At the other end, some see signs of understanding in LLMs.",
      },
    },
  ],
  "0-1-0": [
    {
      es: {
        ask: "¿Quién acuñó el término «Inteligencia Artificial»?",
        options: [
          "John McCarthy",
          "Alan Turing",
          "Claude Shannon",
        ],
        why: "Lo usó en 1955, en la propuesta para la conferencia de Dartmouth.",
      },
      en: {
        ask: "Who coined the term “Artificial Intelligence”?",
        options: [
          "John McCarthy",
          "Alan Turing",
          "Claude Shannon",
        ],
        why: "He used it in 1955, in the proposal for the Dartmouth conference.",
      },
    },
    {
      es: {
        ask: "¿Por qué se recuerda la conferencia de Dartmouth de 1956?",
        options: [
          "Dio origen a la IA como campo de estudio",
          "Presentó la primera máquina que pasó el Test de Turing",
          "Demostró que las redes neuronales funcionaban",
        ],
        why: "De aquel verano salió la IA como disciplina propia, separada de la cibernética.",
      },
      en: {
        ask: "Why is the 1956 Dartmouth conference remembered?",
        options: [
          "It gave birth to AI as a field of study",
          "It unveiled the first machine to pass the Turing Test",
          "It proved that neural networks worked",
        ],
        why: "That summer AI became a discipline of its own, separate from cybernetics.",
      },
    },
    {
      es: {
        ask: "¿Cuál fue el gran aporte de Claude Shannon?",
        options: [
          "La teoría de la información y el bit",
          "LISP, el lenguaje clásico de la IA",
          "El primer laboratorio de IA del MIT",
        ],
        why: "LISP lo creó McCarthy, que también fundó el laboratorio del MIT junto con Minsky.",
      },
      en: {
        ask: "What was Claude Shannon's great contribution?",
        options: [
          "Information theory and the bit",
          "LISP, the classic AI language",
          "The first AI lab at MIT",
        ],
        why: "LISP was created by McCarthy, who also founded the MIT lab together with Minsky.",
      },
    },
  ],
  "0-1-1": [
    {
      es: {
        ask: "¿Qué esperaba lograr el grupo de Dartmouth con 10 personas y 2 meses?",
        options: [
          "Un avance significativo en IA",
          "Una computadora campeona de ajedrez",
          "Un traductor automático perfecto",
        ],
        why: "Eso decía la propuesta. Más de 70 años después, seguimos trabajando en ello.",
      },
      en: {
        ask: "What did the Dartmouth group hope to achieve with 10 people and 2 months?",
        options: [
          "A significant advance in AI",
          "A chess champion computer",
          "A perfect machine translator",
        ],
        why: "That is what the proposal said. More than 70 years later, we are still working on it.",
      },
    },
    {
      es: {
        ask: "¿Qué les faltaba a los pioneros de la IA en 1956?",
        options: [
          "Datos digitales y hardware potente",
          "La idea de una red de neuronas artificiales",
          "Científicos interesados en el tema",
        ],
        why: "Las redes neuronales ya existían en teoría, pero no había con qué entrenarlas.",
      },
      en: {
        ask: "What were the AI pioneers missing in 1956?",
        options: [
          "Digital data and powerful hardware",
          "The idea of a network of artificial neurons",
          "Scientists interested in the topic",
        ],
        why: "Neural networks already existed in theory, but there was nothing to train them with.",
      },
    },
    {
      es: {
        ask: "¿Qué ciclo se repitió varias veces en la historia de la IA?",
        options: [
          "Hype, inversión, decepción, invierno",
          "Invierno, hype, decepción, inversión",
          "Inversión, invierno, hype, decepción",
        ],
        why: "Se promete de más, llega el dinero, los resultados no alcanzan y los fondos se secan.",
      },
      en: {
        ask: "Which cycle repeated itself several times in AI history?",
        options: [
          "Hype, funding, disappointment, winter",
          "Winter, hype, disappointment, funding",
          "Funding, winter, hype, disappointment",
        ],
        why: "Too much is promised, money arrives, results fall short and the funds dry up.",
      },
    },
  ],
  "0-2-0": [
    {
      es: {
        ask: "¿Qué es la «sobrepromesa» en la historia de la IA?",
        options: [
          "Anunciar logros que la tecnología aún no podía dar",
          "Gastar en robots más dinero del que había disponible",
          "Publicar los resultados de un estudio sin revisarlos",
        ],
        why: "«Robots inteligentes para 1970» o «traducción perfecta en 5 años» son dos ejemplos.",
      },
      en: {
        ask: "What is “overpromising” in AI history?",
        options: [
          "Announcing feats the technology could not yet deliver",
          "Spending more money on robots than was available",
          "Publishing the results of a study without review",
        ],
        why: "“Intelligent robots by 1970” or “perfect translation in 5 years” are two examples.",
      },
    },
    {
      es: {
        ask: "Se creía que dominar el ajedrez era resolver la inteligencia. ¿Qué mostró Deep Blue?",
        options: [
          "Se puede ganar sin pensar",
          "La IA ya razonaba como un humano",
          "Las máquinas no sirven para los juegos",
        ],
        why: "Ganó por cálculo, sin entender el juego. La meta estaba mal elegida.",
      },
      en: {
        ask: "People thought mastering chess meant solving intelligence. What did Deep Blue show?",
        options: [
          "You can win without thinking",
          "AI already reasoned like a human",
          "Machines are no good at games",
        ],
        why: "It won by calculation, without understanding the game. The goal was badly chosen.",
      },
    },
    {
      es: {
        ask: "¿Qué pasaba tras cada gran decepción?",
        options: [
          "Se cortaban los fondos y el progreso se frenaba",
          "Los gobiernos invertían el doble para recuperarse",
          "Aparecía enseguida una técnica mejor",
        ],
        why: "A esos periodos se les llama inviernos de la IA, y cada uno la retrasó unos 10 años.",
      },
      en: {
        ask: "What happened after each big disappointment?",
        options: [
          "Funding was cut and progress stalled",
          "Governments invested twice as much to recover",
          "A better technique appeared right away",
        ],
        why: "Those periods are called AI winters, and each one set the field back by about 10 years.",
      },
    },
  ],
  "0-2-1": [
    {
      es: {
        ask: "¿Qué provocó el Informe Lighthill de 1973?",
        options: [
          "El Reino Unido recortó casi toda la IA",
          "Japón lanzó su plan de robots",
          "IBM empezó a construir Deep Blue",
        ],
        why: "Decía que ningún área había producido el gran impacto que se prometió.",
      },
      en: {
        ask: "What did the 1973 Lighthill Report cause?",
        options: [
          "The UK cut almost all of its AI research",
          "Japan launched its robot program",
          "IBM started building Deep Blue",
        ],
        why: "It said that no part of the field had produced the major impact that was promised.",
      },
    },
    {
      es: {
        ask: "¿Qué hundió el mercado de las máquinas LISP?",
        options: [
          "Las PCs normales ya hacían lo mismo",
          "Una ley prohibió venderlas a empresas",
          "Nadie sabía programar en LISP",
        ],
        why: "Costaban unos $100K cada una y quedaron obsoletas casi de golpe. Empezó el segundo invierno.",
      },
      en: {
        ask: "What sank the market for LISP machines?",
        options: [
          "Regular PCs could now do the same",
          "A law banned selling them to companies",
          "Nobody knew how to program in LISP",
        ],
        why: "They cost about $100K each and became obsolete almost overnight. The second winter began.",
      },
    },
    {
      es: {
        ask: "¿Qué tres fuerzas acabaron con los inviernos?",
        options: [
          "GPUs, Big Data y Deep Learning",
          "Internet, robots y sistemas expertos",
          "Móviles, videojuegos y la nube",
        ],
        why: "Con cómputo barato y datos de sobra, esta vez la tecnología sí estaba lista.",
      },
      en: {
        ask: "Which three forces ended the winters?",
        options: [
          "GPUs, Big Data and Deep Learning",
          "The internet, robots and expert systems",
          "Phones, video games and the cloud",
        ],
        why: "With cheap computing and plenty of data, this time the technology was ready.",
      },
    },
  ],
  "0-3-0": [
    {
      es: {
        ask: "¿De dónde salía el conocimiento de un sistema experto?",
        options: [
          "De reglas dictadas por especialistas",
          "De millones de ejemplos etiquetados",
          "De probar suerte y recibir premios",
        ],
        why: "Cientos o miles de reglas «SI pasa esto, ENTONCES haz aquello», escritas a mano.",
      },
      en: {
        ask: "Where did an expert system's knowledge come from?",
        options: [
          "From rules provided by specialists",
          "From millions of labeled examples",
          "From trial and error with rewards",
        ],
        why: "Hundreds or thousands of “IF this happens, THEN do that” rules, written by hand.",
      },
    },
    {
      es: {
        ask: "¿Qué pasaba con un caso que las reglas no cubrían?",
        options: [
          "El sistema fallaba",
          "El sistema escribía una regla nueva",
          "El sistema lo buscaba en internet",
        ],
        why: "No aprendían de la experiencia: cada caso nuevo exigía otra regla escrita por una persona.",
      },
      en: {
        ask: "What happened with a case the rules did not cover?",
        options: [
          "The system failed",
          "The system wrote a new rule",
          "The system looked it up online",
        ],
        why: "They did not learn from experience: every new case needed another rule written by a person.",
      },
    },
    {
      es: {
        ask: "¿Qué ventaja tiene un sistema experto frente al Machine Learning?",
        options: [
          "Puede explicar cada decisión",
          "Mejora solo cuando recibe más datos",
          "Maneja mejor la incertidumbre",
        ],
        why: "Se puede seguir regla por regla. Por eso la aviación aún usa sistemas basados en reglas.",
      },
      en: {
        ask: "What advantage does an expert system have over Machine Learning?",
        options: [
          "It can explain every decision",
          "It improves by itself with more data",
          "It handles uncertainty better",
        ],
        why: "You can follow it rule by rule. That is why aviation still uses rule-based systems.",
      },
    },
  ],
  "0-3-1": [
    {
      es: {
        ask: "¿Cómo elegía sus jugadas Deep Blue?",
        options: [
          "Calculando millones de posiciones por segundo",
          "Aprendiendo de partidas contra sí mismo",
          "Copiando el estilo de juego de Kasparov",
        ],
        why: "Fuerza bruta: 200 millones de posiciones por segundo. Aprender jugando solo llegó con AlphaGo.",
      },
      en: {
        ask: "How did Deep Blue choose its moves?",
        options: [
          "By calculating millions of positions per second",
          "By learning from games against itself",
          "By copying Kasparov's playing style",
        ],
        why: "Brute force: 200 million positions per second. Learning by self-play came with AlphaGo.",
      },
    },
    {
      es: {
        ask: "¿Por qué Deep Blue es un ejemplo de IA estrecha?",
        options: [
          "Solo sabía jugar al ajedrez",
          "Perdió la primera partida",
          "Necesitaba una supercomputadora",
        ],
        why: "Era sobrehumano en una tarea, pero no podía ni jugar a las damas.",
      },
      en: {
        ask: "Why is Deep Blue an example of narrow AI?",
        options: [
          "It could only play chess",
          "It lost the first game",
          "It needed a supercomputer",
        ],
        why: "It was superhuman at one task, but it could not even play checkers.",
      },
    },
    {
      es: {
        ask: "¿Por qué la partida 2 afectó tanto a Kasparov?",
        options: [
          "La máquina jugó como lo haría un humano",
          "La máquina ganó en solo 19 jugadas",
          "La máquina hizo una jugada ilegal",
        ],
        why: "Deep Blue rechazó ganar material y eligió una jugada tranquila. Kasparov sospechó que había ayuda humana.",
      },
      en: {
        ask: "Why did game 2 shake Kasparov so much?",
        options: [
          "The machine played the way a human would",
          "The machine won in just 19 moves",
          "The machine made an illegal move",
        ],
        why: "Deep Blue turned down material and chose a quiet move. Kasparov suspected human help.",
      },
    },
  ],
  "0-4-0": [
    {
      es: {
        ask: "Los datos llegan sin parar y en tiempo real. ¿Qué «V» del Big Data es?",
        options: [
          "Velocidad",
          "Veracidad",
          "Variedad",
        ],
        why: "Las otras son volumen, variedad (texto, imagen, video), veracidad y valor.",
      },
      en: {
        ask: "Data arrives nonstop and in real time. Which “V” of Big Data is it?",
        options: [
          "Velocity",
          "Veracity",
          "Variety",
        ],
        why: "The others are volume, variety (text, images, video), veracity and value.",
      },
    },
    {
      es: {
        ask: "Según las Leyes de Escala, ¿qué pasa al entrenar con más datos?",
        options: [
          "La IA suele rendir mejor",
          "La IA suele salir más barata",
          "La IA suele necesitar menos cómputo",
        ],
        why: "Por eso cada generación de modelos usa muchos más tokens que la anterior.",
      },
      en: {
        ask: "According to the Scaling Laws, what happens when you train with more data?",
        options: [
          "AI usually performs better",
          "AI usually gets cheaper",
          "AI usually needs less computing",
        ],
        why: "That is why each generation of models uses far more tokens than the last one.",
      },
    },
    {
      es: {
        ask: "¿Qué se lleva la mayor parte del trabajo con datos?",
        options: [
          "Limpiarlos y prepararlos",
          "Entrenar el modelo final",
          "Elegir el nombre de las columnas",
        ],
        why: "Quitar ruido y duplicados y dejarlos listos ocupa cerca del 80% del tiempo.",
      },
      en: {
        ask: "What takes up most of the work with data?",
        options: [
          "Cleaning and preparing them",
          "Training the final model",
          "Naming the columns",
        ],
        why: "Removing noise and duplicates and getting the data ready takes about 80% of the time.",
      },
    },
  ],
  "0-4-1": [
    {
      es: {
        ask: "¿Qué consiguió AlexNet en ImageNet 2012?",
        options: [
          "Bajar el error del 26% al 15%",
          "Clasificar todas las fotos sin fallos",
          "Empatar con los métodos tradicionales",
        ],
        why: "Nadie esperaba un salto así en un solo año. Todo el campo giró hacia el Deep Learning.",
      },
      en: {
        ask: "What did AlexNet achieve at ImageNet 2012?",
        options: [
          "Cutting the error from 26% to 15%",
          "Classifying every photo without mistakes",
          "Tying with the traditional methods",
        ],
        why: "Nobody expected such a leap in a single year. The whole field turned to Deep Learning.",
      },
    },
    {
      es: {
        ask: "¿Para qué sirve el Dropout?",
        options: [
          "Para que la red no memorice los ejemplos",
          "Para tener más fotos de las que aprender",
          "Para repartir el entrenamiento en dos GPUs",
        ],
        why: "Apaga neuronas al azar durante el entrenamiento. Tener más fotos es cosa del Data Augmentation.",
      },
      en: {
        ask: "What is Dropout for?",
        options: [
          "To keep the network from memorizing the examples",
          "To have more photos to learn from",
          "To split the training across two GPUs",
        ],
        why: "It switches off random neurons during training. Getting more photos is what Data Augmentation does.",
      },
    },
    {
      es: {
        ask: "¿Qué combinación hizo posible AlexNet?",
        options: [
          "GPUs, muchos datos y una red profunda",
          "Reglas, expertos y lógica formal",
          "Más programadores y más presupuesto",
        ],
        why: "Por separado ya existían. Juntos, lanzaron la IA moderna.",
      },
      en: {
        ask: "Which combination made AlexNet possible?",
        options: [
          "GPUs, lots of data and a deep network",
          "Rules, experts and formal logic",
          "More programmers and a bigger budget",
        ],
        why: "Each one already existed. Together, they launched modern AI.",
      },
    },
  ],
  "0-5-0": [
    {
      es: {
        ask: "¿Por qué la fuerza bruta no servía en el Go?",
        options: [
          "Hay demasiadas jugadas posibles",
          "Las reglas cambian en cada partida",
          "No existían partidas grabadas",
        ],
        why: "Unas 250 opciones por turno, frente a unas 35 en el ajedrez.",
      },
      en: {
        ask: "Why didn't brute force work for Go?",
        options: [
          "There are too many possible moves",
          "The rules change in every game",
          "There were no recorded games",
        ],
        why: "About 250 options per turn, versus about 35 in chess.",
      },
    },
    {
      es: {
        ask: "¿Qué hacía la «red de políticas» de AlphaGo?",
        options: [
          "Sugerir qué jugadas vale la pena mirar",
          "Estimar quién va ganando la partida",
          "Vigilar que nadie rompa las reglas",
        ],
        why: "De estimar quién va ganando se encarga la otra red, la de valor.",
      },
      en: {
        ask: "What did AlphaGo's “policy network” do?",
        options: [
          "Suggest which moves are worth looking at",
          "Estimate who is winning the game",
          "Make sure nobody breaks the rules",
        ],
        why: "Estimating who is winning is the job of the other one, the value network.",
      },
    },
    {
      es: {
        ask: "¿Qué tuvo de nuevo AlphaGo Zero?",
        options: [
          "Aprendió sin partidas humanas",
          "Usó reglas escritas por campeones",
          "Fue el primero en ganarle a Lee Sedol",
        ],
        why: "Jugando solo, en 3 días venció 100–0 a la versión que ganó a Lee Sedol.",
      },
      en: {
        ask: "What was new about AlphaGo Zero?",
        options: [
          "It learned without human games",
          "It used rules written by champions",
          "It was the first to beat Lee Sedol",
        ],
        why: "By playing itself, in 3 days it beat the version that defeated Lee Sedol 100–0.",
      },
    },
  ],
  "0-5-1": [
    {
      es: {
        ask: "¿Qué problema tenían las redes recurrentes (RNN)?",
        options: [
          "Leían palabra por palabra y olvidaban lo lejano",
          "Solo servían para reconocer fotos y dibujos",
          "Necesitaban leer el texto entero de una sola vez",
        ],
        why: "Eran lentas, porque cada palabra esperaba a la anterior, y olvidadizas con textos largos.",
      },
      en: {
        ask: "What was the problem with recurrent networks (RNNs)?",
        options: [
          "They read word by word and forgot what was far back",
          "They only worked for recognizing photos and drawings",
          "They had to read the entire text in one go",
        ],
        why: "They were slow, because each word waited for the previous one, and forgetful with long texts.",
      },
    },
    {
      es: {
        ask: "¿Cómo lee una frase un Transformer?",
        options: [
          "Mira todas las palabras a la vez",
          "Va de la última palabra a la primera",
          "Traduce cada palabra por separado",
        ],
        why: "Y presta más atención a las que importan: «duerme» se fija en «gato».",
      },
      en: {
        ask: "How does a Transformer read a sentence?",
        options: [
          "It looks at every word at once",
          "It goes from the last word to the first",
          "It translates each word separately",
        ],
        why: "And it pays more attention to the ones that matter: “sleeps” looks at “cat”.",
      },
    },
    {
      es: {
        ask: "¿Por qué el Transformer permitió modelos tan grandes?",
        options: [
          "Aprovecha las GPUs en paralelo",
          "Aprende sin necesitar datos",
          "Funciona en cualquier teléfono",
        ],
        why: "Más GPUs y más texto dieron modelos cada vez mayores: de 213M de parámetros a 175B en tres años.",
      },
      en: {
        ask: "Why did the Transformer allow such large models?",
        options: [
          "It makes full use of GPUs in parallel",
          "It learns without needing data",
          "It runs on any phone",
        ],
        why: "More GPUs and more text gave ever larger models: from 213M parameters to 175B in three years.",
      },
    },
  ],
  "0-5-2": [
    {
      es: {
        ask: "Le escribes una orden a GPT-3 (2020). ¿Qué tiende a hacer?",
        options: [
          "Seguir escribiendo el texto",
          "Negarse a contestar",
          "Pedirte más detalles",
        ],
        why: "Completar no es responder. Con InstructGPT, los modelos aprendieron a seguir instrucciones.",
      },
      en: {
        ask: "You write an instruction to GPT-3 (2020). What does it tend to do?",
        options: [
          "Keep writing the text",
          "Refuse to answer",
          "Ask you for more details",
        ],
        why: "Completing is not answering. With InstructGPT, models learned to follow instructions.",
      },
    },
    {
      es: {
        ask: "¿Qué le enseñó al modelo a seguir instrucciones?",
        options: [
          "Personas calificando sus respuestas",
          "Un diccionario con todas las órdenes",
          "Una tarjeta gráfica más rápida",
        ],
        why: "Esa técnica se llama RLHF, y la verás en la fase 4.",
      },
      en: {
        ask: "What taught the model to follow instructions?",
        options: [
          "People rating its answers",
          "A dictionary with every command",
          "A faster graphics card",
        ],
        why: "That technique is called RLHF, and you will see it in phase 4.",
      },
    },
    {
      es: {
        ask: "¿Cuál fue el gran salto de ChatGPT?",
        options: [
          "Hacer la IA útil y fácil de usar",
          "Ser el primer programa que escribía texto",
          "Ser el modelo más grande de su época",
        ],
        why: "La tecnología existía desde 2020. Un chat gratuito la llevó a ~100 millones de personas en dos meses.",
      },
      en: {
        ask: "What was ChatGPT's big leap?",
        options: [
          "Making AI useful and easy to use",
          "Being the first program to write text",
          "Being the largest model of its time",
        ],
        why: "The technology had existed since 2020. A free chat took it to ~100 million people in two months.",
      },
    },
  ],
};

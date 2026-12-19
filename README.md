# Remix of AI Roadmap Explorer

Create a web page with a interactive roadmap with the next topics

🗺️ Fase 1: El Mapa General (La Jerarquía)
Para entender dónde estás parado, imagina una serie de muñecas rusas (matrioshkas), una dentro de otra.

Inteligencia Artificial (IA): Es la esfera más grande. Es el concepto general de cualquier máquina que imita funciones cognitivas humanas (percibir, razonar, aprender).

Machine Learning (Aprendizaje Automático): Está dentro de la IA. Aquí la máquina no sigue reglas fijas programadas a mano. En su lugar, analiza datos para encontrar patrones por sí misma.

Deep Learning (Aprendizaje Profundo): Está dentro del Machine Learning. Es la tecnología que provocó el "boom" actual. Utiliza estructuras complejas (redes neuronales multicapa) para entender datos no estructurados como imágenes, audio o texto humano.

IA Generativa: Es un tipo específico de Deep Learning. La IA tradicional clasifica datos (ej: "¿es esto spam?"), mientras que la IA Generativa crea datos nuevos (texto, imágenes, código) basándose en lo que aprendió.

🧠 Fase 2: El Cerebro Digital (La Arquitectura)
¿Cómo está construido el "cerebro" que hace posible la magia?

Redes Neuronales: Son sistemas de software inspirados en el cerebro biológico. Imagina miles de nodos conectados entre sí. La información entra, pasa por capas de nodos que la procesan, y sale una respuesta. Aprenden ajustando la fuerza de esas conexiones.

Modelos: Cuando terminas de "entrenar" una red neuronal con toda la información de internet, el resultado final es un "Modelo". Es un archivo gigante que contiene todo el conocimiento comprimido y "congelado" (estático) listo para usarse. (Ejemplos: GPT-4, Llama 3, Claude).

Transformers: Es la arquitectura moderna de las IAs de texto (la "T" de ChatGPT). Antes, las IAs leían palabra por palabra linealmente. Los Transformers permiten procesar todo el texto en paralelo, lo que las hace mucho más rápidas y potentes.

Mecanismo de Atención (Attention Mechanism): Es la pieza clave del Transformer. Permite al modelo entender el contexto y las relaciones entre palabras lejanas.

Analogía: Si lees "El banco estaba cerrado por la inundación del río", la IA sabe que "banco" se refiere a la orilla y no al dinero, porque su mecanismo de atención conecta "banco" con "río" instantáneamente.

🗣️ Fase 3: El Lenguaje de la Máquina (Cómo lee)
La IA no lee letras como nosotros, procesa números y probabilidades.

Tokens: La unidad mínima de información para la IA. No son palabras exactas, sino fragmentos.

"Sol" = 1 token.

"Inteligencia" = 3 tokens.

Dato: Por eso las IAs a veces fallan al deletrear palabras al revés o hacer rimas; ellas ven tokens, no letras individuales.

Predicción del Siguiente Token (Next Token Prediction): En el fondo, un LLM (Modelo Grande de Lenguaje) es un autocompletar muy sofisticado. Calcula estadísticamente cuál es el fragmento (token) más probable que sigue al anterior.

🎛️ Fase 4: Los Controles (La Interacción)
Conceptos clave para cuando usas la herramienta.

Prompt: Es la instrucción o texto de entrada que tú le das a la IA.

Prompt Engineering: Es la técnica de redactar esos prompts de manera estratégica (dando rol, contexto y formato) para obtener el mejor resultado posible.

Contexto (Context Window): Es la "memoria de corto plazo" de la conversación actual. Cada modelo tiene un límite de cuánta información puede "tener en mente" a la vez. Si la conversación es muy larga y superas la ventana de contexto, la IA olvidará lo primero que le dijiste.

Temperatura: Es el parámetro que controla la creatividad vs. precisión.

Baja (0.1): La IA elige siempre la palabra más probable. Es predecible y lógica.

Alta (0.8 - 1.0): La IA se arriesga con palabras menos probables. Es más creativa y variada, pero propensa a errores.

🚀 Fase 5: Capacidades y Limitaciones (Avanzado)
Términos que escucharás sobre el presente y futuro de la tecnología.

Alucinaciones: Ocurren cuando la IA inventa información con total confianza. Como es una máquina de probabilidades y no de "verdad", a veces llena los vacíos de conocimiento con palabras que suenan plausibles pero son falsas.

RAG (Retrieval-Augmented Generation): Es la solución para las alucinaciones y la falta de datos privados.

Cómo funciona: Antes de responder, el sistema busca información en tus propios documentos (PDFs, base de datos), se la entrega a la IA y le dice: "Usa esta información para responder al usuario". Convierte a la IA en un analista de tus propios datos.

Agentes (Agents): El siguiente paso evolutivo. Una IA normal solo genera texto (chat). Un Agente es una IA con acceso a herramientas: puede navegar en internet, enviar emails, usar una calculadora o ejecutar código para cumplir una misión autónomamente.

AGI (Inteligencia Artificial General): Es el objetivo final teórico. Una IA que no solo es buena en una tarea específica (como escribir o programar), sino que tiene la capacidad de aprender y realizar cualquier tarea intelectual igual o mejor que un ser humano. Aún no existe.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fdb2c6fd-ed0c-43fd-a24c-e3d1fe7cca13).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

import type { Phase } from "./roadmapData";

export const roadmapPhasesEN: Phase[] = [
  {
    phaseNumber: 0,
    title: "The Origin",
    subtitle: "History of AI",
    icon: "📜",
    accentClass: "bg-chart-1/20",
    subPhases: [
      {
        title: "The Turing Test (1950)",
        definition: "Alan Turing proposes a test to measure whether a machine can exhibit intelligent behavior indistinguishable from that of a human.",
        concepts: [
          { id: "0-0-0", title: "The Imitation Game", description: "The origin of the question 'Can machines think?'" },
          { id: "0-0-1", title: "Philosophy of AI", description: "Is it real intelligence or merely simulation?" },
        ],
      },
      {
        title: "The Dartmouth Conference (1956)",
        definition: "The event where the term 'Artificial Intelligence' was officially coined and its foundations as a field of study were established.",
        concepts: [
          { id: "0-1-0", title: "Founding Fathers", description: "John McCarthy, Marvin Minsky, Claude Shannon and Nathaniel Rochester, the organizers." },
          { id: "0-1-1", title: "Naïve Optimism", description: "They proposed making a significant advance in a single summer toward machines that use language and solve problems." },
        ],
      },
      {
        title: "The AI Winters",
        definition: "Periods (1970s and 1980s) when interest and funding dropped sharply because expectations exceeded the technology of the time.",
        concepts: [
          { id: "0-2-0", title: "Overpromise", description: "The disappointment of failing to build intelligent robots quickly." },
          { id: "0-2-1", title: "Funding Cuts", description: "Governments and corporations drastically cut investment." },
        ],
      },
      {
        title: "Expert Systems & Deep Blue (1980s–90s)",
        definition: "The transition from rule-based AI ('if this happens, do that') to high-profile milestones.",
        concepts: [
          { id: "0-3-0", title: "Expert Systems", description: "AIs that replicated the knowledge of a professional in a very specific domain." },
          { id: "0-3-1", title: "Deep Blue vs. Kasparov (1997)", description: "The first time a machine defeated the reigning world chess champion in a full match." },
        ],
      },
      {
        title: "The Deep Learning Revolution & ImageNet (2012)",
        definition: "The moment when hardware (GPUs) and massive datasets enabled neural networks to finally and clearly outperform earlier methods in computer vision.",
        concepts: [
          { id: "0-4-0", title: "Big Data", description: "The fuel of modern AI." },
          { id: "0-4-1", title: "AlexNet", description: "The model that proved Deep Learning was the way forward." },
        ],
      },
      {
        title: "From AlphaGo to ChatGPT (2016–2022)",
        definition: "Six years in which Deep Learning beat the best at Go, found its defining architecture and reached millions of people.",
        concepts: [
          { id: "0-5-0", title: "AlphaGo (2016)", description: "The machine that learned to play Go and beat Lee Sedol with moves nobody expected." },
          { id: "0-5-1", title: "Attention Is All You Need (2017)", description: "The paper that introduced the Transformer, the architecture behind GPT, Claude and Gemini." },
          { id: "0-5-2", title: "The ChatGPT Moment (2022)", description: "How a free chat took AI to 100 million people in about two months." },
        ],
      },
    ],
  },
  {
    phaseNumber: 1,
    title: "The Ecosystem",
    subtitle: "Hierarchy & Branches",
    icon: "🗺️",
    accentClass: "bg-primary/20",
    subPhases: [
      {
        title: "Artificial Intelligence (AI)",
        definition: "The complete theoretical field of building machines that think or act rationally.",
        concepts: [
          { id: "1-0-0", title: "Narrow AI (ANI)", description: "Systems that can only perform one specific task (play chess, recommend movies). It is the only type that exists today." },
          { id: "1-0-1", title: "Symbolic AI (GOFAI)", description: "'Classical AI.' Based on strict logical rules of 'If X then Y.' Data-driven learning dominates today, although rules are still used in critical systems." },
        ],
      },
      {
        title: "Machine Learning",
        definition: "The paradigm where the machine extracts its own rules by reading historical examples.",
        concepts: [
          { id: "1-1-0", title: "Supervised Learning", description: "Teaching with labeled examples (e.g., showing 1,000 photos labeled 'cat')." },
          { id: "1-1-1", title: "Unsupervised Learning", description: "Giving the machine raw data and asking it to find groups or anomalies on its own." },
          { id: "1-1-2", title: "Reinforcement Learning (RL)", description: "Training through virtual rewards and penalties, like training a dog. Widely used in robotics and video games." },
        ],
      },
      {
        title: "Deep Learning",
        definition: "The branch of Machine Learning that uses multiple layers of 'neurons' to process complex data.",
        concepts: [
          { id: "1-2-0", title: "Computer Vision (CV)", description: "Extracting meaning from pixels (facial recognition, self-driving cars)." },
          { id: "1-2-1", title: "Natural Language Processing (NLP)", description: "The ability to read, understand grammar, and classify human text." },
        ],
      },
      {
        title: "Generative & Predictive AI",
        definition: "The current division of enterprise tools.",
        concepts: [
          { id: "1-3-0", title: "Predictive AI", description: "Analyzes the past to predict the future (e.g., forecasting sales, detecting credit-card fraud)." },
          { id: "1-3-1", title: "Generative AI (GenAI)", description: "Analyzes the past to create something entirely new (text, code, images)." },
        ],
      },
    ],
  },
  {
    phaseNumber: 2,
    title: "The Internal Architecture",
    subtitle: "The Brain",
    icon: "🧠",
    accentClass: "bg-chart-2/30",
    subPhases: [
      {
        title: "Neural Networks & Parameters",
        definition: "The biologically inspired structure and its measurable 'connections.'",
        concepts: [
          { id: "2-0-0", title: "Nodes / Weights / Biases", description: "The three fundamental pieces. The 'node' receives data, the 'weight' decides how important that data is, and the 'bias' adjusts the final result." },
          { id: "2-0-1", title: "Latent Space", description: "The incomprehensible 'mental world' where the AI compresses and stores concepts—a mathematical dimension where ideas live before becoming words or images." },
        ],
      },
      {
        title: "Embeddings & Vectors",
        definition: "The translation of abstract concepts into coordinates in a multidimensional map.",
        concepts: [
          { id: "2-1-2", title: "Embeddings", description: "Turning words, sentences or images into lists of numbers, so that similar things end up close together." },
          { id: "2-1-0", title: "Vector Database", description: "A special type of database designed exclusively for storing and quickly searching these coordinates." },
          { id: "2-1-1", title: "Cosine Similarity", description: "The technique the AI uses to measure how close one coordinate is to another, determining whether two things mean the same." },
        ],
      },
      {
        title: "Model Types (Architectures)",
        definition: "The different ways of packaging an AI.",
        concepts: [
          { id: "2-2-0", title: "Foundation Models (LLMs)", description: "Massive general-purpose models (GPT, Claude, Gemini families)." },
          { id: "2-2-1", title: "SLMs (Small Language Models)", description: "Compact, efficient models designed to run offline directly on your phone or computer." },
          { id: "2-2-2", title: "Mixture of Experts (MoE)", description: "Instead of activating the whole model, a 'router' picks a few 'experts' (sub-networks) out of many for each token. The model has a huge number of parameters but only uses a fraction at each step, saving compute." },
          { id: "2-2-3", title: "Open Weights vs. Open Source", description: "Most 'free' AIs share only the final brain (the weights), not their training data or code, so they are not truly 'Open Source' in the traditional sense." },
        ],
      },
    ],
  },
  {
    phaseNumber: 3,
    title: "Processing",
    subtitle: "How It Thinks",
    icon: "💭",
    accentClass: "bg-chart-3/40",
    subPhases: [
      {
        title: "Tokens & Technical Memory",
        definition: "Managing the data input.",
        concepts: [
          { id: "3-0-0", title: "Tokenization", description: "Splitting text into fragments (tokens): common words stay whole and rare words are broken into pieces, based on frequency." },
          { id: "3-0-1", title: "K-V Cache (Key-Value Cache)", description: "The model's working memory while it generates text: it stores the keys and values (K and V) of tokens already processed so they don't have to be recomputed for every new token." },
        ],
      },
      {
        title: "Transformers & Attention",
        definition: "The heart of text comprehension.",
        concepts: [
          { id: "3-1-0", title: "Self-Attention Mechanism", description: "The AI reviews the entire sentence and assigns an 'importance score' to each word relative to the others." },
          { id: "3-1-1", title: "Context Window", description: "The limit on how many tokens the model can process at once (instructions + history + response). Anything outside the window is simply not seen." },
        ],
      },
      {
        title: "Reasoning: System 1 vs. System 2",
        definition: "The latest evolutionary leap in how models respond.",
        concepts: [
          { id: "3-2-0", title: "System 1 (Fast Thinking)", description: "Traditional models. They respond instantly using statistical intuition (next-token prediction)." },
          { id: "3-2-1", title: "System 2 (Slow Thinking / Reasoning Models)", description: "Reasoning models (such as o1 or DeepSeek-R1) that generate a chain of reasoning before answering." },
          { id: "3-2-2", title: "Chain of Thought (CoT)", description: "A visible or hidden chain of reasoning. The model writes out its logical steps and corrects itself before showing you the final answer." },
        ],
      },
    ],
  },
  {
    phaseNumber: 4,
    title: "Control, Training & Safety",
    subtitle: "Education & Security",
    icon: "🎛️",
    accentClass: "bg-chart-4/30",
    subPhases: [
      {
        title: "The Training Cycle",
        definition: "The three life phases of a model.",
        concepts: [
          { id: "4-0-0", title: "Pre-training", description: "Ingesting terabytes of raw internet data to learn grammar and facts. The result is a 'Base Model' (hard to use; it only autocompletes)." },
          { id: "4-0-1", title: "Fine-Tuning (SFT)", description: "Teaching the model to behave as a chat assistant by providing 'Question → Answer' formatted examples." },
          { id: "4-0-2", title: "RLHF", description: "Humans rate the AI's responses ('this was helpful,' 'this was offensive') to shape its values." },
          { id: "4-0-3", title: "RLAIF (Constitutional AI)", description: "Using another AI (instead of humans) to rate and align the model based on a 'constitution' or list of ethical rules." },
        ],
      },
      {
        title: "Prompting & Inference Parameters",
        definition: "The user's manual controls.",
        concepts: [
          { id: "4-1-3", title: "Prompt Engineering", description: "How to ask so you get good answers: context, format, examples, and trial and error." },
          { id: "4-1-0", title: "System Prompt", description: "The invisible, pre-configured rules (e.g., 'Do not give medical advice')." },
          { id: "4-1-1", title: "Temperature", description: "Controls randomness. Near 0 it almost always picks the most likely word; higher values (1 or more) give more varied and riskier answers." },
          { id: "4-1-2", title: "Top-P & Top-K", description: "Filters that discard the least likely options when choosing the next word, preventing the AI from saying nonsensical things." },
        ],
      },
      {
        title: "Safety & Filters",
        definition: "The corporate guardrails.",
        concepts: [
          { id: "4-2-0", title: "Guardrails", description: "Parallel systems that review your prompt and the AI's response. If they detect violations (violence, hate), they block the message." },
          { id: "4-2-1", title: "Jailbreak", description: "Techniques used by humans to trick the Guardrails and force the AI to break its rules." },
        ],
      },
    ],
  },
  {
    phaseNumber: 5,
    title: "Complex Systems",
    subtitle: "The Present & Future",
    icon: "🚀",
    accentClass: "bg-destructive/20",
    subPhases: [
      {
        title: "RAG (Retrieval-Augmented Generation)",
        definition: "Reducing hallucinations by giving the AI a library of documents to consult.",
        concepts: [
          { id: "5-0-2", title: "Hallucinations", description: "When the AI makes things up with total confidence: why it happens, real cases and how to reduce it." },
          { id: "5-0-0", title: "Semantic Chunking", description: "Breaking your PDFs into logical paragraphs (chunks) so the AI can read them easily." },
          { id: "5-0-1", title: "Grounding", description: "Making the AI base its answer on the retrieved sources (and cite them) instead of on its memory." },
        ],
      },
      {
        title: "Agents & Workflows (Agentic AI)",
        definition: "Programs where the AI makes active decisions.",
        concepts: [
          { id: "5-1-0", title: "Tool Calling (Function Calling)", description: "The AI's ability to generate a structured command to perform an action (e.g., turn on a smart light)." },
          { id: "5-1-1", title: "Router Agent", description: "A fast AI that reads your request and decides which specialized AI should handle the work." },
          { id: "5-1-2", title: "Orchestration", description: "Coordinating several specialized agents (in sequence, in a hierarchy, or by debating) to solve a complex problem." },
        ],
      },
      {
        title: "Deep Research & Multimodality",
        definition: "High-level cognitive abilities.",
        concepts: [
          { id: "5-2-0", title: "Recursive Web Browsing", description: "The core of Deep Research. The AI searches Google, reads an article, realizes context is missing, generates a new search on its own, and repeats until the topic is exhausted." },
          { id: "5-2-1", title: "Native Multimodality", description: "The model understands sound waves or pixels directly, enabling it to capture tones of voice, sarcasm, or subtle visual details with lower latency." },
        ],
      },
      {
        title: "The Theoretical Horizon",
        definition: "Where the industry is headed long-term.",
        concepts: [
          { id: "5-3-0", title: "AGI (Artificial General Intelligence)", description: "Systems that can learn and perform any human cognitive task." },
          { id: "5-3-1", title: "ASI (Artificial Superintelligence)", description: "The point where AI surpasses the combined capacity of all human minds, capable of inventing new physics or genetic cures on its own." },
        ],
      },
    ],
  },
];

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
          { title: "The Imitation Game", description: "The origin of the question 'Can machines think?'" },
          { title: "Philosophy of AI", description: "Is it real intelligence or merely simulation?" },
        ],
      },
      {
        title: "The Dartmouth Conference (1956)",
        definition: "The event where the term 'Artificial Intelligence' was officially coined and its foundations as a field of study were established.",
        concepts: [
          { title: "Founding Fathers", description: "John McCarthy, Marvin Minsky, Claude Shannon." },
          { title: "Naïve Optimism", description: "They believed they could solve most of the problem in a single summer." },
        ],
      },
      {
        title: "The AI Winters",
        definition: "Periods (1970s and 1980s) when interest and funding disappeared because expectations exceeded the technology of the time.",
        concepts: [
          { title: "Overpromise", description: "The disappointment of failing to build intelligent robots quickly." },
          { title: "Funding Cuts", description: "Governments and corporations stopped investing." },
        ],
      },
      {
        title: "Expert Systems & Deep Blue (1980s–90s)",
        definition: "The transition from rule-based AI ('if this happens, do that') to high-profile milestones.",
        concepts: [
          { title: "Expert Systems", description: "AIs that replicated the knowledge of a professional in a very specific domain." },
          { title: "Deep Blue vs. Kasparov (1997)", description: "The first time a machine defeated the world chess champion." },
        ],
      },
      {
        title: "The Deep Learning Revolution & ImageNet (2012)",
        definition: "The moment when hardware (GPUs) and massive datasets enabled neural networks to finally outperform every other method.",
        concepts: [
          { title: "Big Data", description: "The fuel of modern AI." },
          { title: "AlexNet", description: "The model that proved Deep Learning was the way forward." },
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
          { title: "Narrow AI (ANI)", description: "Systems that can only perform one specific task (play chess, recommend movies). It is the only type that exists today." },
          { title: "Symbolic AI (GOFAI)", description: "'Classical AI.' Based on strict logical rules of 'If X then Y.' It has been almost entirely replaced by data-driven learning." },
        ],
      },
      {
        title: "Machine Learning",
        definition: "The paradigm where the machine extracts its own rules by reading historical examples.",
        concepts: [
          { title: "Supervised Learning", description: "Teaching with labeled examples (e.g., showing 1,000 photos labeled 'cat')." },
          { title: "Unsupervised Learning", description: "Giving the machine raw data and asking it to find groups or anomalies on its own." },
          { title: "Reinforcement Learning (RL)", description: "Training through virtual rewards and penalties, like training a dog. Widely used in robotics and video games." },
        ],
      },
      {
        title: "Deep Learning",
        definition: "The branch of Machine Learning that uses multiple layers of 'neurons' to process complex data.",
        concepts: [
          { title: "Computer Vision (CV)", description: "Extracting meaning from pixels (facial recognition, self-driving cars)." },
          { title: "Natural Language Processing (NLP)", description: "The ability to read, understand grammar, and classify human text." },
        ],
      },
      {
        title: "Generative & Predictive AI",
        definition: "The current division of enterprise tools.",
        concepts: [
          { title: "Predictive AI", description: "Analyzes the past to predict the future (e.g., forecasting sales, detecting credit-card fraud)." },
          { title: "Generative AI (GenAI)", description: "Analyzes the past to create something entirely new (text, code, images)." },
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
          { title: "Nodes / Weights / Biases", description: "The three fundamental pieces. The 'node' receives data, the 'weight' decides how important that data is, and the 'bias' adjusts the final result." },
          { title: "Latent Space", description: "The incomprehensible 'mental world' where the AI compresses and stores concepts—a mathematical dimension where ideas live before becoming words or images." },
        ],
      },
      {
        title: "Embeddings & Vectors",
        definition: "The translation of abstract concepts into coordinates in a multidimensional map.",
        concepts: [
          { title: "Vector Database", description: "A special type of database designed exclusively for storing and quickly searching these coordinates." },
          { title: "Cosine Similarity", description: "The technique the AI uses to measure how close one coordinate is to another, determining whether two things mean the same." },
        ],
      },
      {
        title: "Model Types (Architectures)",
        definition: "The different ways of packaging an AI.",
        concepts: [
          { title: "Foundation Models (LLMs)", description: "Massive general-purpose models (GPT-4, Claude, Gemini)." },
          { title: "SLMs (Small Language Models)", description: "Compact, efficient models designed to run offline directly on your phone or computer." },
          { title: "Mixture of Experts (MoE)", description: "Instead of one giant brain, the model is a team of 'mini-experts.' When you ask a coding question, only the coding expert activates, saving energy and time." },
          { title: "Open Weights vs. Open Source", description: "Most 'free' AIs share only the final brain (the weights), not their training code, so they are not truly 'Open Source' in the traditional sense." },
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
          { title: "Tokenization", description: "Breaking words into syllables or letters depending on their rarity." },
          { title: "K-V Cache (Key-Value Cache)", description: "The AI's RAM during your chat; it stores previous calculations so it doesn't have to re-read the entire conversation history with every new message." },
        ],
      },
      {
        title: "Transformers & Attention",
        definition: "The heart of text comprehension.",
        concepts: [
          { title: "Self-Attention Mechanism", description: "The AI reviews the entire sentence and assigns an 'importance score' to each word relative to the others." },
          { title: "Context Window", description: "The strict limit on how many tokens the K-V Cache can hold before suffering 'Catastrophic Forgetting.'" },
        ],
      },
      {
        title: "Reasoning: System 1 vs. System 2",
        definition: "The latest evolutionary leap in how models respond.",
        concepts: [
          { title: "System 1 (Fast Thinking)", description: "Traditional models. They respond instantly using statistical intuition (next-token prediction)." },
          { title: "System 2 (Slow Thinking / Reasoning Models)", description: "Models like o1 or R1. They pause to think." },
          { title: "Chain of Thought (CoT)", description: "A visible or hidden chain of reasoning. The model writes out its logical steps and corrects itself before showing you the final answer." },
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
          { title: "Pre-training", description: "Ingesting terabytes of raw internet data to learn grammar and facts. The result is a 'Base Model' (hard to use; it only autocompletes)." },
          { title: "Fine-Tuning (SFT)", description: "Teaching the model to behave as a chat assistant by providing 'Question → Answer' formatted examples." },
          { title: "RLHF", description: "Humans rate the AI's responses ('this was helpful,' 'this was offensive') to shape its values." },
          { title: "RLAIF (Constitutional AI)", description: "Using another AI (instead of humans) to rate and align the model based on a 'constitution' or list of ethical rules." },
        ],
      },
      {
        title: "Prompting & Inference Parameters",
        definition: "The user's manual controls.",
        concepts: [
          { title: "System Prompt", description: "The invisible, pre-configured rules (e.g., 'Do not give medical advice')." },
          { title: "Temperature", description: "Controls randomness. 0.0 is the most conservative answer; 1.0 is highly creative and risky." },
          { title: "Top-P & Top-K", description: "Filters that trim rare words before applying temperature, preventing the AI from saying nonsensical things." },
        ],
      },
      {
        title: "Safety & Filters",
        definition: "The corporate guardrails.",
        concepts: [
          { title: "Guardrails", description: "Parallel systems that review your prompt and the AI's response. If they detect violations (violence, hate), they block the message." },
          { title: "Jailbreak", description: "Techniques used by humans to trick the Guardrails and force the AI to break its rules." },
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
        definition: "Eliminating hallucinations by giving the AI a private library.",
        concepts: [
          { title: "Semantic Chunking", description: "Breaking your PDFs into logical paragraphs (chunks) so the AI can read them easily." },
          { title: "Grounding", description: "Algorithmically forcing the AI to explicitly cite the exact paragraph from your documents where it found the answer." },
        ],
      },
      {
        title: "Agents & Workflows (Agentic AI)",
        definition: "Programs where the AI makes active decisions.",
        concepts: [
          { title: "Tool Calling (Function Calling)", description: "The AI's ability to generate a structured command to perform an action (e.g., turn on a smart light)." },
          { title: "Router Agent", description: "A fast AI that reads your request and decides which specialized AI should handle the work." },
          { title: "Orchestration", description: "Systems where multiple agents debate among themselves to solve a complex problem." },
        ],
      },
      {
        title: "Deep Research & Multimodality",
        definition: "High-level cognitive abilities.",
        concepts: [
          { title: "Recursive Web Browsing", description: "The core of Deep Research. The AI searches Google, reads an article, realizes context is missing, generates a new search on its own, and repeats until the topic is exhausted." },
          { title: "Native Multimodality", description: "The model understands sound waves or pixels directly, enabling it to capture tones of voice, sarcasm, or subtle visual details with zero latency." },
        ],
      },
      {
        title: "The Theoretical Horizon",
        definition: "Where the industry is headed long-term.",
        concepts: [
          { title: "AGI (Artificial General Intelligence)", description: "Systems that can learn and perform any human cognitive task." },
          { title: "ASI (Artificial Superintelligence)", description: "The point where AI surpasses the combined capacity of all human minds, capable of inventing new physics or genetic cures on its own." },
        ],
      },
    ],
  },
];

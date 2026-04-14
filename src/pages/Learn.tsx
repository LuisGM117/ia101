import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/useProgress";
import { useLanguage } from "@/hooks/useLanguage";
import { PageTransition } from "@/components/PageTransition";
import { LearnAIEstrecha } from "@/components/lessons/LearnAIEstrecha";
import { LearnIASimbolica } from "@/components/lessons/LearnIASimbolica";
import { LearnSupervisado } from "@/components/lessons/LearnSupervisado";
import { LearnNoSupervisado } from "@/components/lessons/LearnNoSupervisado";
import { LearnRefuerzo } from "@/components/lessons/LearnRefuerzo";
import { LearnVisionComputadora } from "@/components/lessons/LearnVisionComputadora";
import { LearnNLP } from "@/components/lessons/LearnNLP";
import { LearnIAPredictiva } from "@/components/lessons/LearnIAPredictiva";
import { LearnIAGenerativa } from "@/components/lessons/LearnIAGenerativa";
import { LearnNodosPesos } from "@/components/lessons/LearnNodosPesos";
import { LearnEspacioLatente } from "@/components/lessons/LearnEspacioLatente";
import { LearnBDVectorial } from "@/components/lessons/LearnBDVectorial";
import { LearnSimilitudCoseno } from "@/components/lessons/LearnSimilitudCoseno";
import { LearnLLMs } from "@/components/lessons/LearnLLMs";
import { LearnSLMs } from "@/components/lessons/LearnSLMs";
import { LearnMoE } from "@/components/lessons/LearnMoE";
import { LearnPesosAbiertos } from "@/components/lessons/LearnPesosAbiertos";
import { LearnTokenizacion, LearnKVCache, LearnSelfAttention, LearnVentanaContexto, LearnSystem1, LearnSystem2, LearnCoT } from "@/components/lessons/Phase3Lessons";
import { LearnPreEntrenamiento, LearnFineTuning, LearnRLHF, LearnRLAIF, LearnSystemPrompt, LearnTemperatura, LearnTopPK, LearnGuardrails, LearnJailbreak } from "@/components/lessons/Phase4Lessons";
import { LearnSemanticChunking, LearnGrounding, LearnToolCalling, LearnAgenteRouter, LearnOrquestacion, LearnNavegacionWeb, LearnMultimodalidad, LearnAGI, LearnASI } from "@/components/lessons/Phase5Lessons";
import { LearnJuegoImitacion } from "@/components/lessons/LearnJuegoImitacion";
import { LearnFilosofiaIA } from "@/components/lessons/LearnFilosofiaIA";
import { LearnPadresFundadores } from "@/components/lessons/LearnPadresFundadores";
import { LearnOptimismoIngenuo } from "@/components/lessons/LearnOptimismoIngenuo";
import { LearnSobrepromesa } from "@/components/lessons/LearnSobrepromesa";
import { LearnCortesFondos } from "@/components/lessons/LearnCortesFondos";
import { LearnSistemasExpertos } from "@/components/lessons/LearnSistemasExpertos";
import { LearnDeepBlue } from "@/components/lessons/LearnDeepBlue";
import { LearnBigData } from "@/components/lessons/LearnBigData";
import { LearnAlexNet } from "@/components/lessons/LearnAlexNet";

const lessonComponents: Record<string, React.FC> = {
  "0-0-0": LearnJuegoImitacion,
  "0-0-1": LearnFilosofiaIA,
  "0-1-0": LearnPadresFundadores,
  "0-1-1": LearnOptimismoIngenuo,
  "0-2-0": LearnSobrepromesa,
  "0-2-1": LearnCortesFondos,
  "0-3-0": LearnSistemasExpertos,
  "0-3-1": LearnDeepBlue,
  "0-4-0": LearnBigData,
  "0-4-1": LearnAlexNet,
  "1-0-0": LearnAIEstrecha,
  "1-0-1": LearnIASimbolica,
  "1-1-0": LearnSupervisado,
  "1-1-1": LearnNoSupervisado,
  "1-1-2": LearnRefuerzo,
  "1-2-0": LearnVisionComputadora,
  "1-2-1": LearnNLP,
  "1-3-0": LearnIAPredictiva,
  "1-3-1": LearnIAGenerativa,
  "2-0-0": LearnNodosPesos,
  "2-0-1": LearnEspacioLatente,
  "2-1-0": LearnBDVectorial,
  "2-1-1": LearnSimilitudCoseno,
  "2-2-0": LearnLLMs,
  "2-2-1": LearnSLMs,
  "2-2-2": LearnMoE,
  "2-2-3": LearnPesosAbiertos,
  "3-0-0": LearnTokenizacion,
  "3-0-1": LearnKVCache,
  "3-1-0": LearnSelfAttention,
  "3-1-1": LearnVentanaContexto,
  "3-2-0": LearnSystem1,
  "3-2-1": LearnSystem2,
  "3-2-2": LearnCoT,
  "4-0-0": LearnPreEntrenamiento,
  "4-0-1": LearnFineTuning,
  "4-0-2": LearnRLHF,
  "4-0-3": LearnRLAIF,
  "4-1-0": LearnSystemPrompt,
  "4-1-1": LearnTemperatura,
  "4-1-2": LearnTopPK,
  "4-2-0": LearnGuardrails,
  "4-2-1": LearnJailbreak,
  "5-0-0": LearnSemanticChunking,
  "5-0-1": LearnGrounding,
  "5-1-0": LearnToolCalling,
  "5-1-1": LearnAgenteRouter,
  "5-1-2": LearnOrquestacion,
  "5-2-0": LearnNavegacionWeb,
  "5-2-1": LearnMultimodalidad,
  "5-3-0": LearnAGI,
  "5-3-1": LearnASI,
};

const lessonTitlesES: Record<string, string> = {
  "0-0-0": "Juego de la Imitación",
  "0-0-1": "Filosofía de la IA",
  "0-1-0": "Padres Fundadores",
  "0-1-1": "Optimismo Ingenuo",
  "0-2-0": "Sobrepromesa",
  "0-2-1": "Cortes de Fondos",
  "0-3-0": "Sistemas Expertos",
  "0-3-1": "Deep Blue vs. Kasparov",
  "0-4-0": "Big Data",
  "0-4-1": "AlexNet",
  "1-0-0": "IA Estrecha (ANI)",
  "1-0-1": "IA Simbólica (GOFAI)",
  "1-1-0": "Aprendizaje Supervisado",
  "1-1-1": "Aprendizaje No Supervisado",
  "1-1-2": "Aprendizaje por Refuerzo (RL)",
  "1-2-0": "Visión por Computadora (CV)",
  "1-2-1": "Procesamiento de Lenguaje Natural (NLP)",
  "1-3-0": "IA Predictiva",
  "1-3-1": "IA Generativa (GenAI)",
  "2-0-0": "Nodos, Pesos y Sesgos",
  "2-0-1": "Espacio Latente",
  "2-1-0": "Base de Datos Vectorial",
  "2-1-1": "Similitud del Coseno",
  "2-2-0": "Modelos Fundacionales (LLMs)",
  "2-2-1": "SLMs (Small Language Models)",
  "2-2-2": "Mixture of Experts (MoE)",
  "2-2-3": "Pesos Abiertos vs. Código Abierto",
  "3-0-0": "Tokenización",
  "3-0-1": "K-V Cache",
  "3-1-0": "Mecanismo de Auto-Atención",
  "3-1-1": "Ventana de Contexto",
  "3-2-0": "System 1 (Pensamiento Rápido)",
  "3-2-1": "System 2 (Pensamiento Lento)",
  "3-2-2": "Chain of Thought (CoT)",
  "4-0-0": "Pre-entrenamiento",
  "4-0-1": "Fine-Tuning (SFT)",
  "4-0-2": "RLHF",
  "4-0-3": "RLAIF (Constitutional AI)",
  "4-1-0": "System Prompt",
  "4-1-1": "Temperatura",
  "4-1-2": "Top-P y Top-K",
  "4-2-0": "Guardrails (Barandillas)",
  "4-2-1": "Jailbreak",
  "5-0-0": "Semantic Chunking",
  "5-0-1": "Grounding (Anclaje)",
  "5-1-0": "Tool Calling",
  "5-1-1": "Agente Enrutador (Router)",
  "5-1-2": "Orquestación",
  "5-2-0": "Navegación Web Recursiva",
  "5-2-1": "Multimodalidad Nativa",
  "5-3-0": "AGI (Inteligencia Artificial General)",
  "5-3-1": "ASI (Súper Inteligencia Artificial)",
};

const lessonTitlesEN: Record<string, string> = {
  "0-0-0": "The Imitation Game",
  "0-0-1": "Philosophy of AI",
  "0-1-0": "Founding Fathers",
  "0-1-1": "Naïve Optimism",
  "0-2-0": "Overpromise",
  "0-2-1": "Funding Cuts",
  "0-3-0": "Expert Systems",
  "0-3-1": "Deep Blue vs. Kasparov",
  "0-4-0": "Big Data",
  "0-4-1": "AlexNet",
  "1-0-0": "Narrow AI (ANI)",
  "1-0-1": "Symbolic AI (GOFAI)",
  "1-1-0": "Supervised Learning",
  "1-1-1": "Unsupervised Learning",
  "1-1-2": "Reinforcement Learning (RL)",
  "1-2-0": "Computer Vision (CV)",
  "1-2-1": "Natural Language Processing (NLP)",
  "1-3-0": "Predictive AI",
  "1-3-1": "Generative AI (GenAI)",
  "2-0-0": "Nodes, Weights & Biases",
  "2-0-1": "Latent Space",
  "2-1-0": "Vector Database",
  "2-1-1": "Cosine Similarity",
  "2-2-0": "Foundation Models (LLMs)",
  "2-2-1": "SLMs (Small Language Models)",
  "2-2-2": "Mixture of Experts (MoE)",
  "2-2-3": "Open Weights vs. Open Source",
  "3-0-0": "Tokenization",
  "3-0-1": "K-V Cache",
  "3-1-0": "Self-Attention Mechanism",
  "3-1-1": "Context Window",
  "3-2-0": "System 1 (Fast Thinking)",
  "3-2-1": "System 2 (Slow Thinking)",
  "3-2-2": "Chain of Thought (CoT)",
  "4-0-0": "Pre-training",
  "4-0-1": "Fine-Tuning (SFT)",
  "4-0-2": "RLHF",
  "4-0-3": "RLAIF (Constitutional AI)",
  "4-1-0": "System Prompt",
  "4-1-1": "Temperature",
  "4-1-2": "Top-P & Top-K",
  "4-2-0": "Guardrails",
  "4-2-1": "Jailbreak",
  "5-0-0": "Semantic Chunking",
  "5-0-1": "Grounding",
  "5-1-0": "Tool Calling",
  "5-1-1": "Router Agent",
  "5-1-2": "Orchestration",
  "5-2-0": "Recursive Web Browsing",
  "5-2-1": "Native Multimodality",
  "5-3-0": "AGI (Artificial General Intelligence)",
  "5-3-1": "ASI (Artificial Superintelligence)",
};

const Learn = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toggleItem, isCompleted } = useProgress();
  const { lang, t } = useLanguage();
  const lessonTitles = lang === "en" ? lessonTitlesEN : lessonTitlesES;

  if (!id || !lessonComponents[id]) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground text-lg">{t("learn.notFound")}</p>
          <Button variant="outline" onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4 mr-2" /> {t("btn.return")}
          </Button>
        </div>
      </div>
    );
  }

  const LessonComponent = lessonComponents[id];
  const completed = isCompleted(id);

  const handleComplete = () => {
    if (!completed) {
      // Navigate back with state so Index auto-completes with animations
      navigate("/", { state: { autoCompleteId: id } });
    } else {
      navigate("/");
    }
  };

  return (
    <PageTransition>
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">{t("btn.back")}</span>
          </button>
          <h1 className="text-sm font-bold text-foreground hidden sm:block">
            {lessonTitles[id]}
          </h1>
          <Button
            size="sm"
            onClick={handleComplete}
            className={completed ? "bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30" : "hover:scale-105 hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all duration-300"}
          >
            {completed ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-1" /> {t("btn.completed")}
              </>
            ) : (
              t("btn.markComplete")
            )}
          </Button>
        </div>
      </div>

      {/* Lesson content */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <LessonComponent />
      </div>
    </div>
    </PageTransition>
  );
};

export default Learn;

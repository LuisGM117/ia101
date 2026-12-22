import { lazy, type ComponentType, type LazyExoticComponent } from "react";

// Single source of truth for which concepts have an interactive lesson.
// Keys are the stable concept ids from src/data/roadmapData.ts.
// Lessons are loaded on demand, so the roadmap page doesn't download all of them.

type Lesson = LazyExoticComponent<ComponentType>;

function fromModule<M extends Record<string, unknown>>(loader: () => Promise<M>, exportName: keyof M & string): Lesson {
  return lazy(() => loader().then((m) => ({ default: m[exportName] as ComponentType })));
}

export const lessonComponents: Record<string, Lesson> = {
  "0-0-0": fromModule(() => import("./LearnJuegoImitacion"), "LearnJuegoImitacion"),
  "0-0-1": fromModule(() => import("./LearnFilosofiaIA"), "LearnFilosofiaIA"),
  "0-1-0": fromModule(() => import("./LearnPadresFundadores"), "LearnPadresFundadores"),
  "0-1-1": fromModule(() => import("./LearnOptimismoIngenuo"), "LearnOptimismoIngenuo"),
  "0-2-0": fromModule(() => import("./LearnSobrepromesa"), "LearnSobrepromesa"),
  "0-2-1": fromModule(() => import("./LearnCortesFondos"), "LearnCortesFondos"),
  "0-3-0": fromModule(() => import("./LearnSistemasExpertos"), "LearnSistemasExpertos"),
  "0-3-1": fromModule(() => import("./LearnDeepBlue"), "LearnDeepBlue"),
  "0-4-0": fromModule(() => import("./LearnBigData"), "LearnBigData"),
  "0-4-1": fromModule(() => import("./LearnAlexNet"), "LearnAlexNet"),
  "0-5-0": fromModule(() => import("./LearnAlphaGo"), "LearnAlphaGo"),
  "0-5-1": fromModule(() => import("./LearnAttentionPaper"), "LearnAttentionPaper"),
  "0-5-2": fromModule(() => import("./LearnMomentoChatGPT"), "LearnMomentoChatGPT"),
  "1-0-0": fromModule(() => import("./LearnAIEstrecha"), "LearnAIEstrecha"),
  "1-0-1": fromModule(() => import("./LearnIASimbolica"), "LearnIASimbolica"),
  "1-1-0": fromModule(() => import("./LearnSupervisado"), "LearnSupervisado"),
  "1-1-1": fromModule(() => import("./LearnNoSupervisado"), "LearnNoSupervisado"),
  "1-1-2": fromModule(() => import("./LearnRefuerzo"), "LearnRefuerzo"),
  "1-2-0": fromModule(() => import("./LearnVisionComputadora"), "LearnVisionComputadora"),
  "1-2-1": fromModule(() => import("./LearnNLP"), "LearnNLP"),
  "1-3-0": fromModule(() => import("./LearnIAPredictiva"), "LearnIAPredictiva"),
  "1-3-1": fromModule(() => import("./LearnIAGenerativa"), "LearnIAGenerativa"),
  "2-0-0": fromModule(() => import("./LearnNodosPesos"), "LearnNodosPesos"),
  "2-0-1": fromModule(() => import("./LearnEspacioLatente"), "LearnEspacioLatente"),
  "2-1-0": fromModule(() => import("./LearnBDVectorial"), "LearnBDVectorial"),
  "2-1-1": fromModule(() => import("./LearnSimilitudCoseno"), "LearnSimilitudCoseno"),
  "2-1-2": fromModule(() => import("./LearnEmbeddings"), "LearnEmbeddings"),
  "2-2-0": fromModule(() => import("./LearnLLMs"), "LearnLLMs"),
  "2-2-1": fromModule(() => import("./LearnSLMs"), "LearnSLMs"),
  "2-2-2": fromModule(() => import("./LearnMoE"), "LearnMoE"),
  "2-2-3": fromModule(() => import("./LearnPesosAbiertos"), "LearnPesosAbiertos"),
  "3-0-0": fromModule(() => import("./LearnTokenizacion"), "LearnTokenizacion"),
  "3-0-1": fromModule(() => import("./LearnKVCache"), "LearnKVCache"),
  "3-1-0": fromModule(() => import("./LearnSelfAttention"), "LearnSelfAttention"),
  "3-1-1": fromModule(() => import("./LearnVentanaContexto"), "LearnVentanaContexto"),
  "3-2-0": fromModule(() => import("./LearnSystem1"), "LearnSystem1"),
  "3-2-1": fromModule(() => import("./LearnSystem2"), "LearnSystem2"),
  "3-2-2": fromModule(() => import("./LearnCoT"), "LearnCoT"),
  "4-0-0": fromModule(() => import("./LearnPreEntrenamiento"), "LearnPreEntrenamiento"),
  "4-0-1": fromModule(() => import("./LearnFineTuning"), "LearnFineTuning"),
  "4-0-2": fromModule(() => import("./LearnRLHF"), "LearnRLHF"),
  "4-0-3": fromModule(() => import("./LearnRLAIF"), "LearnRLAIF"),
  "4-1-0": fromModule(() => import("./LearnSystemPrompt"), "LearnSystemPrompt"),
  "4-1-1": fromModule(() => import("./LearnTemperatura"), "LearnTemperatura"),
  "4-1-2": fromModule(() => import("./LearnTopPK"), "LearnTopPK"),
  "4-1-3": fromModule(() => import("./LearnPromptEngineering"), "LearnPromptEngineering"),
  "4-2-0": fromModule(() => import("./LearnGuardrails"), "LearnGuardrails"),
  "4-2-1": fromModule(() => import("./LearnJailbreak"), "LearnJailbreak"),
  "5-0-0": fromModule(() => import("./LearnSemanticChunking"), "LearnSemanticChunking"),
  "5-0-1": fromModule(() => import("./LearnGrounding"), "LearnGrounding"),
  "5-0-2": fromModule(() => import("./LearnAlucinaciones"), "LearnAlucinaciones"),
  "5-1-0": fromModule(() => import("./LearnToolCalling"), "LearnToolCalling"),
  "5-1-1": fromModule(() => import("./LearnAgenteRouter"), "LearnAgenteRouter"),
  "5-1-2": fromModule(() => import("./LearnOrquestacion"), "LearnOrquestacion"),
  "5-2-0": fromModule(() => import("./LearnNavegacionWeb"), "LearnNavegacionWeb"),
  "5-2-1": fromModule(() => import("./LearnMultimodalidad"), "LearnMultimodalidad"),
  "5-3-0": fromModule(() => import("./LearnAGI"), "LearnAGI"),
  "5-3-1": fromModule(() => import("./LearnASI"), "LearnASI"),
};

export const hasLesson = (id: string): boolean => Object.prototype.hasOwnProperty.call(lessonComponents, id);

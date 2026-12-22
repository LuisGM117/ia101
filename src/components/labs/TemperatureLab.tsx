import { useId, useState } from "react";
import { Dices, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import { applyTemperature, pick } from "./temperature";

// Same example as the lesson. The numbers are made up, but they behave like the real ones.
const WORDS = {
  es: ["azul", "inmenso", "infinito", "lloroso", "gris", "hermoso", "ruidoso", "queso"],
  en: ["blue", "vast", "infinite", "weeping", "gray", "beautiful", "noisy", "cheese"],
};
const PROBS = {
  es: [0.35, 0.2, 0.18, 0.12, 0.08, 0.04, 0.02, 0.01],
  en: [0.4, 0.2, 0.15, 0.1, 0.08, 0.04, 0.02, 0.01],
};
const DRAWS = 8;
const MAX_RUNS = 4;

function describe(t: number, en: boolean): string {
  if (t === 0) return en ? "Always the same word: code, exact data" : "Siempre la misma palabra: código, datos exactos";
  if (t <= 0.3) return en ? "Very predictable: summaries, translations" : "Muy predecible: resúmenes, traducciones";
  if (t <= 0.6) return en ? "Balanced: conversation" : "Equilibrada: conversación";
  if (t <= 0.9) return en ? "Varied: creative writing" : "Variada: escritura creativa";
  if (t <= 1.4) return en ? "Daring: poetry, wild ideas" : "Arriesgada: poesía, ideas locas";
  return en ? "Almost random: text stops making sense" : "Casi al azar: el texto pierde el sentido";
}

const percent = (p: number) => (p > 0 && p < 0.01 ? "<1%" : `${Math.round(p * 100)}%`);

interface Run {
  id: number;
  temperature: number;
  words: number[];
}

/** Lets the reader move the temperature and see both the probabilities and what gets drawn from them. */
export function TemperatureLab() {
  const { lang } = useLanguage();
  const en = lang === "en";
  const id = useId();
  const [temperature, setTemperature] = useState(0.7);
  const [runs, setRuns] = useState<Run[]>([]);

  const words = WORDS[lang];
  const original = PROBS[lang];
  const probs = applyTemperature(original, temperature);
  const description = describe(temperature, en);

  const generate = () => {
    const drawn = Array.from({ length: DRAWS }, () => pick(probs, Math.random()));
    setRuns((prev) => [{ id: (prev[0]?.id ?? 0) + 1, temperature, words: drawn }, ...prev].slice(0, MAX_RUNS));
  };

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="max-w-3xl mx-auto mt-10 rounded-2xl border border-border bg-card p-5 sm:p-7 space-y-6"
    >
      <div className="space-y-1.5">
        <h3 id={`${id}-title`} className="flex items-center gap-2 text-lg font-bold text-foreground">
          <FlaskConical className="w-5 h-5 shrink-0 text-primary" aria-hidden="true" />
          {en ? "Lab: play with the temperature" : "Laboratorio: juega con la temperatura"}
        </h3>
        <p className="text-sm text-muted-foreground">
          {en
            ? "Move the slider and watch how the next word changes. It is a simulation with made-up numbers, not a real model."
            : "Mueve el control y mira cómo cambia la siguiente palabra. Es una simulación con números inventados, no un modelo real."}
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={`${id}-t`} className="text-sm font-medium text-foreground">
            {en ? "Temperature" : "Temperatura"}
          </label>
          <output htmlFor={`${id}-t`} className="text-2xl font-bold text-primary tabular-nums">
            {temperature.toFixed(1)}
          </output>
        </div>
        <input
          id={`${id}-t`}
          type="range"
          min={0}
          max={2}
          step={0.1}
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          aria-valuetext={`${temperature.toFixed(1)}. ${description}`}
          className="block w-full h-6 accent-primary cursor-pointer"
        />
        <div className="flex justify-between text-xs text-muted-foreground" aria-hidden="true">
          {["0", "0.5", "1", "1.5", "2"].map((mark) => (
            <span key={mark} className="w-6 text-center first:text-left last:text-right">
              {mark}
            </span>
          ))}
        </div>
        <p className="text-sm text-foreground">{description}</p>
      </div>

      <div className="space-y-3">
        <p className="text-base sm:text-lg text-foreground">
          {en ? "“The sky is " : "«El cielo es "}
          <span className="text-primary font-bold">___</span>
          {en ? "”" : "»"}
        </p>
        <ul className="space-y-2">
          {words.map((word, i) => (
            <li key={i} className="flex items-center gap-3 text-sm">
              <span className="w-20 shrink-0 text-foreground">{word}</span>
              <span className="relative grow h-5" aria-hidden="true">
                <span className="absolute inset-0 rounded bg-muted/40" />
                <span
                  className="absolute inset-y-0 left-0 rounded-r bg-primary motion-safe:transition-[width] motion-safe:duration-300"
                  style={{ width: `${probs[i] * 100}%` }}
                />
                <span className="absolute -inset-y-0.5 w-0.5 bg-foreground/70 ring-1 ring-card" style={{ left: `${original[i] * 100}%` }} />
              </span>
              <span className="w-11 shrink-0 text-right text-foreground tabular-nums">{percent(probs[i])}</span>
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-block w-0.5 h-3.5 bg-foreground/70" aria-hidden="true" />
          {en ? "What the model says with T = 1" : "Lo que dice el modelo con T = 1"}
        </p>
      </div>

      <div className="space-y-4">
        <Button onClick={generate} className="w-full sm:w-auto">
          <Dices aria-hidden="true" /> {en ? `Draw ${DRAWS} words` : `Sortear ${DRAWS} palabras`}
        </Button>
        <div role="status">
          {runs.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {en ? "Try 0, then 1 and then 2, and compare the results." : "Prueba con 0, luego con 1 y luego con 2, y compara los resultados."}
            </p>
          ) : (
            <ul className="space-y-3">
              {runs.map((run, row) => (
                <li key={run.id} className={cn("flex gap-3 text-sm", row > 0 && "opacity-70")}>
                  <span className="shrink-0 w-16 pt-1 text-muted-foreground tabular-nums">T = {run.temperature.toFixed(1)}</span>
                  <span className="flex flex-wrap gap-1.5">
                    {run.words.map((w, i) => (
                      <span
                        key={i}
                        className={cn(
                          "rounded-md border px-2 py-1 text-foreground",
                          w === 0 ? "border-border bg-secondary" : "border-primary/50 bg-primary/10"
                        )}
                      >
                        {words[w]}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

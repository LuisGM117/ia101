import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/useProgress";
import { LearnAIEstrecha } from "@/components/lessons/LearnAIEstrecha";

const lessonComponents: Record<string, React.FC> = {
  "1-0-0": LearnAIEstrecha,
};

const lessonTitles: Record<string, string> = {
  "1-0-0": "IA Estrecha (ANI)",
};

const Learn = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toggleItem, isCompleted } = useProgress();

  if (!id || !lessonComponents[id]) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground text-lg">Lección no encontrada</p>
          <Button variant="outline" onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Volver
          </Button>
        </div>
      </div>
    );
  }

  const LessonComponent = lessonComponents[id];
  const completed = isCompleted(id);

  const handleComplete = () => {
    if (!completed) {
      toggleItem(id);
    }
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Volver al Roadmap</span>
          </button>
          <h1 className="text-sm font-bold text-foreground hidden sm:block">
            {lessonTitles[id]}
          </h1>
          <Button
            size="sm"
            onClick={handleComplete}
            className={completed ? "bg-primary/20 text-primary border border-primary/30" : ""}
          >
            {completed ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-1" /> Completado
              </>
            ) : (
              "Marcar como completado"
            )}
          </Button>
        </div>
      </div>

      {/* Lesson content */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <LessonComponent />
      </div>
    </div>
  );
};

export default Learn;

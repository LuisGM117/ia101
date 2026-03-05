import { cn } from "@/lib/utils";

const layers = [
  {
    name: "Inteligencia Artificial",
    description: "Cualquier máquina que imita funciones cognitivas humanas",
    color: "bg-primary/20 border-primary",
    size: "w-64 h-64 md:w-72 md:h-72",
  },
  {
    name: "Machine Learning",
    description: "Analiza datos para encontrar patrones",
    color: "bg-chart-2/30 border-chart-2",
    size: "w-48 h-48 md:w-56 md:h-56",
  },
  {
    name: "Deep Learning",
    description: "Redes neuronales multicapa",
    color: "bg-chart-3/40 border-chart-3",
    size: "w-32 h-32 md:w-40 md:h-40",
  },
  {
    name: "IA Generativa",
    description: "Crea datos nuevos",
    color: "bg-chart-4/50 border-chart-4",
    size: "w-20 h-20 md:w-28 md:h-28",
  },
];

export function NestingDollVisualization() {
  return (
    <div className="relative flex items-center justify-center py-12">
      <div className="relative">
        {layers.map((layer, idx) => (
          <div
            key={layer.name}
            className={cn(
              "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 flex items-center justify-center transition-all duration-500 hover:scale-105 cursor-pointer group",
              layer.color,
              layer.size
            )}
            style={{
              animationDelay: `${idx * 0.2}s`,
            }}
          >
            {idx === layers.length - 1 && (
              <div className="text-center p-2">
                <span className="text-xs md:text-sm font-bold text-foreground">
                  IA Gen
                </span>
              </div>
            )}
            
            {/* Tooltip */}
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 pointer-events-none">
              <div className="bg-card border rounded-lg p-3 shadow-lg text-center min-w-[180px]">
                <p className="font-semibold text-foreground text-sm">{layer.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{layer.description}</p>
              </div>
            </div>
          </div>
        ))}
        
        {/* Static outer circle for sizing */}
        <div className={cn("rounded-full opacity-0", layers[0].size)} />
      </div>
      
      {/* Labels on the side */}
      <div className="hidden lg:flex flex-col gap-3 ml-12">
        {layers.map((layer, idx) => (
          <div
            key={layer.name}
            className="flex items-center gap-3"
            style={{ marginLeft: `${idx * 12}px` }}
          >
            <div className={cn("w-3 h-3 rounded-full", layer.color.split(" ")[0].replace("/20", "").replace("/30", "").replace("/40", "").replace("/50", ""))} />
            <span className="text-sm font-medium text-foreground">{layer.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

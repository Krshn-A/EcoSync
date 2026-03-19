import { Progress } from "@/components/ui/progress";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConsumptionCardProps {
  icon: LucideIcon;
  title: string;
  current: number;
  limit: number;
  unit: string;
  color: "primary" | "secondary" | "accent";
  credits: number;
}

export const ConsumptionCard = ({ 
  icon: Icon, 
  title, 
  current, 
  limit, 
  unit,
  color,
  credits 
}: ConsumptionCardProps) => {
  const percentage = (current / limit) * 100;
  const isUnderLimit = current < limit;
  const savedAmount = limit - current;
  
  const colorClasses = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent",
  };

  const bgGradients = {
    primary: "from-primary/10 to-primary/5",
    secondary: "from-secondary/10 to-secondary/5",
    accent: "from-accent/10 to-accent/5",
  };

  return (
    <div className="bg-card rounded-2xl p-5 sm:p-6 shadow-md border border-border/50 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 animate-fade-in group">
      <div className="flex items-start justify-between mb-4 gap-2">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={cn(
            "p-2.5 sm:p-3 rounded-xl bg-gradient-to-br transition-transform duration-300 group-hover:scale-110 shrink-0", 
            bgGradients[color]
          )}>
            <Icon className={cn("h-5 w-5 sm:h-6 sm:w-6", colorClasses[color])} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">{title}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">
              {current.toLocaleString()} / {limit.toLocaleString()} {unit}
            </p>
          </div>
        </div>
        {isUnderLimit && (
          <div className="flex items-center gap-1 bg-energy/10 px-2.5 sm:px-3 py-1.5 rounded-full animate-pulse-eco shrink-0">
            <span className="text-xs font-semibold text-energy">+{credits}</span>
            <span className="text-xs text-energy/80 hidden xs:inline">credits</span>
          </div>
        )}
      </div>

      <Progress value={Math.min(percentage, 100)} className="h-2 mb-3 transition-all duration-500" />

      <div className="flex items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-medium">
          {percentage < 100 ? (
            <span className="text-primary">
              {savedAmount.toLocaleString()} {unit} saved
            </span>
          ) : (
            <span className="text-destructive">Over limit</span>
          )}
        </p>
        <p className="text-xs text-muted-foreground whitespace-nowrap">
          {percentage.toFixed(1)}% used
        </p>
      </div>
    </div>
  );
};

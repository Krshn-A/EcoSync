import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface BadgeCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  unlocked: boolean;
  emoji: string;
}

export const BadgeCard = ({ icon: Icon, title, description, unlocked, emoji }: BadgeCardProps) => {
  return (
    <div className={cn(
      "relative bg-card rounded-2xl p-5 border transition-all duration-300",
      unlocked 
        ? "border-energy/50 shadow-lg hover:shadow-xl hover:scale-105" 
        : "border-border/30 opacity-60 grayscale"
    )}>
      {unlocked && (
        <div className="absolute -top-2 -right-2 text-3xl animate-bounce-subtle">
          {emoji}
        </div>
      )}
      
      <div className={cn(
        "w-14 h-14 mx-auto mb-3 rounded-full flex items-center justify-center bg-gradient-to-br",
        unlocked ? "from-energy/20 to-accent/20" : "from-muted/20 to-muted/10"
      )}>
        <Icon className={cn("h-7 w-7", unlocked ? "text-energy" : "text-muted-foreground")} />
      </div>

      <h3 className={cn(
        "text-center font-semibold mb-1",
        unlocked ? "text-foreground" : "text-muted-foreground"
      )}>
        {title}
      </h3>
      <p className="text-xs text-center text-muted-foreground">{description}</p>

      {unlocked && (
        <div className="mt-3 text-center">
          <span className="text-xs font-semibold text-energy bg-energy/10 px-3 py-1 rounded-full">
            Unlocked!
          </span>
        </div>
      )}
    </div>
  );
};

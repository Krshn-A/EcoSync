import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface RewardCardProps {
  icon: LucideIcon;
  title: string;
  cost: number;
  category: string;
  description: string;
  canAfford: boolean;
  onRedeem: () => void;
}

export const RewardCard = ({ 
  icon: Icon, 
  title, 
  cost, 
  category,
  description,
  canAfford,
  onRedeem 
}: RewardCardProps) => {
  return (
    <div className={cn(
      "bg-card rounded-2xl p-5 shadow-md border transition-all duration-300 hover:shadow-xl hover:scale-[1.02]",
      canAfford ? "border-accent/30" : "border-border/50 opacity-75"
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className={cn(
          "p-3 rounded-xl bg-gradient-to-br",
          canAfford ? "from-accent/20 to-accent/10" : "from-muted/20 to-muted/10"
        )}>
          <Icon className={cn("h-7 w-7", canAfford ? "text-accent" : "text-muted-foreground")} />
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">{category}</p>
          <p className={cn("text-lg font-bold", canAfford ? "text-energy" : "text-muted-foreground")}>
            {cost} credits
          </p>
        </div>
      </div>

      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>

      <Button 
        onClick={onRedeem}
        disabled={!canAfford}
        className={cn(
          "w-full font-semibold",
          canAfford && "bg-accent hover:bg-accent/90"
        )}
        variant={canAfford ? "default" : "secondary"}
      >
        {canAfford ? "Redeem Now" : "Not Enough Credits"}
      </Button>
    </div>
  );
};

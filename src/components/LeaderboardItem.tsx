import { Trophy, Medal, Award } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface LeaderboardItemProps {
  rank: number;
  name: string;
  credits: number;
  isCurrentUser?: boolean;
}

export const LeaderboardItem = ({ rank, name, credits, isCurrentUser }: LeaderboardItemProps) => {
  const getRankIcon = () => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-energy" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-muted-foreground" />;
    if (rank === 3) return <Award className="h-5 w-5 text-accent" />;
    return <span className="text-sm font-semibold text-muted-foreground">#{rank}</span>;
  };

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  return (
    <div className={cn(
      "flex items-center justify-between p-4 rounded-xl transition-all duration-200",
      isCurrentUser 
        ? "bg-primary/10 border-2 border-primary shadow-md" 
        : "bg-card border border-border hover:bg-muted/30"
    )}>
      <div className="flex items-center gap-4">
        <div className="w-8 flex items-center justify-center">
          {getRankIcon()}
        </div>
        
        <Avatar className={cn(
          "h-10 w-10",
          isCurrentUser && "ring-2 ring-primary ring-offset-2"
        )}>
          <AvatarFallback className={cn(
            "font-semibold text-sm",
            rank <= 3 ? "bg-gradient-eco text-white" : "bg-muted text-foreground"
          )}>
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>

        <div>
          <p className={cn(
            "font-semibold",
            isCurrentUser ? "text-primary" : "text-foreground"
          )}>
            {name}
            {isCurrentUser && <span className="ml-2 text-xs text-primary">(You)</span>}
          </p>
          <p className="text-sm text-muted-foreground">{credits.toLocaleString()} Eco Credits</p>
        </div>
      </div>

      {rank <= 3 && (
        <div className="animate-bounce-subtle">
          <span className="text-2xl">
            {rank === 1 ? "🥇" : rank === 2 ? "🥈" : "🥉"}
          </span>
        </div>
      )}
    </div>
  );
};

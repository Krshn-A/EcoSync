import { BottomNav } from "@/components/BottomNav";
import { ConsumptionCard } from "@/components/ConsumptionCard";
import { Zap, Droplet, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { mockEcoCredits } from "@/lib/mockData";

export default function Dashboard() {
  const totalCredits = mockEcoCredits.total;
  const electricityCredits = mockEcoCredits.electricity;
  const waterCredits = mockEcoCredits.water;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header with Credits */}
      <header className="bg-gradient-eco text-white p-4 sm:p-6 rounded-b-3xl shadow-xl animate-fade-in">
        <div className="max-w-lg mx-auto">
          <p className="text-xs sm:text-sm opacity-90 mb-1 animate-slide-up">Your Eco Balance</p>
          <div className="flex items-baseline gap-2 mb-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h1 className="text-4xl sm:text-5xl font-bold">{totalCredits}</h1>
            <span className="text-base sm:text-lg opacity-90">Eco Credits</span>
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 ml-2 animate-pulse-eco" />
          </div>
          
          <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-4">
            <Card className="bg-white/10 backdrop-blur border-white/20 p-2.5 sm:p-3 rounded-xl hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <Zap className="h-4 w-4 sm:h-5 sm:w-5 mb-1 text-energy" />
              <p className="text-[10px] sm:text-xs opacity-80 truncate">Electricity</p>
              <p className="text-sm sm:text-base font-semibold">{electricityCredits}</p>
            </Card>
            <Card className="bg-white/10 backdrop-blur border-white/20 p-2.5 sm:p-3 rounded-xl hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <Droplet className="h-4 w-4 sm:h-5 sm:w-5 mb-1 text-secondary" />
              <p className="text-[10px] sm:text-xs opacity-80 truncate">Water</p>
              <p className="text-sm sm:text-base font-semibold">{waterCredits}</p>
            </Card>
          </div>
        </div>
      </header>

      {/* Consumption Cards */}
      <main className="max-w-lg mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4 animate-slide-up">This Week's Usage</h2>
          
          <div className="space-y-3 sm:space-y-4">
            <ConsumptionCard
              icon={Zap}
              title="Electricity"
              current={420}
              limit={500}
              unit="kWh"
              color="primary"
              credits={450}
            />
            
            <ConsumptionCard
              icon={Droplet}
              title="Water"
              current={1850}
              limit={2200}
              unit="L"
              color="secondary"
              credits={390}
            />
          </div>
        </div>

        {/* Quick Stats */}
        <Card className="bg-gradient-to-br from-energy/10 to-accent/10 border-energy/20 p-4 sm:p-5 rounded-2xl hover:shadow-lg transition-all duration-300 animate-fade-in">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-energy/20 rounded-lg">
              <Sparkles className="h-5 w-5 text-energy animate-pulse-eco" />
            </div>
            <h3 className="font-semibold text-foreground text-sm sm:text-base">Outstanding Performance!</h3>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            You're using <span className="font-semibold text-primary">15% less</span> than your dynamic limit this week. 
            Keep it up and you'll earn <span className="font-semibold text-energy">bonus credits</span> by Friday!
          </p>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}

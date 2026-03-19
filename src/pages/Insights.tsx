import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Lightbulb, TrendingDown, TrendingUp, Zap, Droplet, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { mockEcoCredits } from "@/lib/mockData";

export default function Insights() {
  const smartTips = [
    {
      icon: Zap,
      title: "Turn off AC for 1 hour daily",
      potential: "+20 credits/month",
      color: "text-primary"
    },
    {
      icon: Droplet,
      title: "Take 2-minute shorter showers",
      potential: "+15 credits/week",
      color: "text-secondary"
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-eco text-white p-6 rounded-b-3xl shadow-xl">
        <div className="max-w-lg mx-auto">
          <h1 className="text-3xl font-bold mb-2">Insights</h1>
          <p className="text-sm opacity-90">Your sustainability journey analytics</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Period Tabs */}
        <Tabs defaultValue="weekly">
          <TabsList className="grid w-full grid-cols-3 bg-muted">
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-4 mt-6">
            {/* Summary Card */}
            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 p-5 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <TrendingDown className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-lg">Today's Performance</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Electricity</span>
                    <span className="font-semibold text-primary">-12% vs limit</span>
                  </div>
                  <Progress value={88} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Water</span>
                    <span className="font-semibold text-secondary">-14% vs limit</span>
                  </div>
                  <Progress value={86} className="h-2" />
                </div>
              </div>
            </Card>

            {/* Credits Earned */}
            <Card className="p-5 rounded-2xl border-border">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-energy" />
                Credits Earned Today
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold text-energy">38</span>
                <TrendingUp className="h-5 w-5 text-energy" />
                <span className="text-sm text-muted-foreground">+5 from yesterday</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-primary/5 rounded-lg">
                  <Zap className="h-5 w-5 text-primary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Electricity</p>
                  <p className="font-semibold text-sm">12</p>
                </div>
                <div className="text-center p-3 bg-secondary/5 rounded-lg">
                  <Droplet className="h-5 w-5 text-secondary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Water</p>
                  <p className="font-semibold text-sm">11</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="weekly" className="space-y-4 mt-6">
            {/* Summary Card */}
            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 p-5 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <TrendingDown className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-lg">This Week's Performance</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Electricity</span>
                    <span className="font-semibold text-primary">-16% vs limit</span>
                  </div>
                  <Progress value={84} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Water</span>
                    <span className="font-semibold text-secondary">-18% vs limit</span>
                  </div>
                  <Progress value={82} className="h-2" />
                </div>
              </div>
            </Card>

            {/* Credits Earned */}
            <Card className="p-5 rounded-2xl border-border">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-energy" />
                Credits Earned This Week
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold text-energy">247</span>
                <TrendingUp className="h-5 w-5 text-energy" />
                <span className="text-sm text-muted-foreground">+32 from last week</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-primary/5 rounded-lg">
                  <Zap className="h-5 w-5 text-primary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Electricity</p>
                  <p className="font-semibold text-sm">89</p>
                </div>
                <div className="text-center p-3 bg-secondary/5 rounded-lg">
                  <Droplet className="h-5 w-5 text-secondary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Water</p>
                  <p className="font-semibold text-sm">78</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="monthly" className="space-y-4 mt-6">
            {/* Summary Card */}
            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 p-5 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <TrendingDown className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-lg">This Month's Performance</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Electricity</span>
                    <span className="font-semibold text-primary">-19% vs limit</span>
                  </div>
                  <Progress value={81} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Water</span>
                    <span className="font-semibold text-secondary">-21% vs limit</span>
                  </div>
                  <Progress value={79} className="h-2" />
                </div>
              </div>
            </Card>

            {/* Credits Earned */}
            <Card className="p-5 rounded-2xl border-border">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-energy" />
                Credits Earned This Month
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold text-energy">1,042</span>
                <TrendingUp className="h-5 w-5 text-energy" />
                <span className="text-sm text-muted-foreground">+187 from last month</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-primary/5 rounded-lg">
                  <Zap className="h-5 w-5 text-primary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Electricity</p>
                  <p className="font-semibold text-sm">378</p>
                </div>
                <div className="text-center p-3 bg-secondary/5 rounded-lg">
                  <Droplet className="h-5 w-5 text-secondary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Water</p>
                  <p className="font-semibold text-sm">325</p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Smart Tips Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-5 w-5 text-energy" />
            <h2 className="text-xl font-bold">Smart Tips for You</h2>
          </div>
          
          <div className="space-y-3">
            {smartTips.map((tip, index) => (
              <Card key={index} className="p-4 rounded-xl border-border hover:border-accent/50 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <tip.icon className={`h-5 w-5 ${tip.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{tip.title}</p>
                    <p className="text-xs text-energy font-semibold">{tip.potential}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

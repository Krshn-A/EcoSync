import { BottomNav } from "@/components/BottomNav";
import { LeaderboardItem } from "@/components/LeaderboardItem";
import { BadgeCard } from "@/components/BadgeCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Leaf, Droplet, Zap, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";
import { toast } from "sonner";
import { mockEcoCredits } from "@/lib/mockData";

const communityLeaders = [
  { rank: 1, name: "Ahmed Al Maktoum", credits: 1847, isCurrentUser: false },
  { rank: 2, name: "Sara Mohammed", credits: 1692, isCurrentUser: false },
  { rank: 3, name: "Omar Hassan", credits: 1543, isCurrentUser: false },
  { rank: 4, name: "You", credits: mockEcoCredits.total, isCurrentUser: true },
  { rank: 5, name: "Fatima Ali", credits: 789, isCurrentUser: false },
];

const badges = [
  { icon: Leaf, title: "Eco Hero", description: "Save 20% for 4 weeks", unlocked: true, emoji: "🌱" },
  { icon: Droplet, title: "Water Saver", description: "Under water limit 10 weeks", unlocked: true, emoji: "💧" },
  { icon: Zap, title: "Energy Master", description: "50% below electricity limit", unlocked: false, emoji: "⚡" },
];

export default function Leaderboard() {
  const handleShare = () => {
    toast.success("Shared!", {
      description: "Your Eco achievements have been shared to your social media.",
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-eco text-white p-6 rounded-b-3xl shadow-xl">
        <div className="max-w-lg mx-auto">
          <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
          <p className="text-sm opacity-90 mb-4">See how you rank among other eco champions</p>
          <div className="flex items-center gap-3">
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-3 flex-1">
              <p className="text-xs opacity-80">Your Rank</p>
              <p className="text-2xl font-bold">#4</p>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-3 flex-1">
              <p className="text-xs opacity-80">Total Credits</p>
              <p className="text-2xl font-bold">{mockEcoCredits.total.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Leaderboard Tabs */}
        <Tabs defaultValue="community">
          <TabsList className="grid w-full grid-cols-3 bg-muted">
            <TabsTrigger value="community">
              <Users className="h-4 w-4 mr-1" />
              Community
            </TabsTrigger>
            <TabsTrigger value="city">City</TabsTrigger>
            <TabsTrigger value="workplace">Workplace</TabsTrigger>
          </TabsList>

          <TabsContent value="community" className="space-y-3 mt-6">
            {communityLeaders.map((leader) => (
              <LeaderboardItem key={leader.rank} {...leader} />
            ))}
          </TabsContent>

          <TabsContent value="city" className="space-y-3 mt-6">
            <LeaderboardItem rank={1} name="Dubai Marina District" credits={24853} isCurrentUser={false} />
            <LeaderboardItem rank={2} name="Downtown Dubai" credits={23192} isCurrentUser={false} />
            <LeaderboardItem rank={3} name="Business Bay" credits={21543} isCurrentUser={false} />
            <LeaderboardItem rank={4} name="Jumeirah Beach" credits={19847} isCurrentUser={true} />
            <LeaderboardItem rank={5} name="Al Barsha" credits={18429} isCurrentUser={false} />
          </TabsContent>

          <TabsContent value="workplace" className="space-y-3 mt-6">
            <LeaderboardItem rank={1} name="Burj Khalifa Tower" credits={15847} isCurrentUser={false} />
            <LeaderboardItem rank={2} name="DIFC Financial Centre" credits={14692} isCurrentUser={false} />
            <LeaderboardItem rank={3} name="Dubai Internet City" credits={13543} isCurrentUser={false} />
            <LeaderboardItem rank={4} name="Media City Complex" credits={12247} isCurrentUser={true} />
            <LeaderboardItem rank={5} name="Knowledge Village" credits={11189} isCurrentUser={false} />
          </TabsContent>
        </Tabs>

        {/* Achievements Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-energy" />
              <h2 className="text-xl font-bold">Your Achievements</h2>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleShare}
              className="gap-2"
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {badges.map((badge, index) => (
              <BadgeCard key={index} {...badge} />
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

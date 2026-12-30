import { BottomNav } from "@/components/BottomNav";
import { RewardCard } from "@/components/RewardCard";
import { Zap, Landmark, Heart, ShoppingBag, Train } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useEco } from "@/lib/ecoContext";

const rewards = [
  {
    id: 1,
    icon: Train,
    title: "Free Metro Ride",
    cost: 30,
    category: "Transport",
    description: "Complimentary single journey on Dubai Metro"
  },
  {
    id: 2,
    icon: Zap,
    title: "5% Electricity Bill Discount",
    cost: 50,
    category: "Utilities",
    description: "Save on your next DEWA electricity bill"
  },
  {
    id: 3,
    icon: Landmark,
    title: "Museum of the Future Ticket",
    cost: 100,
    category: "Lifestyle",
    description: "Free entry to Dubai's iconic innovation hub"
  },
  {
    id: 4,
    icon: ShoppingBag,
    title: "Dubai Mall Voucher",
    cost: 150,
    category: "Lifestyle",
    description: "AED 50 shopping voucher at Dubai Mall"
  },
  {
    id: 5,
    icon: Heart,
    title: "Medical Service Discount",
    cost: 200,
    category: "Health",
    description: "10% off on general consultation at participating clinics"
  },
];

export default function Rewards() {
  const { state, redeem } = useEco();
  const userCredits = state.balance;
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleRedeem = (reward: typeof rewards[number]) => {
    if (userCredits < reward.cost) return;
    redeem(reward);
    toast.success("Demo reward redeemed", {
      description: `${reward.title} was saved to your profile. ${reward.cost} credits deducted.`,
    });
  };

  const filteredRewards = selectedCategory === "all" 
    ? rewards 
    : rewards.filter(r => r.category.toLowerCase() === selectedCategory);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-eco text-white p-6 rounded-b-3xl shadow-xl">
        <div className="max-w-lg mx-auto">
          <h1 className="text-3xl font-bold mb-2">Rewards</h1>
          <p className="text-sm opacity-90 mb-4">Redeem your Eco Credits for amazing rewards</p>
          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-4">
            <p className="text-xs opacity-80 mb-1">Available Balance</p>
            <p className="text-3xl font-bold">{userCredits} <span className="text-lg font-normal">credits</span></p>
          </div>
        </div>
      </header>

      {/* Rewards Grid */}
      <main className="max-w-lg mx-auto px-4 py-6">
        <Tabs defaultValue="all" className="mb-6" onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-5 bg-muted">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="utilities">Utilities</TabsTrigger>
            <TabsTrigger value="lifestyle">Lifestyle</TabsTrigger>
            <TabsTrigger value="transport">Transport</TabsTrigger>
            <TabsTrigger value="health">Health</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-1 gap-4">
          {filteredRewards.map((reward) => (
            <RewardCard
              key={reward.id}
              icon={reward.icon}
              title={reward.title}
              cost={reward.cost}
              category={reward.category}
              description={reward.description}
              canAfford={userCredits >= reward.cost}
              onRedeem={() => handleRedeem(reward)}
            />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

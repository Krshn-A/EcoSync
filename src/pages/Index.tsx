import { Button } from "@/components/ui/button";
import { Leaf, Zap, Droplet, Car, ArrowRight, Award, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import dubaiSkyline from "@/assets/dubai-skyline.jpeg";
import ecoGradient from "@/assets/eco-gradient.jpeg";
import dubaiGolf from "@/assets/dubai-golf.jpeg";
import dubaiMuseum from "@/assets/dubai-museum-future.png";
const Index = () => {
  const navigate = useNavigate();
  const features = [{
    icon: Zap,
    title: "Track Consumption",
    description: "Explore sample electricity and water usage",
    color: "text-primary"
  }, {
    icon: Sparkles,
    title: "Earn Eco Credits",
    description: "Get rewarded for staying under your dynamic limits",
    color: "text-energy"
  }, {
    icon: Award,
    title: "Redeem Rewards",
    description: "Exchange credits for discounts, tickets & services",
    color: "text-accent"
  }];
  return <div className="min-h-screen bg-background">
      {/* Hero Section with Dubai Museum of the Future */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Dubai Museum of the Future Background */}
        <div className="absolute inset-0" style={{
        backgroundImage: `url(${dubaiMuseum})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }} />
        
        {/* Professional Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/85 via-primary/75 to-primary-dark/90" />
        
        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white animate-fade-in">
          <div className="mb-6 flex justify-center">
            <div className="p-5 bg-white/15 backdrop-blur-md rounded-full border-2 border-white/30 shadow-2xl">
              <Leaf className="h-14 w-14 text-white drop-shadow-lg" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-slide-up drop-shadow-2xl">
            EcoSync
          </h1>
          
          <p className="text-2xl md:text-3xl mb-8 font-light animate-slide-up drop-shadow-lg" style={{
          animationDelay: '0.1s'
        }}>
            Earn Green. Live Smart.
          </p>
          
          <p className="text-lg md:text-xl mb-12 opacity-95 max-w-2xl mx-auto animate-slide-up drop-shadow-md bg-primary-dark/30 backdrop-blur-sm py-4 px-6 rounded-2xl border border-white/20" style={{
          animationDelay: '0.2s'
        }}>
            Explore a sustainability tracking and rewards demo for UAE households. Data is stored on this device.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{
          animationDelay: '0.3s'
        }}>
            <Button size="lg" className="bg-white text-primary hover:bg-white/95 font-semibold text-lg px-8 py-7 rounded-xl shadow-2xl hover:shadow-energy/20 transition-all" onClick={() => navigate("/dashboard")}>
              Explore demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-white/15 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white/25 font-semibold text-lg px-8 py-7 rounded-xl shadow-xl" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>
              Learn More
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="py-20 px-6 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              How EcoSync Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to start your sustainable living journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => <div key={index} className="bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 animate-scale-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <div className={`p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl w-fit mb-6`}>
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6 text-white overflow-hidden">
        {/* Golf Course Background */}
        <div 
          className="absolute inset-0 opacity-20 grayscale" 
          style={{
            backgroundImage: `url(${dubaiGolf})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-eco opacity-90" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Explore how sustainable habits can earn demo rewards.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-10 py-6 rounded-xl shadow-xl" onClick={() => navigate("/dashboard")}>
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>;
};
export default Index;
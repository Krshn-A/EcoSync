import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, MapPin, Bell, LogOut, Edit, Save, X } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEco } from "@/lib/ecoContext";

export default function Profile() {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { state, saveProfile } = useEco();
  const profile = state.profile;
  const [draft, setDraft] = useState(profile);
  const navigate = useNavigate();

  const handleSaveProfile = () => {
    if (!draft.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
      toast.error("Enter a name and valid email address.");
      return;
    }
    saveProfile({ ...draft, name: draft.name.trim(), email: draft.email.trim() });
    setIsEditOpen(false);
    toast.success("Profile saved on this device");
  };

  const getInitials = (name: string) => {
    return name
      .trim().split(/\s+/)
      .map(n => n[0] || "")
      .join("")
      .toUpperCase();
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-eco text-white p-6 rounded-b-3xl shadow-xl animate-fade-in">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative group">
              <Avatar className="h-20 w-20 ring-4 ring-white/20 transition-all duration-300 group-hover:ring-white/40">
                <AvatarFallback className="text-2xl font-bold bg-white/10 text-white">
                  {getInitials(profile.name)}
                </AvatarFallback>
              </Avatar>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">{profile.name}</h1>
                <Dialog open={isEditOpen} onOpenChange={(open) => { if (open) setDraft(profile); setIsEditOpen(open); }}>
                  <DialogTrigger asChild>
                    <Button
                      size="sm"
                      aria-label="Edit profile"
                      variant="ghost"
                      className="h-8 w-8 p-0 hover:bg-white/20 rounded-full"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px] max-h-[90dvh] overflow-y-auto bg-card">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold">Edit Profile</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={draft.name}
                          onChange={(e) => setDraft({...draft, name: e.target.value})}
                          className="bg-background"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={draft.email}
                          onChange={(e) => setDraft({...draft, email: e.target.value})}
                          className="bg-background"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={draft.phone}
                          onChange={(e) => setDraft({...draft, phone: e.target.value})}
                          className="bg-background"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="location">Location</Label>
                        <Select
                          value={draft.location}
                          onValueChange={(value) => setDraft({...draft, location: value})}
                        >
                          <SelectTrigger aria-label="Location" className="bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-card">
                            <SelectItem value="Dubai Marina">Dubai Marina</SelectItem>
                            <SelectItem value="Downtown Dubai">Downtown Dubai</SelectItem>
                            <SelectItem value="Business Bay">Business Bay</SelectItem>
                            <SelectItem value="JBR">JBR</SelectItem>
                            <SelectItem value="Arabian Ranches">Arabian Ranches</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="household">Household Size</Label>
                        <Select
                          value={draft.householdSize}
                          onValueChange={(value) => setDraft({...draft, householdSize: value})}
                        >
                          <SelectTrigger aria-label="Household size" className="bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-card">
                            <SelectItem value="1">1 member</SelectItem>
                            <SelectItem value="2">2 members</SelectItem>
                            <SelectItem value="3">3 members</SelectItem>
                            <SelectItem value="4">4 members</SelectItem>
                            <SelectItem value="5">5+ members</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="property">Property Type</Label>
                        <Select
                          value={draft.propertyType}
                          onValueChange={(value) => setDraft({...draft, propertyType: value})}
                        >
                          <SelectTrigger aria-label="Property type" className="bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-card">
                            <SelectItem value="Apartment">Apartment</SelectItem>
                            <SelectItem value="Villa">Villa</SelectItem>
                            <SelectItem value="Townhouse">Townhouse</SelectItem>
                            <SelectItem value="Studio">Studio</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter className="gap-2">
                      <Button
                        variant="outline"
                        onClick={() => setIsEditOpen(false)}

                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSaveProfile}

                        className="bg-primary hover:bg-primary/90"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
              <p className="text-sm opacity-90">Local demo profile</p>
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{profile.location}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Contact Information */}
        <Card className="p-5 rounded-2xl border-border hover:shadow-lg transition-all duration-300 animate-fade-in">
          <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
            <Users className="h-5 w-5 text-primary" />
            Contact Information
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors">
              <span className="text-muted-foreground">Email</span>
              <span className="font-semibold text-sm">{profile.email}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors">
              <span className="text-muted-foreground">Phone</span>
              <span className="font-semibold text-sm">{profile.phone}</span>
            </div>
          </div>
        </Card>

        {/* Household Info */}
        <Card className="p-5 rounded-2xl border-border hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
            <Users className="h-5 w-5 text-primary" />
            Household Information
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors">
              <span className="text-muted-foreground">Household Size</span>
              <span className="font-semibold">{profile.householdSize} members</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors">
              <span className="text-muted-foreground">Property Type</span>
              <span className="font-semibold">{profile.propertyType}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors">
              <span className="text-muted-foreground">Location</span>
              <span className="font-semibold">{profile.location}</span>
            </div>
          </div>
        </Card>

        <Card className="p-5 rounded-2xl border-border">
          <h3 className="font-semibold mb-3 text-lg">Government services</h3>
          <p className="text-sm text-muted-foreground">UAE Pass, DEWA and DIWA are not connected in this demo.</p>
        </Card>
        <Card className="p-5 rounded-2xl border-border">
          <h3 className="font-semibold mb-3 text-lg">Reward history</h3>
          {state.redemptions.length === 0 ? (
            <p className="text-sm text-muted-foreground">No demo rewards redeemed yet.</p>
          ) : (
            <ul className="space-y-3">
              {state.redemptions.map((item, index) => (
                <li key={index} className="flex justify-between gap-3 text-sm">
                  <span>{item.title}<span className="block text-muted-foreground">{new Date(item.date).toLocaleDateString()}</span></span>
                  <span>{item.cost} credits</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Settings */}
        <Card className="p-5 rounded-2xl border-border hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h3 className="font-semibold mb-4 text-lg">Preferences</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-accent" />
                <span className="font-medium">Notifications</span>
              </div>
              <span className="text-sm text-muted-foreground">Unavailable in demo</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors">
              <span className="font-medium">Language</span>
              <span className="text-sm text-muted-foreground">English</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors">
              <span className="font-medium">Theme</span>
              <span className="text-sm text-muted-foreground">System</span>
            </div>
          </div>
        </Card>

        {/* Sign Out Button */}
        <Button
          variant="outline"
          className="w-full gap-2 border-destructive/50 text-destructive hover:bg-destructive/10 transition-all duration-300 hover:scale-[1.02]"
          onClick={() => navigate("/")}
        >
          <LogOut className="h-4 w-4" />
          Exit demo
        </Button>
      </main>

      <BottomNav />
    </div>
  );
}

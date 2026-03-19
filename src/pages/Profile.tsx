import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2, CheckCircle2, Users, MapPin, Bell, LogOut, Edit, Camera, Save, X } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function Profile() {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Profile state
  const [profile, setProfile] = useState({
    name: "Ahmed Hassan",
    emiratesId: "784-****-****-01",
    location: "Dubai Marina",
    householdSize: "4",
    propertyType: "Apartment",
    email: "ahmed.hassan@email.ae",
    phone: "+971 50 *** ****",
  });

  const linkedAccounts = [
    { name: "DEWA", status: "Connected", icon: Building2 },
    { name: "DIWA", status: "Connected", icon: Building2 },
  ];

  const handleSaveProfile = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsEditOpen(false);
      toast.success("Profile Updated", {
        description: "Your profile has been updated successfully.",
      });
    }, 1000);
  };

  const handleDisconnect = () => {
    toast.info("Sign Out", {
      description: "You have been signed out successfully.",
    });
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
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
              <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <Camera className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">{profile.name}</h1>
                <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="h-8 w-8 p-0 hover:bg-white/20 rounded-full"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px] bg-card">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold">Edit Profile</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={profile.name}
                          onChange={(e) => setProfile({...profile, name: e.target.value})}
                          className="bg-background"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({...profile, email: e.target.value})}
                          className="bg-background"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={profile.phone}
                          onChange={(e) => setProfile({...profile, phone: e.target.value})}
                          className="bg-background"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="location">Location</Label>
                        <Select 
                          value={profile.location} 
                          onValueChange={(value) => setProfile({...profile, location: value})}
                        >
                          <SelectTrigger className="bg-background">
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
                          value={profile.householdSize} 
                          onValueChange={(value) => setProfile({...profile, householdSize: value})}
                        >
                          <SelectTrigger className="bg-background">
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
                          value={profile.propertyType} 
                          onValueChange={(value) => setProfile({...profile, propertyType: value})}
                        >
                          <SelectTrigger className="bg-background">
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
                        disabled={isLoading}
                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                      <Button 
                        onClick={handleSaveProfile}
                        disabled={isLoading}
                        className="bg-primary hover:bg-primary/90"
                      >
                        {isLoading ? (
                          <>
                            <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-background border-t-transparent" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
              <p className="text-sm opacity-90">Emirates ID: {profile.emiratesId}</p>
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

        {/* Linked Accounts */}
        <Card className="p-5 rounded-2xl border-border hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h3 className="font-semibold mb-4 text-lg">Linked Government Services</h3>
          <div className="space-y-3">
            {linkedAccounts.map((account, index) => (
              <div
                key={account.name}
                className="flex items-center justify-between p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-all duration-300 hover:scale-[1.02]"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <account.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium">{account.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary animate-pulse-eco" />
                  <span className="text-sm text-primary font-medium">{account.status}</span>
                </div>
              </div>
            ))}
          </div>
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
              <span className="text-sm text-primary font-medium">Enabled</span>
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
          onClick={handleDisconnect}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </main>

      <BottomNav />
    </div>
  );
}

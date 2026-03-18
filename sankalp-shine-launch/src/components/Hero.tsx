import { Users, Star, Clock, Car, Heart, Shield, Bike, Building2, Stethoscope, TrendingUp, Users as UsersIcon, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import heroFamily from "@/assets/hero-family.jpg";

// const trustItems = [
//   { icon: Building2, label: "35+ Insurance Partners" },
//   { icon: Users, label: "50,000+ Families Protected" },
//   { icon: Clock, label: "Fast Claim Assistance" },
// ];

const Hero = () => (
  <section className="gradient-hero relative overflow-hidden">
    <div className="absolute top-20 -left-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

    <div className="container py-10 md:py-14 lg:py-16 relative">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left */}
        <div className="animate-fade-in-up">
          <div className="badge-accent mb-4">
            <Star className="h-3.5 w-3.5 fill-current" />
            Trusted by 50,000+ Indian Families
          </div>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.1] text-foreground">
            Compare & Find the Best{" "}
            <span className="text-gradient-primary">Insurance Plans</span>
          </h1>

          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed">
            Unbiased advice and hassle-free comparison across top insurers for your car, health, and business.
          </p>

          {/* Policy Selection Widget */}
          <div className="mt-8 bg-card/60 backdrop-blur-md rounded-2xl shadow-xl shadow-primary/5 border border-border/50 p-2 lg:max-w-2xl">
            <Tabs defaultValue="car" className="w-full">
              <TabsList className="w-full bg-muted/50 p-1 flex flex-wrap sm:flex-nowrap items-center justify-between rounded-xl h-auto gap-1">
                <TabsTrigger value="car" className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 px-2 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  <Car className="h-4 w-4 sm:h-5 sm:w-5" /> <span className="text-[10px] sm:text-sm font-semibold">Car</span>
                </TabsTrigger>
                <TabsTrigger value="bike" className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 px-2 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  <Bike className="h-4 w-4 sm:h-5 sm:w-5" /> <span className="text-[10px] sm:text-sm font-semibold">Bike</span>
                </TabsTrigger>
                <TabsTrigger value="health" className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 px-2 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  <Heart className="h-4 w-4 sm:h-5 sm:w-5" /> <span className="text-[10px] sm:text-sm font-semibold">Health</span>
                </TabsTrigger>
                <TabsTrigger value="topup" className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 px-2 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  <Shield className="h-4 w-4 sm:h-5 sm:w-5" /> <span className="text-[10px] sm:text-sm font-semibold">Topup</span>
                </TabsTrigger>
                <TabsTrigger value="pcv" className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 px-2 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  <Truck className="h-4 w-4 sm:h-5 sm:w-5" /> <span className="text-[10px] sm:text-sm font-semibold">PCV</span>
                </TabsTrigger>
                <TabsTrigger value="gcv" className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 px-2 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                  <Truck className="h-4 w-4 sm:h-5 sm:w-5" /> <span className="text-[10px] sm:text-sm font-semibold">GCV</span>
                </TabsTrigger>
              </TabsList>

              {['car', 'bike', 'health', 'topup', 'pcv', 'gcv'].map((type) => (
                <TabsContent key={type} value={type} className="p-3 sm:p-5 outline-none mt-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h3 className="text-lg sm:text-xl font-bold mb-4 capitalize text-foreground">
                    Start Your {type === 'pcv' ? 'PCV' : type === 'gcv' ? 'GCV' : type} Insurance Now
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                    <div className="sm:col-span-5 space-y-1.5 flex flex-col">
                      <label className="text-xs font-semibold text-muted-foreground ml-1">
                        {type === 'health' || type === 'topup' ? 'Name / PIN Code' : 'Registration Number'}
                      </label>
                      <Input
                        placeholder={type === 'health' || type === 'topup' ? "Enter details" : "eg: DLBCB1213"}
                        className="h-12 bg-background border-border/60 text-base shadow-sm focus-visible:ring-primary"
                      />
                    </div>

                    <div className="sm:col-span-4 space-y-1.5 flex flex-col">
                      <label className="text-xs font-semibold text-muted-foreground ml-1">Mobile Number</label>
                      <Input
                        placeholder="+91 eg: 99XXXXXX44"
                        className="h-12 bg-background border-border/60 text-base shadow-sm focus-visible:ring-primary"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <Button variant="default" className="w-full h-12 text-sm font-bold shadow-md shadow-primary/20 bg-[#3b5998] hover:bg-[#3b5998]/90 text-white border-0 transition-transform active:scale-[0.98]">
                        Get Price <span className="ml-1 text-lg leading-none">›</span>
                      </Button>
                    </div>
                  </div>

                  {(type !== 'health' && type !== 'topup') && (
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                      <a href="#no-reg" className="text-destructive hover:text-destructive/80 hover:underline transition-colors shrink-0">
                        Don't know Reg. No.?
                      </a>
                      <a href="#new-vehicle" className="text-primary hover:text-primary/80 hover:underline transition-colors shrink-0">
                        It's a New {type === 'bike' ? 'Bike' : type === 'pcv' ? 'Passenger vehicle' : type === 'gcv' ? 'Goods vehicle' : 'Vehicle'}
                      </a>
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Trust Indicators */}
          {/* <div className="mt-6 flex flex-wrap gap-5">
            {trustItems.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/8 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-foreground">{label}</span>
              </div>
            ))}
          </div> */}
        </div>

        {/* Right — Image */}
        <div className="animate-fade-in-up animation-delay-200 hidden lg:flex justify-end">
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/15 via-accent/10 to-transparent blur-2xl" />
            <img
              src={heroFamily}
              alt="Happy family protected by Sankalp Insurance"
              className="relative rounded-[2rem] w-full max-w-lg xl:max-w-xl object-cover shadow-2xl ring-1 ring-border/40 aspect-[4/5] lg:aspect-auto"
            />
            <div className="absolute -bottom-3 left-4 bg-card rounded-xl px-4 py-2.5 shadow-lg border border-border/60 animate-float">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-accent/20 flex items-center justify-center">
                  <Star className="h-3.5 w-3.5 text-accent fill-accent" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground">Customer Rating</p>
                  <p className="text-xs font-bold text-foreground">4.8 / 5.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
);

export default Hero;

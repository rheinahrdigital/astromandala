import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Heart, Brain, Compass, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CosmicDivider, SpinningMandala, AstrologicalChart, ConstellationPattern } from "./Decorations";

export function About() {
  const values = [
    {
      icon: Heart,
      title: "Authenticity",
      description: "Living true to your cosmic nature and inner wisdom"
    },
    {
      icon: Brain,
      title: "Balance",
      description: "Harmonizing reason and intuition, ancient wisdom and modern insights"
    },
    {
      icon: Compass,
      title: "Integrity",
      description: "Ethical guidance rooted in empathy and genuine care"
    },
    {
      icon: Users,
      title: "Community",
      description: "Building connections among seekers and wisdom sharers"
    }
  ];

  return (
    <section id="about" className="py-20 smash-gradient relative overflow-hidden">
      {/* Magical Floating Sparkles */}
      <div className="absolute top-10 left-[10%] w-1 h-1 bg-[#F4E4A6] rounded-full animate-twinkle opacity-80"></div>
      <div className="absolute top-20 right-[15%] w-1.5 h-1.5 bg-[#B8A1DD] rounded-full animate-twinkle opacity-70" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-32 left-[20%] w-0.5 h-0.5 bg-[#F4E4A6] rounded-full animate-twinkle opacity-90" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-40 right-[25%] w-1 h-1 bg-[#6BA292] rounded-full animate-twinkle opacity-60" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-32 left-[30%] w-1.5 h-1.5 bg-[#F4E4A6] rounded-full animate-float opacity-75" style={{ animationDelay: '3s' }}></div>
      <div className="absolute bottom-20 right-[35%] w-1 h-1 bg-[#B8A1DD] rounded-full animate-float opacity-65" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute bottom-40 left-[40%] w-0.5 h-0.5 bg-[#F4E4A6] rounded-full animate-twinkle opacity-85" style={{ animationDelay: '2.5s' }}></div>
      
      {/* Gentle Glowing Orbs */}
      <div className="absolute top-1/4 left-[8%] w-12 h-12 bg-[#F4E4A6]/10 rounded-full blur-sm animate-float opacity-60" style={{ animationDelay: '4s' }}></div>
      <div className="absolute top-2/3 right-[12%] w-16 h-16 bg-[#B8A1DD]/8 rounded-full blur-sm animate-float opacity-50" style={{ animationDelay: '6s' }}></div>
      <div className="absolute bottom-1/3 left-[60%] w-10 h-10 bg-[#6BA292]/12 rounded-full blur-sm animate-float opacity-40" style={{ animationDelay: '2s' }}></div>
      
      {/* Larger Decorative Elements */}
      <div className="absolute top-16 right-[5%] opacity-25">
        <AstrologicalChart />
      </div>
      <div className="absolute bottom-20 left-[5%] opacity-30">
        <ConstellationPattern />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-[#F4E4A6] text-[#F4E4A6] bg-[#F4E4A6]/10">
            About AHA Academy
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-6 text-[#F4E4A6] font-playfair">
            Your Guide to the Stars
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-[Montserrat]">
            Founded by Arno Holzmann, AHA Academy transforms lives through the profound wisdom of astrology,
            creating "aha-moments" that illuminate your path to authentic living.
          </p>
        </div>

        <CosmicDivider />

        {/* Founder Story */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl mb-6 text-[#F4E4A6] font-playfair">
              From Skeptic to Sage
            </h3>
            <p className="text-lg mb-6 leading-relaxed text-gray-200 font-[Montserrat]">
              Arno Holzmann's journey began like many others—with skepticism. But through personal transformation 
              and deep study, he discovered astrology's power as a <em className="text-[#F4E4A6]">mandala</em>—a cosmic key that unlocks 
              understanding of the psyche and life's deeper patterns.
            </p>
            <p className="text-lg mb-6 leading-relaxed text-gray-200">
              Today, Arno blends Western and Indian astrology with psychology and ancient wisdom, creating 
              an accessible yet profound educational experience that has guided thousands toward their authentic selves.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-[#B8A1DD]/20 text-[#B8A1DD] border border-[#B8A1DD]/30">Certified Astrologer</Badge>
              <Badge className="bg-[#6BA292]/20 text-[#6BA292] border border-[#6BA292]/30">Psychology Background</Badge>
              <Badge className="bg-[#F6C177]/20 text-[#F6C177] border border-[#F6C177]/30">15+ Years Experience</Badge>
            </div>
          </div>
          
          <div className="relative">
            {/* Magical sparkles around the photo */}
            <div className="absolute -top-4 -left-4 w-2 h-2 bg-[#F4E4A6] rounded-full animate-twinkle opacity-80"></div>
            <div className="absolute -top-2 -right-6 w-1 h-1 bg-[#B8A1DD] rounded-full animate-twinkle opacity-70" style={{ animationDelay: '1s' }}></div>
            <div className="absolute -bottom-6 -left-2 w-1.5 h-1.5 bg-[#6BA292] rounded-full animate-twinkle opacity-60" style={{ animationDelay: '2s' }}></div>
            <div className="absolute -bottom-4 -right-4 w-1 h-1 bg-[#F4E4A6] rounded-full animate-twinkle opacity-90" style={{ animationDelay: '0.5s' }}></div>
            
            <div className="aspect-square bg-gradient-to-br from-[#1A2238] to-[#3A3D5C] rounded-full p-8 mandala-pattern relative border-2 border-[#F4E4A6]/30">
              {/* Background Mandala */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <SpinningMandala size={300} className="text-[#F4E4A6]" />
              </div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
                alt="Arno Holzmann - Founder of AHA Academy"
                className="w-full h-full object-cover rounded-full border-4 border-[#F4E4A6] relative z-10"
              />
              {/* Gentle glow around the image */}
              <div className="absolute inset-0 rounded-full bg-[#F4E4A6]/5 blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-[#F4E4A6] rounded-full flex items-center justify-center animate-float">
              <span className="text-[#1A2238] text-2xl animate-twinkle">✨</span>
            </div>
            
            {/* Orbiting elements with visible colors */}
            <div className="absolute -top-2 -left-2 w-4 h-4 bg-[#B8A1DD] rounded-full animate-orbit opacity-80" style={{ animationDuration: '15s' }}></div>
            <div className="absolute -bottom-2 -left-8 w-3 h-3 bg-[#6BA292] rounded-full animate-orbit opacity-70" style={{ animationDuration: '25s', animationDirection: 'reverse' }}></div>
          </div>
        </div>

        <CosmicDivider />

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="border-[#B8A1DD]/30 bg-gradient-to-br from-[#1A2238]/50 to-[#B8A1DD]/20 cosmic-hover aha-moment relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-4 right-4 opacity-15">
              <ConstellationPattern />
            </div>
            {/* Magical sparkles inside card */}
            <div className="absolute top-6 left-6 w-1 h-1 bg-[#F4E4A6] rounded-full animate-twinkle opacity-60" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute bottom-8 right-8 w-0.5 h-0.5 bg-[#B8A1DD] rounded-full animate-twinkle opacity-70" style={{ animationDelay: '1.5s' }}></div>
            <CardContent className="p-8 relative z-10">
              <h3 className="text-2xl mb-4 text-[#F4E4A6] font-playfair">Our Mission</h3>
              <p className="text-lg leading-relaxed text-gray-200 font-[Montserrat]">
                To empower individuals to discover their true selves and life's purpose through 
                the transformative wisdom of astrology, providing accessible, entertaining, and 
                deeply insightful education that inspires confidence, clarity, and authentic living.
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-[#F4E4A6]/30 bg-gradient-to-br from-[#1A2238]/50 to-[#F4E4A6]/20 cosmic-hover aha-moment relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-4 right-4 opacity-12">
              <AstrologicalChart />
            </div>
            {/* Magical sparkles inside card */}
            <div className="absolute top-8 left-8 w-1 h-1 bg-[#B8A1DD] rounded-full animate-twinkle opacity-65" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-6 right-6 w-0.5 h-0.5 bg-[#F4E4A6] rounded-full animate-twinkle opacity-80" style={{ animationDelay: '2s' }}></div>
            <CardContent className="p-8 relative z-10">
              <h3 className="text-2xl mb-4 text-[#F4E4A6] font-playfair">Our Vision</h3>
              <p className="text-lg leading-relaxed text-gray-200">
                To be the world's leading online academy for astrological self-mastery, 
                renowned for sparking aha-moments, building a global community of wisdom seekers, 
                and leaving a legacy of empowered, enlightened, and fulfilled lives.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values */}
        <div>
          <h3 className="text-3xl text-center mb-12 text-[#F4E4A6] font-playfair">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center cosmic-hover aha-moment border-[#F4E4A6]/30 bg-gradient-to-br from-[#1A2238]/50 to-[#3A3D5C]/30 backdrop-blur-sm relative overflow-hidden">
                <CardContent className="p-8 relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#F4E4A6] to-[#F6C177] rounded-full flex items-center justify-center mx-auto mb-4 animate-float mandala-border relative">
                    <value.icon className="w-8 h-8 text-[#1A2238]" />
                    {/* Glow around icon */}
                    <div className="absolute inset-0 rounded-full bg-[#F4E4A6]/20 blur-md"></div>
                  </div>
                  <h4 className="text-xl mb-3 text-[#F4E4A6] font-playfair">{value.title}</h4>
                  <p className="text-gray-300 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
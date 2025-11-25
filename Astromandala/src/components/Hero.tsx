import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "figma:asset/3953cf26145c97a4ea4618487d76586b1d1cceb1.png";
import mandalaImage from "figma:asset/fa01dd47cc1d6df1ca66c4125425544e8f46a988.png";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
      </div>

      {/* Content - Two Column Layout */}
      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="lg:col-span-2 max-w-5xl lg:-ml-8">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-[var(--celestial-gold)]/20 backdrop-blur-sm border border-[var(--celestial-gold)]/30 rounded-full text-[var(--celestial-gold)] text-sm tracking-wider mb-4">
                  WISDOM OF THE STARS ONLINE ACADEMY
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl mb-6 text-white font-playfair leading-tight">
                Decode Your Destiny. 
                <span className="block text-[var(--celestial-gold)]">
                  Master the Art of Living.
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed font-[Montserrat]">
                Discover the transformative wisdom of astrology to understand yourself, connect with others, and navigate your unique path with purpose. Unlock the "aha-moments" that illuminate your journey to a more authentic, empowered life.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <Button 
                  size="lg" 
                  className="gold-gradient text-[var(--cosmic-blue)] hover:opacity-90 transition-all duration-300 px-8 py-6 text-lg group"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-[var(--celestial-gold)] text-[var(--celestial-gold)] bg-[var(--cosmic-blue)]/10 hover:bg-transparent hover:text-white px-8 py-6 text-lg backdrop-blur-sm"
                >
                  Explore Courses
                </Button>
              </div>
              
              <div className="mt-12">
                <p className="text-gray-300 text-sm mb-4">Join thousands of wisdom seekers</p>
                <div className="flex space-x-8 text-[var(--celestial-gold)]">
                  <div>
                    <div className="text-2xl">5000+</div>
                    <div className="text-xs text-gray-400">Students</div>
                  </div>
                  <div>
                    <div className="text-2xl">15+</div>
                    <div className="text-xs text-gray-400">Courses</div>
                  </div>
                  <div>
                    <div className="text-2xl">4.9★</div>
                    <div className="text-xs text-gray-400">Rating</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Mandala Image */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative">
                {/* Cosmic glow effect behind mandala */}
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--celestial-gold)]/20 to-[var(--gold-warm)]/20 rounded-full blur-3xl scale-150"></div>
                
                {/* Main mandala image */}
                <img 
                  src={mandalaImage} 
                  alt="Sacred Mandala - Cosmic Wisdom Symbol"
                  className="relative z-10 w-[28rem] h-[28rem] object-contain animate-spin-slow opacity-80 hover:opacity-100 transition-opacity duration-700"
                />
                
                {/* Floating cosmic elements around mandala */}
                <div className="absolute -top-4 -left-4 w-3 h-3 bg-[var(--celestial-gold)] rounded-full animate-twinkle opacity-60"></div>
                <div className="absolute -bottom-6 -right-6 w-2 h-2 bg-[var(--soft-lavender)] rounded-full animate-twinkle opacity-70" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/4 -right-8 w-2 h-2 bg-[var(--gold-warm)] rounded-full animate-twinkle opacity-50" style={{ animationDelay: '2s' }}></div>
                <div className="absolute bottom-1/3 -left-6 w-3 h-3 bg-[var(--sage-green)] rounded-full animate-twinkle opacity-60" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-[var(--celestial-gold)] animate-bounce">
        <div className="w-6 h-10 border-2 border-[var(--celestial-gold)] rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[var(--celestial-gold)] rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
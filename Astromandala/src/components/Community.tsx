import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Star, Quote, Users, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CosmicDivider, SpinningMandala, ConstellationPattern } from "./Decorations";

export function Community() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Life Coach",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "AHA Academy didn't just teach me astrology—it gave me the tools to understand myself and guide others. The aha-moments are real and life-changing."
    },
    {
      name: "Michael Rodriguez",
      role: "Entrepreneur",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "I was skeptical at first, but Arno's approach blends science with wisdom perfectly. My business decisions are now aligned with my cosmic blueprint."
    },
    {
      name: "Emma Thompson",
      role: "Therapist",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "The depth of knowledge and caring community here is unmatched. I've integrated astrological insights into my practice with amazing results."
    }
  ];

  const communityStats = [
    { number: "5,000+", label: "Wisdom Seekers", icon: Users },
    { number: "15+", label: "Countries", icon: Heart },
    { number: "98%", label: "Satisfaction Rate", icon: Star },
    { number: "500+", label: "Success Stories", icon: Quote }
  ];

  return (
    <section id="community" className="py-20 bg-gradient-to-b from-[var(--mystic-indigo)] via-[var(--cosmic-blue)] to-[var(--mystic-indigo)] relative overflow-hidden">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 constellation-pattern opacity-15"></div>
      <div className="absolute inset-0 sacred-geometry opacity-10"></div>
      
      {/* Background Decorations */}
      <div className="absolute top-40 right-10 opacity-20">
        <SpinningMandala size={200} />
      </div>
      <div className="absolute bottom-60 left-20 opacity-25">
        <ConstellationPattern />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-[var(--sage-green)] text-[var(--sage-green)] bg-[var(--sage-green)]/10">
            Our Community
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-6 text-[var(--celestial-gold)] font-playfair">
            A Global Family of Seekers
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Join thousands of like-minded souls on a journey of discovery, growth, and authentic living. 
            Together, we're creating a more enlightened world, one aha-moment at a time.
          </p>
        </div>

        <CosmicDivider />

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {communityStats.map((stat, index) => (
            <Card key={index} className="text-center cosmic-hover border-[var(--celestial-gold)]/30 bg-[var(--cosmic-blue)]/40 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute inset-0 sacred-geometry opacity-20"></div>
              <CardContent className="p-6 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--sage-green)] to-[var(--soft-lavender)] rounded-full flex items-center justify-center mx-auto mb-3 animate-float">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl text-[var(--celestial-gold)] mb-2">{stat.number}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl text-center mb-12 text-[var(--celestial-gold)] font-playfair">
            What Our Students Say
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="relative cosmic-hover border-[var(--celestial-gold)]/30 bg-[var(--cosmic-blue)]/30 backdrop-blur-sm overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
                  <ConstellationPattern />
                </div>
                <div className="absolute inset-0 astrological-chart opacity-5"></div>
                <CardContent className="p-8 relative z-10">
                  <Quote className="w-8 h-8 text-[var(--celestial-gold)] mb-4 opacity-70" />
                  
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-[var(--celestial-gold)] animate-twinkle" style={{ animationDelay: `${i * 0.2}s` }} />
                    ))}
                  </div>
                  
                  <p className="text-gray-200 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center space-x-3">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[var(--celestial-gold)]"
                    />
                    <div>
                      <p className="text-[var(--celestial-gold)]">{testimonial.name}</p>
                      <p className="text-sm text-gray-300">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Values */}
        <div className="bg-gradient-to-r from-[var(--cosmic-blue)]/60 to-[var(--mystic-indigo)]/60 backdrop-blur-sm border border-[var(--celestial-gold)]/20 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 constellation-pattern opacity-10"></div>
          <div className="absolute inset-0 cosmic-rays opacity-5"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl mb-6 text-[var(--celestial-gold)] font-playfair">Join Our Circle of Wisdom</h3>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              We're more than just an academy—we're a supportive community where seekers become sages, 
              and wisdom is shared with open hearts and minds.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[var(--celestial-gold)] to-[var(--gold-warm)] rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
                  <Users className="w-8 h-8 text-[var(--cosmic-blue)]" />
                </div>
                <h4 className="text-lg mb-2 text-[var(--celestial-gold)] font-playfair">Supportive Network</h4>
                <p className="text-gray-300 text-sm">Connect with fellow learners and experienced mentors</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[var(--celestial-gold)] to-[var(--gold-warm)] rounded-full flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: '0.5s' }}>
                  <Heart className="w-8 h-8 text-[var(--cosmic-blue)]" />
                </div>
                <h4 className="text-lg mb-2 text-[var(--celestial-gold)] font-playfair">Authentic Growth</h4>
                <p className="text-gray-300 text-sm">Share your journey in a safe, judgment-free space</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[var(--celestial-gold)] to-[var(--gold-warm)] rounded-full flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: '1s' }}>
                  <Star className="w-8 h-8 text-[var(--cosmic-blue)]" />
                </div>
                <h4 className="text-lg mb-2 text-[var(--celestial-gold)] font-playfair">Ongoing Support</h4>
                <p className="text-gray-300 text-sm">Lifetime access to our community and resources</p>
              </div>
            </div>
            
            <Button 
              size="lg" 
              className="gold-gradient text-[var(--cosmic-blue)] hover:opacity-90 transition-opacity px-8 aha-moment"
            >
              Join Our Community
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
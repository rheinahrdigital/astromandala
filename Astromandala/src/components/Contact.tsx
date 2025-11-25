import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Mail, MapPin, Phone, Clock, Send, Sparkles } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-[var(--cosmic-blue)] via-[var(--mystic-indigo)] to-[var(--cosmic-blue)] relative overflow-hidden">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 constellation-pattern opacity-10"></div>
      <div className="absolute inset-0 sacred-geometry opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-[var(--celestial-gold)] text-[var(--celestial-gold)] bg-[var(--celestial-gold)]/10">
            Get in Touch
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-6 text-[var(--celestial-gold)] font-playfair">
            Ready for Your Aha-Moment?
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Your cosmic journey begins with a single step. Reach out to us and let's explore 
            the wisdom of the stars together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-[var(--cosmic-blue)]/40 backdrop-blur-sm border-[var(--celestial-gold)]/30 relative overflow-hidden">
            <div className="absolute inset-0 astrological-chart opacity-5"></div>
            <CardContent className="p-8 relative z-10">
              <div className="flex items-center space-x-2 mb-6">
                <Sparkles className="w-6 h-6 text-[var(--celestial-gold)] animate-twinkle" />
                <h3 className="text-2xl text-[var(--celestial-gold)] font-playfair">Send Us a Message</h3>
              </div>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 text-[var(--celestial-gold)]">First Name</label>
                    <Input 
                      placeholder="Your first name"
                      className="bg-[var(--cosmic-blue)]/30 border-[var(--celestial-gold)]/30 text-white placeholder:text-gray-400 focus:border-[var(--celestial-gold)]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-[var(--celestial-gold)]">Last Name</label>
                    <Input 
                      placeholder="Your last name"
                      className="bg-[var(--cosmic-blue)]/30 border-[var(--celestial-gold)]/30 text-white placeholder:text-gray-400 focus:border-[var(--celestial-gold)]"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm mb-2 text-[var(--celestial-gold)]">Email</label>
                  <Input 
                    type="email"
                    placeholder="your.email@example.com"
                    className="bg-[var(--cosmic-blue)]/30 border-[var(--celestial-gold)]/30 text-white placeholder:text-gray-400 focus:border-[var(--celestial-gold)]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm mb-2 text-[var(--celestial-gold)]">Birth Date (Optional)</label>
                  <Input 
                    type="date"
                    className="bg-[var(--cosmic-blue)]/30 border-[var(--celestial-gold)]/30 text-white focus:border-[var(--celestial-gold)]"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Help us provide more personalized guidance
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm mb-2 text-[var(--celestial-gold)]">Message</label>
                  <Textarea 
                    placeholder="Tell us about your interest in astrology or any questions you have..."
                    rows={5}
                    className="bg-[var(--cosmic-blue)]/30 border-[var(--celestial-gold)]/30 text-white placeholder:text-gray-400 focus:border-[var(--celestial-gold)] resize-none"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full gold-gradient text-[var(--cosmic-blue)] hover:opacity-90 transition-opacity aha-moment"
                  size="lg"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information & CTA */}
          <div className="space-y-8">
            {/* Contact Details */}
            <Card className="bg-[var(--cosmic-blue)]/40 backdrop-blur-sm border-[var(--celestial-gold)]/30 relative overflow-hidden">
              <div className="absolute inset-0 constellation-pattern opacity-10"></div>
              <CardContent className="p-8 relative z-10">
                <h3 className="text-2xl mb-6 text-[var(--celestial-gold)] font-playfair">Get in Touch</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[var(--celestial-gold)]/20 rounded-full flex items-center justify-center animate-float">
                      <Mail className="w-5 h-5 text-[var(--celestial-gold)]" />
                    </div>
                    <div>
                      <p className="text-[var(--celestial-gold)]">hello@aha-astrology.com</p>
                      <p className="text-sm text-gray-300">We'll respond within 24 hours</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[var(--celestial-gold)]/20 rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '0.5s' }}>
                      <Phone className="w-5 h-5 text-[var(--celestial-gold)]" />
                    </div>
                    <div>
                      <p className="text-[var(--celestial-gold)]">+1 (555) 123-STAR</p>
                      <p className="text-sm text-gray-300">Mon-Fri 9AM-6PM PST</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[var(--celestial-gold)]/20 rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                      <MapPin className="w-5 h-5 text-[var(--celestial-gold)]" />
                    </div>
                    <div>
                      <p className="text-[var(--celestial-gold)]">Online Academy</p>
                      <p className="text-sm text-gray-300">Serving students worldwide</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[var(--celestial-gold)]/20 rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '1.5s' }}>
                      <Clock className="w-5 h-5 text-[var(--celestial-gold)]" />
                    </div>
                    <div>
                      <p className="text-[var(--celestial-gold)]">24/7 Course Access</p>
                      <p className="text-sm text-gray-300">Learn at your own pace</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Start CTA */}
            <Card className="bg-gradient-to-br from-[var(--cosmic-blue)]/60 to-[var(--mystic-indigo)]/60 backdrop-blur-sm border border-[var(--celestial-gold)]/30 text-white relative overflow-hidden">
              <div className="absolute inset-0 cosmic-rays opacity-10"></div>
              <CardContent className="p-8 text-center relative z-10">
                <h3 className="text-2xl mb-4 text-[var(--celestial-gold)] font-playfair">Ready to Begin?</h3>
                <p className="text-gray-200 mb-6">
                  Don't wait for the perfect moment—your stars are aligned right now. 
                  Start your transformation today with our free mini-course.
                </p>
                <Button 
                  size="lg" 
                  className="gold-gradient text-[var(--cosmic-blue)] hover:opacity-90 transition-opacity mb-4 aha-moment"
                >
                  Get Free Mini-Course
                </Button>
                <p className="text-sm text-gray-300">
                  No credit card required • 3 lessons • Instant access
                </p>
              </CardContent>
            </Card>

            {/* FAQ Quick Links */}
            <Card className="bg-[var(--cosmic-blue)]/40 backdrop-blur-sm border-[var(--celestial-gold)]/30 relative overflow-hidden">
              <div className="absolute inset-0 sacred-geometry opacity-10"></div>
              <CardContent className="p-8 relative z-10">
                <h3 className="text-xl mb-4 text-[var(--celestial-gold)] font-playfair">Quick Questions?</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-[var(--celestial-gold)]">How do I know if astrology is right for me?</p>
                    <p className="text-gray-300">If you're curious about yourself and life's patterns, you're already on the right path.</p>
                  </div>
                  <div>
                    <p className="text-[var(--celestial-gold)]">Do I need any prior experience?</p>
                    <p className="text-gray-300">Not at all! We welcome complete beginners and guide you every step of the way.</p>
                  </div>
                  <div>
                    <p className="text-[var(--celestial-gold)]">What if I'm skeptical?</p>
                    <p className="text-gray-300">Perfect! Arno was too. Healthy skepticism leads to deeper understanding.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
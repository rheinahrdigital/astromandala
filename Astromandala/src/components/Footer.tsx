import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Star, Sparkles, Facebook, Twitter, Instagram, Youtube, Mail, Heart } from "lucide-react";

export function Footer() {
  const footerLinks = {
    courses: [
      { name: "Astrology Foundations", href: "#" },
      { name: "Advanced Chart Reading", href: "#" },
      { name: "Astrology Mastery", href: "#" },
      { name: "Aha-Moments Intensive", href: "#" }
    ],
    resources: [
      { name: "Free Birth Chart", href: "#" },
      { name: "Daily Horoscope", href: "#" },
      { name: "Astrology Blog", href: "#" },
      { name: "Cosmic Calendar", href: "#" }
    ],
    support: [
      { name: "Help Center", href: "#" },
      { name: "Contact Us", href: "#" },
      { name: "Student Login", href: "#" },
      { name: "Community Forum", href: "#" }
    ],
    company: [
      { name: "About Arno", href: "#" },
      { name: "Our Mission", href: "#" },
      { name: "Testimonials", href: "#" },
      { name: "Careers", href: "#" }
    ]
  };

  return (
    <footer className="bg-gradient-to-b from-[var(--cosmic-blue)] to-[var(--mystic-indigo)] text-white relative overflow-hidden">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 constellation-pattern opacity-10"></div>
      <div className="absolute inset-0 cosmic-rays opacity-5"></div>
      
      {/* Newsletter Section */}
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="bg-[var(--cosmic-blue)]/30 backdrop-blur-sm border border-[var(--celestial-gold)]/20 rounded-2xl p-8 mb-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 astrological-chart opacity-5"></div>
          <div className="relative z-10">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[var(--celestial-gold)] to-[var(--gold-warm)] rounded-full flex items-center justify-center animate-float">
                <Mail className="w-8 h-8 text-[var(--cosmic-blue)]" />
              </div>
            </div>
            <h3 className="text-2xl mb-4 text-[var(--celestial-gold)] font-playfair">Stay Connected to the Cosmos</h3>
            <p className="text-gray-200 mb-6 max-w-2xl mx-auto">
              Get weekly cosmic insights, course updates, and exclusive content delivered to your inbox. 
              Join 10,000+ subscribers on their journey to wisdom.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-[var(--cosmic-blue)]/40 border border-[var(--celestial-gold)]/30 text-white placeholder-gray-300 focus:outline-none focus:border-[var(--celestial-gold)]"
              />
              <Button className="gold-gradient text-[var(--cosmic-blue)] hover:opacity-90 px-8 whitespace-nowrap aha-moment">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-gray-300 mt-3">
              No spam, unsubscribe anytime. Your cosmic privacy is sacred to us.
            </p>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--celestial-gold)] to-[var(--gold-warm)] flex items-center justify-center">
                  <Star className="w-5 h-5 text-[var(--cosmic-blue)]" />
                </div>
                <Sparkles className="w-4 h-4 text-[var(--celestial-gold)] absolute -top-1 -right-1 animate-twinkle" />
              </div>
              <div>
                <div className="text-xl tracking-wider text-[var(--celestial-gold)] font-playfair">
                  <span className="font-playfair">AHA</span>
                </div>
                <div className="text-xs text-gray-300 -mt-1">
                  Supertool Astrology
                </div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Empowering individuals to discover their true selves through the transformative wisdom of astrology. 
              Your journey to cosmic understanding starts here.
            </p>
            <div className="flex space-x-3">
              <Button size="icon" variant="ghost" className="text-gray-300 hover:text-[var(--celestial-gold)] hover:bg-[var(--celestial-gold)]/10 cosmic-hover">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-300 hover:text-[var(--celestial-gold)] hover:bg-[var(--celestial-gold)]/10 cosmic-hover">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-300 hover:text-[var(--celestial-gold)] hover:bg-[var(--celestial-gold)]/10 cosmic-hover">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-300 hover:text-[var(--celestial-gold)] hover:bg-[var(--celestial-gold)]/10 cosmic-hover">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Links Sections */}
          <div>
            <h4 className="text-[var(--celestial-gold)] mb-4 font-playfair">Courses</h4>
            <ul className="space-y-2">
              {footerLinks.courses.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-[var(--celestial-gold)] text-sm transition-colors cosmic-hover">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[var(--celestial-gold)] mb-4 font-playfair">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-[var(--celestial-gold)] text-sm transition-colors cosmic-hover">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[var(--celestial-gold)] mb-4 font-playfair">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-[var(--celestial-gold)] text-sm transition-colors cosmic-hover">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[var(--celestial-gold)] mb-4 font-playfair">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-[var(--celestial-gold)] text-sm transition-colors cosmic-hover">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-[var(--celestial-gold)]/20 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <span>© 2024 AHA - Supertool Astrology. Made with</span>
            <Heart className="w-4 h-4 text-[var(--celestial-gold)] animate-twinkle" />
            <span>for wisdom seekers everywhere.</span>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="hover:text-[var(--celestial-gold)] transition-colors cosmic-hover">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--celestial-gold)] transition-colors cosmic-hover">Terms of Service</a>
            <a href="#" className="hover:text-[var(--celestial-gold)] transition-colors cosmic-hover">Cookie Policy</a>
          </div>
        </div>

        {/* Final Touch */}
        <div className="text-center mt-8 pt-8 border-t border-[var(--celestial-gold)]/20">
          <p className="text-[var(--celestial-gold)] text-sm italic">
            "As above, so below. Your cosmic journey begins with a single step toward wisdom."
          </p>
        </div>
      </div>
    </footer>
  );
}
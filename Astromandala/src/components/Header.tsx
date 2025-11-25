import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, Star, Sparkles } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Courses", href: "#courses" },
  { name: "Community", href: "#community" },
  { name: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-black/10 backdrop-blur-md border-b border-[#F4E4A6]/20 bg-[rgba(0,0,0,0.1)]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <div className="w-10 h-10 rounded-full cosmic-gradient flex items-center justify-center">
                <Star className="w-5 h-5 text-[var(--celestial-gold)]" />
              </div>
              <Sparkles className="w-4 h-4 text-[var(--celestial-gold)] absolute -top-1 -right-1" />
            </div>
            <div>
              <div className="text-xl tracking-wider text-[#F4E4A6]">
                <span className="font-playfair">AHA</span>
              </div>
              <div className="text-xs text-[#F4E4A6]/70 -mt-1">
                Supertool Astrology
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[#F4E4A6] hover:text-[#F4E4A6]/80 transition-colors duration-200 font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              className="gold-gradient text-[var(--cosmic-blue)] hover:opacity-90 transition-opacity"
            >
              Start Your Journey
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#F4E4A6] hover:text-[#F4E4A6]/80 hover:bg-[#F4E4A6]/10">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-[var(--cosmic-blue)]/95 backdrop-blur-md border-[#F4E4A6]/20">
                <div className="flex flex-col space-y-6 mt-8">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-lg text-[#F4E4A6] hover:text-[#F4E4A6]/80 transition-colors duration-200"
                    >
                      {item.name}
                    </a>
                  ))}
                  <Button 
                    className="gold-gradient text-[var(--cosmic-blue)] hover:opacity-90 transition-opacity mt-6"
                  >
                    Start Your Journey
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
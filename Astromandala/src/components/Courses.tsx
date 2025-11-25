import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Clock, Users, Star, BookOpen, Zap, Compass } from "lucide-react";
import { OrbitingPlanets, ConstellationPattern, CosmicDivider } from "./Decorations";

export function Courses() {
  const courses = [
    {
      title: "Astrology Foundations",
      subtitle: "Your Cosmic ABC's",
      description: "Master the fundamentals of astrology from planets and signs to houses and aspects. Perfect for beginners ready to decode their cosmic blueprint.",
      level: "Beginner",
      duration: "8 weeks",
      students: "2,500+",
      rating: 4.9,
      icon: BookOpen,
      features: ["Birth chart basics", "Planet meanings", "Sign characteristics", "House system"],
      price: "$197"
    },
    {
      title: "Advanced Chart Reading",
      subtitle: "Deep Cosmic Insights",
      description: "Dive deeper into chart interpretation, aspects, and advanced techniques. Learn to read the subtle energies and life patterns in any birth chart.",
      level: "Intermediate", 
      duration: "12 weeks",
      students: "1,200+",
      rating: 4.8,
      icon: Compass,
      features: ["Complex aspects", "Transits & progressions", "Relationship astrology", "Career guidance"],
      price: "$397"
    },
    {
      title: "Astrology Mastery",
      subtitle: "Become a Cosmic Guide",
      description: "Our comprehensive program for aspiring professional astrologers. Learn advanced techniques, counseling skills, and business fundamentals.",
      level: "Advanced",
      duration: "24 weeks",
      students: "800+",
      rating: 4.9,
      icon: Star,
      features: ["Professional certification", "Client consultation skills", "Business setup", "Mentorship included"],
      price: "$997"
    },
    {
      title: "Aha-Moments Intensive",
      subtitle: "Transform Your Life",
      description: "A personalized journey combining your unique chart with practical life applications. Experience breakthrough insights that change everything.",
      level: "All Levels",
      duration: "6 weeks",
      students: "500+",
      rating: 5.0,
      icon: Zap,
      features: ["Personal chart analysis", "Life purpose clarity", "Relationship insights", "Career alignment"],
      price: "$297"
    }
  ];

  return (
    <section id="courses" className="py-20 cosmic-mesh-gradient relative overflow-hidden">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 constellation-pattern opacity-15"></div>
      
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 opacity-20">
        <OrbitingPlanets />
      </div>
      <div className="absolute bottom-20 right-20 opacity-25">
        <ConstellationPattern />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-[var(--celestial-gold)] text-[var(--celestial-gold)] bg-[var(--celestial-gold)]/10">
            Our Courses
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-6 text-[var(--celestial-gold)] font-playfair">
            Your Journey to Cosmic Wisdom
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            From curious beginner to confident practitioner, we guide you through every stage 
            of your astrological journey with structured, entertaining, and transformative courses.
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {courses.map((course, index) => (
            <Card key={index} className="bg-[var(--cosmic-blue)]/40 backdrop-blur-sm border-[var(--celestial-gold)]/30 hover:bg-[var(--cosmic-blue)]/60 transition-all duration-300 group cosmic-hover aha-moment relative overflow-hidden">
              {/* Subtle background pattern */}
              <div className="absolute top-0 right-0 w-24 h-24 opacity-10">
                <ConstellationPattern />
              </div>
              <div className="absolute inset-0 sacred-geometry opacity-5"></div>
              
              <CardHeader className="pb-4 relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[var(--celestial-gold)] to-[var(--gold-warm)] rounded-lg flex items-center justify-center">
                      <course.icon className="w-6 h-6 text-[var(--cosmic-blue)]" />
                    </div>
                    <div>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs border ${
                          course.level === 'Beginner' ? 'bg-[var(--sage-green)]/20 text-[var(--sage-green)] border-[var(--sage-green)]/30' :
                          course.level === 'Intermediate' ? 'bg-[var(--soft-lavender)]/20 text-[var(--soft-lavender)] border-[var(--soft-lavender)]/30' :
                          course.level === 'Advanced' ? 'bg-[var(--gold-warm)]/20 text-[var(--gold-warm)] border-[var(--gold-warm)]/30' :
                          'bg-[var(--celestial-gold)]/20 text-[var(--celestial-gold)] border-[var(--celestial-gold)]/30'
                        }`}
                      >
                        {course.level}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl text-[var(--celestial-gold)] group-hover:text-[var(--gold-warm)] transition-colors">
                      {course.price}
                    </div>
                  </div>
                </div>
                
                <CardTitle className="text-2xl text-[var(--celestial-gold)] mb-2 font-playfair">
                  {course.title}
                </CardTitle>
                <p className="text-[var(--gold-warm)] font-medium mb-3">
                  {course.subtitle}
                </p>
              </CardHeader>
              
              <CardContent>
                <p className="text-gray-200 mb-6 leading-relaxed">
                  {course.description}
                </p>
                
                {/* Course Stats */}
                <div className="flex items-center justify-between mb-6 text-sm text-gray-300">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current text-[var(--celestial-gold)]" />
                    <span>{course.rating}</span>
                  </div>
                </div>
                
                {/* Features */}
                <div className="mb-6">
                  <p className="text-sm text-gray-400 mb-3">What you'll learn:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {course.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-[var(--celestial-gold)] rounded-full animate-twinkle"></div>
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button 
                  className="w-full gold-gradient text-[var(--cosmic-blue)] hover:opacity-90 transition-opacity group-hover:shadow-lg aha-moment"
                >
                  Start Learning Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <CosmicDivider />

        {/* Call to Action */}
        <div className="text-center bg-[var(--cosmic-blue)]/30 backdrop-blur-sm border border-[var(--celestial-gold)]/20 rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 astrological-chart opacity-10"></div>
          <div className="absolute inset-0 constellation-pattern opacity-5"></div>
          <div className="relative z-10">
            <h3 className="text-2xl text-[var(--celestial-gold)] mb-4 font-playfair">
              Not sure which course is right for you?
            </h3>
            <p className="text-gray-200 mb-6">
              Take our free cosmic assessment to find your perfect learning path.
            </p>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-[var(--celestial-gold)] text-[var(--celestial-gold)] bg-[var(--celestial-gold)]/10 hover:bg-[var(--celestial-gold)]/20 hover:text-white px-8 cosmic-hover aha-moment"
            >
              Take Free Assessment
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
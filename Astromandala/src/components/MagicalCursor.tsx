import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  opacity: number;
  scale: number;
  life: number;
}

export function MagicalCursor() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let particleId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Create new particle with some randomness
      if (Math.random() < 0.3) {
        const newParticle: Particle = {
          id: particleId++,
          x: e.clientX + (Math.random() - 0.5) * 20,
          y: e.clientY + (Math.random() - 0.5) * 20,
          opacity: 1,
          scale: Math.random() * 0.5 + 0.5,
          life: 100,
        };

        setParticles(prev => [...prev, newParticle].slice(-12)); // Keep only last 12 particles
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animate particles
    const animateParticles = () => {
      setParticles(prev => 
        prev
          .map(particle => ({
            ...particle,
            life: particle.life - 2,
            opacity: particle.life / 100,
            scale: particle.scale * 0.98,
            y: particle.y - 0.5, // Float upward
          }))
          .filter(particle => particle.life > 0)
      );
    };

    const interval = setInterval(animateParticles, 16); // ~60fps

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* Cursor glow */}
      <div
        className="absolute w-8 h-8 rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-all duration-100 ease-out"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          background: 'radial-gradient(circle, rgba(244, 228, 166, 0.4) 0%, rgba(244, 228, 166, 0.2) 40%, transparent 70%)',
          filter: 'blur(8px)',
        }}
      />

      {/* Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: particle.x,
            top: particle.y,
            opacity: particle.opacity,
            transform: `translate(-50%, -50%) scale(${particle.scale})`,
          }}
        >
          {/* Sparkle shapes */}
          <div className="relative">
            {/* Main sparkle */}
            <div 
              className="w-2 h-2 rounded-full animate-twinkle"
              style={{
                background: Math.random() > 0.5 
                  ? 'var(--celestial-gold)' 
                  : 'var(--soft-lavender)',
                boxShadow: '0 0 6px currentColor',
              }}
            />
            
            {/* Cross sparkle effect */}
            <div 
              className="absolute top-1/2 left-1/2 w-1 h-4 transform -translate-x-1/2 -translate-y-1/2 animate-twinkle"
              style={{
                background: 'linear-gradient(to bottom, transparent, currentColor, transparent)',
                color: Math.random() > 0.5 
                  ? 'var(--celestial-gold)' 
                  : 'var(--soft-lavender)',
              }}
            />
            <div 
              className="absolute top-1/2 left-1/2 w-4 h-1 transform -translate-x-1/2 -translate-y-1/2 animate-twinkle"
              style={{
                background: 'linear-gradient(to right, transparent, currentColor, transparent)',
                color: Math.random() > 0.5 
                  ? 'var(--celestial-gold)' 
                  : 'var(--soft-lavender)',
              }}
            />
          </div>
        </div>
      ))}

      {/* Constellation lines connecting recent particles */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {particles.slice(-4).map((particle, index, arr) => {
          if (index === 0) return null;
          
          const prevParticle = arr[index - 1];
          const distance = Math.sqrt(
            Math.pow(particle.x - prevParticle.x, 2) + 
            Math.pow(particle.y - prevParticle.y, 2)
          );
          
          // Only draw line if particles are close enough
          if (distance < 100) {
            return (
              <line
                key={`${particle.id}-${prevParticle.id}`}
                x1={prevParticle.x}
                y1={prevParticle.y}
                x2={particle.x}
                y2={particle.y}
                stroke="rgba(244, 228, 166, 0.3)"
                strokeWidth="1"
                opacity={Math.min(particle.opacity, prevParticle.opacity) * 0.5}
              />
            );
          }
          return null;
        })}
      </svg>
    </div>
  );
}
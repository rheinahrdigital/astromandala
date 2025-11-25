import React from 'react';

// Spinning Mandala Component
export function SpinningMandala({ size = 200, className = "" }) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="animate-spin-slow"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Ring */}
        <circle
          cx="100"
          cy="100"
          r="90"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.3"
          className="text-[var(--celestial-gold)]"
        />
        
        {/* Middle Ring with Sacred Geometry */}
        <circle
          cx="100"
          cy="100"
          r="70"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.4"
          className="text-[var(--celestial-gold)]"
        />
        
        {/* Inner Sacred Pattern */}
        <g className="text-[var(--celestial-gold)]" opacity="0.6">
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30} 100 100)`}>
              <line x1="100" y1="30" x2="100" y2="50" stroke="currentColor" strokeWidth="1" />
              <circle cx="100" cy="40" r="2" fill="currentColor" />
            </g>
          ))}
        </g>
        
        {/* Central Star */}
        <g className="text-[var(--celestial-gold)]" opacity="0.8">
          {Array.from({ length: 8 }, (_, i) => (
            <line
              key={i}
              x1="100"
              y1="80"
              x2="100"
              y2="120"
              stroke="currentColor"
              strokeWidth="1.5"
              transform={`rotate(${i * 45} 100 100)`}
            />
          ))}
          <circle cx="100" cy="100" r="8" fill="currentColor" opacity="0.7" />
        </g>
        
        {/* Planetary Orbits */}
        <g className="text-[var(--soft-lavender)]" opacity="0.3">
          <circle cx="100" cy="100" r="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2" />
          <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,1" />
        </g>
      </svg>
    </div>
  );
}

// Constellation Pattern
export function ConstellationPattern({ className = "" }) {
  const stars = [
    { x: 20, y: 30, size: 2, delay: 0 },
    { x: 60, y: 20, size: 1.5, delay: 1 },
    { x: 80, y: 60, size: 2.5, delay: 2 },
    { x: 40, y: 80, size: 1, delay: 0.5 },
    { x: 90, y: 40, size: 1.8, delay: 1.5 },
    { x: 10, y: 70, size: 1.2, delay: 2.5 },
  ];

  const connections = [
    { x1: 20, y1: 30, x2: 60, y2: 20 },
    { x1: 60, y1: 20, x2: 80, y2: 60 },
    { x1: 80, y1: 60, x2: 40, y2: 80 },
    { x1: 40, y1: 80, x2: 10, y2: 70 },
    { x1: 90, y1: 40, x2: 80, y2: 60 },
  ];

  return (
    <div className={`relative ${className}`}>
      <svg
        width="100"
        height="100"
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Constellation Lines */}
        {connections.map((line, i) => (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="var(--celestial-gold)"
            strokeWidth="0.5"
            opacity="0.4"
          />
        ))}
        
        {/* Twinkling Stars */}
        {stars.map((star, i) => (
          <circle
            key={i}
            cx={star.x}
            cy={star.y}
            r={star.size}
            fill="var(--celestial-gold)"
            className="animate-constellation-twinkle"
            style={{ animationDelay: `${star.delay}s` }}
          />
        ))}
      </svg>
    </div>
  );
}

// Astrological Chart Decoration
export function AstrologicalChart({ className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        className="animate-spin-slow opacity-20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Zodiac Wheel */}
        <circle
          cx="60"
          cy="60"
          r="55"
          stroke="var(--celestial-gold)"
          strokeWidth="1"
          fill="none"
        />
        
        {/* Zodiac Divisions */}
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30} 60 60)`}>
            <line
              x1="60"
              y1="5"
              x2="60"
              y2="15"
              stroke="var(--celestial-gold)"
              strokeWidth="1"
            />
            <text
              x="60"
              y="25"
              textAnchor="middle"
              fontSize="8"
              fill="var(--celestial-gold)"
              transform={`rotate(${-i * 30} 60 25)`}
            >
              {['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'][i]}
            </text>
          </g>
        ))}
        
        {/* Inner Aspects */}
        <circle
          cx="60"
          cy="60"
          r="35"
          stroke="var(--soft-lavender)"
          strokeWidth="0.5"
          fill="none"
          strokeDasharray="2,2"
        />
        
        {/* Central Sun */}
        <circle
          cx="60"
          cy="60"
          r="8"
          fill="var(--celestial-gold)"
          opacity="0.6"
        />
        <text
          x="60"
          y="65"
          textAnchor="middle"
          fontSize="10"
          fill="var(--cosmic-blue)"
        >
          ☉
        </text>
      </svg>
    </div>
  );
}

// Section Divider with Cosmic Elements
export function CosmicDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center py-8 ${className}`}>
      <div className="flex items-center space-x-4">
        <div className="w-24 h-px bg-gradient-to-r from-transparent to-[var(--celestial-gold)]"></div>
        <div className="relative">
          <div className="w-8 h-8 bg-[var(--celestial-gold)] rounded-full flex items-center justify-center animate-float">
            <span className="text-[var(--cosmic-blue)] text-sm">✨</span>
          </div>
          <div className="absolute -inset-2 border border-[var(--celestial-gold)]/30 rounded-full animate-spin-slow"></div>
        </div>
        <div className="w-24 h-px bg-gradient-to-l from-transparent to-[var(--celestial-gold)]"></div>
      </div>
    </div>
  );
}

// Floating Aha Moment Flash
export function AhaFlash({ className = "" }) {
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 bg-[var(--celestial-gold)] rounded-full opacity-20 animate-aha-flash"></div>
        <div className="absolute inset-2 bg-[var(--celestial-gold)] rounded-full opacity-40 animate-aha-flash" style={{ animationDelay: '0.2s' }}></div>
        <div className="absolute inset-4 bg-[var(--celestial-gold)] rounded-full opacity-60 animate-aha-flash" style={{ animationDelay: '0.4s' }}></div>
        <div className="absolute inset-6 flex items-center justify-center text-[var(--cosmic-blue)] text-xl animate-aha-flash" style={{ animationDelay: '0.6s' }}>
          💫
        </div>
      </div>
    </div>
  );
}

// Sacred Geometry Background
export function SacredGeometry({ className = "" }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 800 600"
        className="absolute inset-0 opacity-5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Flower of Life Pattern */}
        <g className="text-[var(--celestial-gold)]">
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i} transform={`translate(${100 + i * 100}, 300)`}>
              {Array.from({ length: 6 }, (_, j) => (
                <circle
                  key={j}
                  cx={Math.cos(j * Math.PI / 3) * 30}
                  cy={Math.sin(j * Math.PI / 3) * 30}
                  r="30"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="none"
                />
              ))}
              <circle cx="0" cy="0" r="30" stroke="currentColor" strokeWidth="1" fill="none" />
            </g>
          ))}
        </g>
        
        {/* Golden Ratio Spiral */}
        <path
          d="M400,300 A50,50 0 0,1 450,250 A100,100 0 0,1 550,350 A150,150 0 0,1 400,500 A200,200 0 0,1 200,300"
          stroke="var(--soft-lavender)"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

// Orbiting Planets
export function OrbitingPlanets({ className = "" }) {
  const planets = [
    { size: 4, orbit: 40, speed: 10, color: 'var(--celestial-gold)', symbol: '☿' },
    { size: 6, orbit: 60, speed: 15, color: 'var(--soft-lavender)', symbol: '♀' },
    { size: 5, orbit: 80, speed: 20, color: 'var(--sage-green)', symbol: '♂' },
    { size: 8, orbit: 100, speed: 25, color: 'var(--gold-warm)', symbol: '♃' },
  ];

  return (
    <div className={`relative ${className}`}>
      <div className="w-48 h-48 relative">
        {/* Central Sun */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[var(--celestial-gold)] rounded-full flex items-center justify-center animate-float">
          <span className="text-[var(--cosmic-blue)] text-lg">☉</span>
        </div>
        
        {/* Orbiting Planets */}
        {planets.map((planet, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              width: planet.orbit * 2,
              height: planet.orbit * 2,
              animation: `orbit ${planet.speed}s linear infinite`,
            }}
          >
            <div
              className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center text-xs"
              style={{
                width: planet.size * 2,
                height: planet.size * 2,
                backgroundColor: planet.color,
                color: 'var(--cosmic-blue)',
              }}
            >
              {planet.symbol}
            </div>
          </div>
        ))}
        
        {/* Orbit Paths */}
        {planets.map((planet, i) => (
          <div
            key={`orbit-${i}`}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-[var(--celestial-gold)]/20 rounded-full"
            style={{
              width: planet.orbit * 2,
              height: planet.orbit * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
}
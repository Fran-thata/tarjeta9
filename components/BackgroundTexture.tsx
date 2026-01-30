import React from 'react';

const BackgroundTexture: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 bg-[#080c15] overflow-hidden pointer-events-none select-none">
      
      {/* Base Gradient - Dark Navy/Black background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#080c15] via-[#0f1623] to-[#151e32]"></div>

      {/* --- Ambient Glows (Blobs) Positioned exactly as in reference --- */}
      
      {/* Top Right Orange Glow - Intense, fading downwards */}
      <div className="absolute -top-[5%] -right-[15%] w-[400px] h-[400px] bg-[#FF6B50] rounded-full blur-[90px] opacity-25 mix-blend-screen"></div>
      
      {/* Bottom Left Red/Orange Glow - Sweeping up */}
      <div className="absolute top-[50%] -left-[20%] w-[500px] h-[600px] bg-[#E84A36] rounded-full blur-[110px] opacity-30 mix-blend-screen"></div>

      {/* --- Fiber/Wave Textures --- */}
      {/* Using a fixed viewBox to maintain the curve shapes regardless of screen size */}
      <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 400 800" preserveAspectRatio="none">
        <defs>
          <linearGradient id="fiberGradLeft" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E84A36" stopOpacity="0" />
            <stop offset="40%" stopColor="#E84A36" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF6B50" stopOpacity="0" />
          </linearGradient>
          
          <linearGradient id="fiberGradRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF6B50" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#FF6B50" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#E84A36" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 
           GROUP 1: Bottom-Left sweeping UP towards Center-Right.
           This creates the main organic flow behind the buttons.
        */}
        <g>
           {Array.from({ length: 18 }).map((_, i) => {
              // Creating a natural spread
              const yOffset = i * 15; 
              return (
                <path
                  key={`fiber-left-${i}`}
                  d={`M-20,${450 + yOffset} C100,${450 + yOffset - 50} 250,${400 + yOffset - 150} 450,${350 + yOffset - 200}`}
                  fill="none"
                  stroke="url(#fiberGradLeft)"
                  strokeWidth={1.5}
                  opacity={0.3 + (i % 3) * 0.1} // Varied opacity for depth
                />
              );
           })}
        </g>

        {/* 
           GROUP 2: Top-Right sweeping DOWN.
           This creates the texture in the top right corner.
        */}
        <g>
           {Array.from({ length: 15 }).map((_, i) => {
              const xOffset = i * 12;
              return (
                <path
                  key={`fiber-right-${i}`}
                  d={`M${250 + xOffset}, -50 Q${250 + xOffset - 30}, 150 ${450}, 300`}
                  fill="none"
                  stroke="url(#fiberGradRight)"
                  strokeWidth={1.2}
                  opacity={0.25}
                />
              );
           })}
        </g>

        {/* Extra faint lines for detail */}
        <path d="M0,600 Q200,500 400,550" fill="none" stroke="#E84A36" strokeWidth="0.5" opacity="0.1" />
        <path d="M0,620 Q210,520 400,570" fill="none" stroke="#E84A36" strokeWidth="0.5" opacity="0.1" />
      </svg>
      
      {/* Noise Overlay for realism/texture */}
       <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
    </div>
  );
};

export default BackgroundTexture;
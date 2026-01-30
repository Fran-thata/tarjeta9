import React from 'react';

interface GlassButtonProps {
  children: React.ReactNode;
  text?: string;
  onClick?: () => void;
}

const GlassButton: React.FC<GlassButtonProps> = ({ children, text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        group relative w-full h-16 rounded-full 
        bg-white/5 backdrop-blur-xl 
        border border-white/10 
        shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]
        flex items-center justify-center 
        hover:bg-white/10
        overflow-hidden
      `}
    >
      {/* Top highlight for extra glass feel */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent opacity-50 pointer-events-none"></div>
      
      <div className="flex items-center gap-4 relative z-10">
        {children}
        {text && (
          <span className="text-white text-lg font-medium tracking-wide drop-shadow-sm">
            {text}
          </span>
        )}
      </div>
    </button>
  );
};

export default GlassButton;
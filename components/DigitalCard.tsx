import React from 'react';
import { Phone, Calendar, Star, Linkedin, Instagram } from 'lucide-react';
import BackgroundTexture from './BackgroundTexture';
import GlassButton from './GlassButton';

const DigitalCard: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden text-white font-sans">
      
      {/* Abstract Background Layer */}
      <BackgroundTexture />

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center h-full w-full pt-16 pb-12 px-6">
        
        {/* Header Branding */}
        <div className="mb-12 text-center opacity-90">
          <h1 className="text-sm uppercase tracking-[0.2em] font-light text-white/90 drop-shadow-md">
            Kinetic Motion
          </h1>
        </div>

        {/* Profile Section */}
        <div className="flex flex-col items-center mb-10">
          <div className="relative mb-6">
            {/* The orange ring effect/glow behind */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#FF6B50] to-[#E84A36] blur-[8px] opacity-60"></div>
            
            {/* Image Container with specific border style */}
            <div className="w-36 h-36 rounded-full overflow-hidden border-[2px] border-[#ff9f8a] relative z-10 shadow-[0_0_25px_rgba(232,74,54,0.4)]">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1000&auto=format&fit=crop" 
                alt="Carla Sánchez" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold tracking-tight mb-1 drop-shadow-lg">
            Carla Sánchez
          </h2>
          <p className="font-serif text-lg text-gray-200 tracking-wide font-light italic opacity-90 drop-shadow-md">
            Fisioterapeuta
          </p>
        </div>

        {/* Action Buttons Section */}
        <div className="w-full max-w-[280px] flex flex-col gap-5 flex-grow justify-center">
          
          <GlassButton>
            <div className="text-accent-orange drop-shadow-[0_2px_4px_rgba(234,88,12,0.4)]">
                {/* Whatsapp Icon */}
                <svg 
                    width="28" 
                    height="28" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.05 12.05 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.03 12.03 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
            </div>
          </GlassButton>

          <GlassButton text="Reservar cita">
            <div className="text-accent-orange drop-shadow-[0_2px_4px_rgba(234,88,12,0.4)]">
                <Calendar size={24} />
            </div>
          </GlassButton>

          <GlassButton text="Reseñas">
            <div className="text-accent-orange drop-shadow-[0_2px_4px_rgba(234,88,12,0.4)]">
                <Star size={24} fill="#FF6B50" />
            </div>
          </GlassButton>

        </div>

        {/* Footer Socials */}
        <div className="mt-auto pt-8 flex gap-6 items-center justify-center text-white/90">
          <a href="#" className="hover:text-white transition-opacity">
            <Linkedin size={28} strokeWidth={1.5} />
          </a>
          <a href="#" className="hover:text-white transition-opacity">
            <Instagram size={28} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default DigitalCard;
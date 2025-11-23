import React from 'react';
import { Button } from './Button';
import { COVER_IMAGE_URL } from '../constants';
import { Check } from 'lucide-react';

interface HeroProps {
  onBuy: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBuy }) => {
  return (
    <header className="relative pt-24 pb-20 px-6 border-b border-brand-border bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-brand-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
        
        {/* Left: Copy */}
        <div className="flex-1 text-center md:text-left z-10">
          <div className="inline-block bg-brand-orange text-black font-black text-xs md:text-sm px-3 py-1 mb-6 uppercase tracking-[0.2em]">
            Nouveau — Édition Spéciale Maroc
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-8 text-white">
            LANCE TON <br/>
            <span className="text-brand-orange">BUSINESS IA</span> <br/>
            EN 7 JOURS.
          </h1>
          
          <p className="text-xl md:text-3xl text-zinc-400 font-bold mb-10 max-w-2xl leading-tight">
            Même si tu n'as rien. 30 min/jour. <br/>
            <span className="text-white">20 business prêts à copier.</span> <br/>
            Plan exact. 100% Maroc.
          </p>

          <Button fullWidth className="md:w-auto" onClick={onBuy}>
            TÉLÉCHARGER MAINTENANT
          </Button>
          
          <p className="mt-4 text-zinc-500 text-sm font-bold uppercase tracking-wider">
            Accès immédiat • PDF Actionnable • Résultats Rapides
          </p>
        </div>

        {/* Right: Visual */}
        <div className="flex-1 w-full max-w-md md:max-w-xl relative group">
          <div className="absolute -inset-1 bg-brand-orange rounded-sm blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative border-2 border-zinc-800 bg-brand-gray p-4 rotate-1 hover:rotate-0 transition-transform duration-300">
             <img 
              src={COVER_IMAGE_URL} 
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/600x800/121212/FF6A00/png?text=GUIDE+BUSINESS+IA\nMAROC\nEDITION+2025&font=roboto";
                e.currentTarget.onerror = null;
              }}
              alt="Cover Guide IA Maroc" 
              className="w-full h-auto shadow-2xl grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
            />
             <div className="absolute top-0 right-0 bg-white text-black font-black px-4 py-2 text-xl shadow-lg border-2 border-black transform translate-x-4 -translate-y-4">
              NO BRAINER
             </div>
          </div>
        </div>

      </div>
    </header>
  );
};
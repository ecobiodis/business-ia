import React from 'react';
import { Section } from './Section';

export const Author: React.FC = () => {
  return (
    <Section contrast>
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1">
            {/* Placeholder for Author Image - Brutal grayscale style */}
            <div className="w-full aspect-square bg-zinc-800 border-2 border-white flex items-center justify-center relative overflow-hidden">
                <img 
                    src="https://picsum.photos/seed/karim/600/600?grayscale" 
                    alt="Karim Belghazi" 
                    className="object-cover w-full h-full filter grayscale contrast-125"
                />
                <div className="absolute bottom-0 left-0 bg-brand-orange text-black font-black px-4 py-2 uppercase tracking-widest text-lg">
                    L'Expert
                </div>
            </div>
        </div>
        
        <div className="flex-1 text-left">
            <h2 className="text-brand-orange font-black tracking-widest uppercase mb-4 text-xl">
                QUI EST KARIM BELGHAZI ?
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-white uppercase leading-none mb-8">
                JE CRÉE DES SYSTÈMES. <br/>
                JE DÉTESTE LE COMPLEXE.
            </h3>
            
            <ul className="space-y-6 text-xl text-zinc-300 font-bold">
                <li className="flex items-start gap-3">
                    <span className="text-brand-orange text-2xl">►</span>
                    10 ans dans la transformation digitale.
                </li>
                <li className="flex items-start gap-3">
                    <span className="text-brand-orange text-2xl">►</span>
                    Expert en simplification de business models.
                </li>
                <li className="flex items-start gap-3">
                    <span className="text-brand-orange text-2xl">►</span>
                    Ma mission : Aider les Marocains à utiliser l'IA pour doubler leurs revenus.
                </li>
                <li className="flex items-start gap-3">
                    <span className="text-brand-orange text-2xl">►</span>
                    Pas de costume. Pas de jargon. Juste des résultats.
                </li>
            </ul>
        </div>
      </div>
    </Section>
  );
};
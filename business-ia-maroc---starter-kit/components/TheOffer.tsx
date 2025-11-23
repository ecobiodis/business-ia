import React from 'react';
import { Section } from './Section';
import { Button } from './Button';
import { Check } from 'lucide-react';

interface TheOfferProps {
  onBuy: () => void;
}

export const TheOffer: React.FC<TheOfferProps> = ({ onBuy }) => {
  return (
    <Section className="border-y-8 border-brand-orange bg-zinc-950">
      <div className="max-w-4xl mx-auto border-2 border-zinc-800 p-8 md:p-16 bg-black relative overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange blur-[150px] opacity-20 pointer-events-none"></div>

        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
            L'OFFRE TOTALE
          </h2>
          <p className="text-zinc-400 font-bold uppercase tracking-widest">
            Tout ce dont tu as besoin. Rien de plus.
          </p>
        </div>

        <div className="space-y-4 mb-12">
            {[
                { label: "20 Business IA Prêts", price: "500 MAD" },
                { label: "Plan d'Action 7 Jours", price: "250 MAD" },
                { label: "Plan Croissance 30 Jours", price: "500 MAD" },
                { label: "Starter Kit & Outils", price: "300 MAD" },
                { label: "50,000 Prompts Premium", price: "1000 MAD" },
                { label: "Scripts WhatsApp Vente", price: "300 MAD" },
            ].map((item, i) => (
                <div key={i} className="flex justify-between items-center text-lg md:text-xl border-b border-zinc-900 pb-2">
                    <span className="font-bold text-zinc-300 flex items-center gap-2">
                        <Check className="w-5 h-5 text-brand-orange" /> {item.label}
                    </span>
                    <span className="font-black text-zinc-500">{item.price}</span>
                </div>
            ))}
            <div className="flex justify-between items-center text-2xl md:text-3xl pt-4 border-t-2 border-zinc-800 text-zinc-400">
                <span className="font-black uppercase">Valeur Totale</span>
                <span className="font-black line-through decoration-brand-orange decoration-4">2850 MAD</span>
            </div>
        </div>

        <div className="text-center bg-zinc-900/50 p-8 border border-zinc-800 mb-8">
            <p className="text-zinc-500 font-bold uppercase text-sm mb-2">Prix de lancement spécial</p>
            <div className="flex items-center justify-center gap-6 mb-2">
                <span className="text-4xl font-bold text-zinc-600 line-through">300 MAD</span>
                <span className="text-7xl md:text-8xl font-black text-brand-orange">149 MAD</span>
            </div>
            <p className="text-white font-bold uppercase tracking-widest text-sm">Paiement unique • Accès à vie</p>
        </div>

        <Button fullWidth className="text-2xl py-8 animate-pulse hover:animate-none" onClick={onBuy}>
            JE PROFITE DE L'OFFRE
        </Button>

      </div>
    </Section>
  );
};
import React from 'react';
import { Button } from './Button';

interface FinalCTAProps {
  onBuy: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onBuy }) => {
  return (
    <section className="py-32 px-6 bg-brand-orange text-black text-center">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
          ARRÊTE DE RÊVER. <br/>
          COMMENCE À ENCAISSER.
        </h2>
        <p className="text-xl md:text-2xl font-black mb-12 uppercase tracking-wide">
          Le prix augmente bientôt. Ne sois pas celui qui a raté le train.
        </p>
        <Button 
          className="bg-black text-white border-black hover:bg-white hover:text-black hover:border-white w-full md:w-auto text-2xl py-8 px-16 shadow-2xl"
          onClick={onBuy}
        >
          TÉLÉCHARGER LE GUIDE (149 MAD)
        </Button>
      </div>
    </section>
  );
};
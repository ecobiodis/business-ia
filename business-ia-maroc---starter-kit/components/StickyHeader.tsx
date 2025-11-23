import React, { useState, useEffect } from 'react';
import { Button } from './Button';

interface StickyHeaderProps {
  onBuy: () => void;
}

export const StickyHeader: React.FC<StickyHeaderProps> = ({ onBuy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-brand-black/90 backdrop-blur-md border-b border-zinc-800 py-3 px-4 animate-in slide-in-from-top duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <span className="font-black text-white uppercase hidden md:block">Business IA Maroc</span>
        <div className="flex items-center gap-4 ml-auto">
             <span className="font-bold text-brand-orange hidden sm:block">149 MAD</span>
             <Button onClick={onBuy} className="py-2 px-4 text-sm md:text-base bg-brand-orange text-black border-none hover:bg-white">
                OBTENIR MAINTENANT
             </Button>
        </div>
      </div>
    </div>
  );
};
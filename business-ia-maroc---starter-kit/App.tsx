import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { PainPromise } from './components/PainPromise';
import { ValueStack } from './components/ValueStack';
import { WhyThisWorks } from './components/WhyThisWorks';
import { Author } from './components/Author';
import { TheOffer } from './components/TheOffer';
import { ObjectionKiller } from './components/ObjectionKiller';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { StickyHeader } from './components/StickyHeader';
import { PaymentPage } from './components/PaymentPage';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'payment'>('landing');

  const handleBuy = () => {
    setView('payment');
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setView('landing');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-brand-black text-white font-sans selection:bg-brand-orange selection:text-black">
      {view === 'landing' ? (
        <>
          <StickyHeader onBuy={handleBuy} />
          
          <main className="flex flex-col gap-0">
            <Hero onBuy={handleBuy} />
            <PainPromise />
            <ValueStack />
            <WhyThisWorks />
            <Author />
            <TheOffer onBuy={handleBuy} />
            <ObjectionKiller />
            <FAQ />
            <FinalCTA onBuy={handleBuy} />
          </main>

          <footer className="py-12 border-t border-brand-border text-center text-zinc-600 text-sm uppercase tracking-widest font-bold">
            <p className="mt-2">© 2025 KARIM BELGHAZI — BUSINESS IA MAROC</p>
          </footer>
        </>
      ) : (
        <PaymentPage onBack={handleBack} />
      )}
    </div>
  );
};

export default App;
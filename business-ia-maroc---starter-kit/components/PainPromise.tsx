import React from 'react';
import { Section } from './Section';
import { X, Check } from 'lucide-react';

export const PainPromise: React.FC = () => {
  return (
    <Section className="text-center">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="p-8 border-l-4 border-zinc-800 bg-zinc-900/50 hover:border-brand-orange transition-colors">
          <X className="w-12 h-12 text-zinc-600 mb-4 mx-auto" />
          <h3 className="text-2xl font-black mb-2 uppercase">TU STAGNES ?</h3>
          <p className="text-zinc-400 font-bold leading-tight">
            Ton salaire suffit à peine. Tu veux plus, mais tu manques de temps et d'idées concrètes.
          </p>
        </div>

        <div className="p-8 border-l-4 border-zinc-800 bg-zinc-900/50 hover:border-brand-orange transition-colors">
          <X className="w-12 h-12 text-zinc-600 mb-4 mx-auto" />
          <h3 className="text-2xl font-black mb-2 uppercase">MARCHÉ COMPLIQUÉ ?</h3>
          <p className="text-zinc-400 font-bold leading-tight">
            Les "gurus" te vendent du dropshipping saturé. Tu veux un truc qui marche <span className="text-white underline decoration-brand-orange">ICI</span> au Maroc.
          </p>
        </div>

        <div className="p-8 border-l-4 border-brand-orange bg-zinc-900">
          <Check className="w-12 h-12 text-brand-orange mb-4 mx-auto" />
          <h3 className="text-2xl font-black mb-2 uppercase text-white">LA SOLUTION</h3>
          <p className="text-zinc-300 font-bold leading-tight">
            L'IA est le levier x100. Pas besoin de coder. Pas besoin d'employés. Juste ce plan.
          </p>
        </div>

      </div>
    </Section>
  );
};
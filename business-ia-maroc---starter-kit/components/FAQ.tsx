import React from 'react';
import { Section } from './Section';
import { Plus } from 'lucide-react';

export const FAQ: React.FC = () => {
  const faqs = [
    "C'est un abonnement ? NON. Paiement unique.",
    "Format du produit ? PDF haute qualité + Ressources numériques.",
    "J'ai besoin d'ordinateur ? Un téléphone suffit pour démarrer 80% des business.",
    "Je reçois ça quand ? Immédiatement après avoir reçu le reçu de virement par WhatsApp au +212662825890."
  ];

  return (
    <Section>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-black text-center uppercase mb-12 text-white">
          QUESTIONS RAPIDES
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="flex items-start gap-4 p-4 border-b border-zinc-800 hover:bg-zinc-900 transition-colors">
              <Plus className="w-6 h-6 text-brand-orange shrink-0 mt-1" />
              <p className="text-lg md:text-xl font-bold text-zinc-300">
                {faq}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
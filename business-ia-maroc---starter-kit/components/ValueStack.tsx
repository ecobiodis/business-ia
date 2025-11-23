import React from 'react';
import { Section } from './Section';
import { CheckSquare } from 'lucide-react';

const stackItems = [
  {
    title: "20 BUSINESS MODELS IA",
    desc: "Testés et approuvés. Choisis, copie, encaisse. Valeur massive.",
    value: "VALEUR: 500 MAD"
  },
  {
    title: "PLAN D'ACTION 7 JOURS",
    desc: "Jour 1 à Jour 7. Zéro devinette. Tu suis les étapes, tu lances.",
    value: "VALEUR: 250 MAD"
  },
  {
    title: "PLAN DE CROISSANCE 30 JOURS",
    desc: "Comment scaler une fois que tu as ta première vente.",
    value: "VALEUR: 500 MAD"
  },
  {
    title: "STARTER KIT 24H",
    desc: "Outils, Logiciels Gratuits, Setup immédiat.",
    value: "VALEUR: 300 MAD"
  },
  {
    title: "CADEAU : 50,000 PROMPTS PREMIUM",
    desc: "Pack ultime ChatGPT. Tous secteurs (Ecom, Immo, Services...). Copie, colle, vends.",
    value: "VALEUR: 1000 MAD"
  },
  {
    title: "SCRIPTS WHATSAPP DE VENTE",
    desc: "Adaptés au marché marocain. Ferme tes prospects sans bégayer.",
    value: "VALEUR: 300 MAD"
  }
];

export const ValueStack: React.FC = () => {
  return (
    <Section contrast id="stack">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
          VOICI CE QUE TU REÇOIS <br/>
          <span className="text-brand-orange decoration-4 underline decoration-white underline-offset-8">IMMÉDIATEMENT</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stackItems.map((item, idx) => (
          <div key={idx} className="border-2 border-zinc-800 bg-black p-8 flex flex-col justify-between hover:border-brand-orange transition-all group">
            <div>
              <div className="flex items-start gap-4 mb-4">
                <CheckSquare className="w-8 h-8 text-brand-orange shrink-0" />
                <h3 className="text-2xl font-black uppercase leading-none">{item.title}</h3>
              </div>
              <p className="text-zinc-400 font-bold text-lg leading-tight pl-12">
                {item.desc}
              </p>
            </div>
            <div className="mt-6 pl-12">
              <span className="bg-zinc-900 text-zinc-500 font-black text-xs px-2 py-1 uppercase tracking-widest border border-zinc-800 group-hover:text-brand-orange group-hover:border-brand-orange">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
import React from 'react';
import { Section } from './Section';

export const WhyThisWorks: React.FC = () => {
  return (
    <Section className="text-center">
      <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16">
        POURQUOI C'EST <span className="text-brand-orange">STUPIDE</span> <br/>
        D'IGNORER ÇA
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { title: "100% MAROC", desc: "Pas de Stripe compliqué. Pas de marché US. Des méthodes qui marchent avec CIH et Cash." },
          { title: "DÉBUTANT OK", desc: "Zéro code. Zéro compétence technique requise. Si tu sais lire, tu peux le faire." },
          { title: "30 MIN / JOUR", desc: "Garde ton job. Construis ta liberté à la pause déj ou le soir. Pas d'excuses." },
          { title: "PRATIQUE PUR", desc: "Pas de blabla théorique de prof de fac. Juste 'Fais ci, clique là, gagne ça'." }
        ].map((item, idx) => (
          <div key={idx} className="bg-zinc-900 p-8 border-t-4 border-brand-orange">
            <h3 className="text-3xl font-black mb-4 uppercase italic">{item.title}</h3>
            <p className="text-zinc-400 font-bold leading-snug">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};
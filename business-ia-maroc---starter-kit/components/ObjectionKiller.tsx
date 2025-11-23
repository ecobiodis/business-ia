import React from 'react';
import { Section } from './Section';

export const ObjectionKiller: React.FC = () => {
  const objections = [
    {
      q: "J'AI PAS LE TEMPS.",
      a: "C'est pour ça que j'ai créé ce guide. Le plan te demande 30 minutes. Moins de temps qu'un épisode Netflix. Tu as le temps, c'est une question de priorité."
    },
    {
      q: "J'Y CONNAIS RIEN EN IA.",
      a: "Parfait. C'est fait pour les débutants. Je te donne les prompts (les textes) à copier-coller. Tu n'as pas besoin de comprendre comment marche le moteur pour conduire la voiture."
    },
    {
      q: "ÇA MARCHE VRAIMENT AU MAROC ?",
      a: "Oui. J'ai adapté les méthodes pour le marché local. Paiement, communication, mentalité client. Tout est calibré pour ici."
    }
  ];

  return (
    <Section contrast>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-black text-center uppercase mb-12">
          TU HÉSITES ENCORE ? <br/>
          <span className="text-zinc-500">VOILÀ POURQUOI TU TE TROMPES.</span>
        </h2>
        
        <div className="space-y-8">
          {objections.map((obj, i) => (
            <div key={i} className="bg-black border border-zinc-800 p-8 relative pl-12">
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-zinc-800"></div>
              <h3 className="text-xl md:text-2xl font-black text-white uppercase mb-3">
                "{obj.q}"
              </h3>
              <p className="text-lg text-zinc-400 font-bold">
                <span className="text-brand-orange font-black mr-2">RÉPONSE:</span>
                {obj.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
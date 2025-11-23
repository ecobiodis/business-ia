import React from 'react';
import { Copy, Smartphone, Building2, Wallet, ArrowLeft } from 'lucide-react';

interface PaymentPageProps {
  onBack: () => void;
}

export const PaymentPage: React.FC<PaymentPageProps> = ({ onBack }) => {
  const accounts = [
    {
      type: "BANQUE",
      name: "CIH BANK",
      icon: <Building2 className="w-8 h-8 text-brand-orange" />,
      holder: "KARIM BELGHAZI",
      rib: "230780494346821101260056"
    },
    {
      type: "BANQUE",
      name: "ATTIJARI WAFABANK",
      icon: <Building2 className="w-8 h-8 text-brand-orange" />,
      holder: "KARIM BELGHAZI",
      rib: "007780000403200030129831"
    },
    {
      type: "CASH",
      name: "CASHPLUS",
      icon: <Wallet className="w-8 h-8 text-brand-orange" />,
      holder: "KARIM BELGHAZI",
      rib: "Transfert Cash (CIN + 0662825890)"
    },
    {
      type: "CASH",
      name: "WAFACASH",
      icon: <Wallet className="w-8 h-8 text-brand-orange" />,
      holder: "KARIM BELGHAZI",
      rib: "Transfert Cash (CIN + 0662825890)"
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copié !");
  };

  return (
    <div className="min-h-screen bg-brand-black text-white pt-24 pb-12 px-6 animate-in slide-in-from-right duration-500">
      <div className="max-w-3xl mx-auto">
        <button onClick={onBack} className="text-zinc-500 font-bold uppercase hover:text-white mb-8 flex items-center gap-2 group transition-colors">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Retour à l'offre
        </button>

        <h1 className="text-4xl md:text-6xl font-black uppercase mb-4 text-center leading-none">
          FINALISER <span className="text-brand-orange">L'ACCÈS</span>
        </h1>
        <p className="text-zinc-400 text-center font-bold text-xl mb-12">
          Sélectionnez votre méthode de paiement préférée.
        </p>

        <div className="space-y-6 mb-12">
          {accounts.map((acc, i) => (
            <div key={i} className="bg-zinc-900 border-2 border-zinc-800 p-6 flex flex-col md:flex-row justify-between items-center gap-4 hover:border-brand-orange transition-all duration-300 group shadow-lg">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="p-3 bg-black border border-zinc-800 group-hover:border-brand-orange transition-colors">
                    {acc.icon}
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-black uppercase">{acc.name}</h3>
                  <p className="text-zinc-500 font-bold text-sm uppercase tracking-wide">{acc.holder}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 w-full md:w-auto bg-black p-4 border border-zinc-800 relative overflow-hidden">
                <span className="font-mono text-lg md:text-xl font-bold tracking-wider truncate select-all text-white relative z-10">
                  {acc.rib}
                </span>
                <button 
                    onClick={() => copyToClipboard(acc.rib)} 
                    className="p-2 text-zinc-400 hover:text-brand-orange relative z-10"
                    title="Copier"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-brand-orange text-black p-8 text-center border-4 border-white/20 shadow-[0_0_40px_rgba(255,106,0,0.3)]">
            <h2 className="text-3xl font-black uppercase mb-4">DERNIÈRE ÉTAPE</h2>
            <p className="text-xl font-bold mb-8 max-w-xl mx-auto leading-tight">
                Une fois le virement effectué, envoyez la photo du reçu sur WhatsApp pour activer votre accès instantanément.
            </p>
            <a 
                href="https://wa.me/212662825890?text=Bonjour%20Karim,%20voici%20mon%20re%C3%A7u%20de%20paiement%20pour%20le%20Guide%20IA." 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-black text-white font-black uppercase py-5 px-8 text-xl hover:scale-105 transition-transform border-2 border-black w-full md:w-auto shadow-2xl"
            >
                <Smartphone className="w-6 h-6" />
                ENVOYER LA PREUVE (+212 662 825 890)
            </a>
        </div>

      </div>
    </div>
  );
};
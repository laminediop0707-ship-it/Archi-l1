
import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Plus, Minus, X, Divide, Info, ArrowRight, HelpCircle } from 'lucide-react';

type Operation = 'ADD' | 'SUB' | 'MUL' | 'DIV';

export const BinaryArithmetic: React.FC = () => {
  const [activeOp, setActiveOp] = useState<Operation>('ADD');
  const [bin1, setBin1] = useState("1011"); // 11
  const [bin2, setBin2] = useState("101");  // 5

  const val1 = parseInt(bin1, 2) || 0;
  const val2 = parseInt(bin2, 2) || 0;

  // Helpers pour la multiplication (génère les lignes de produits partiels)
  const getMultiplicationSteps = () => {
    const steps = [];
    const b2Rev = bin2.split('').reverse();
    for (let i = 0; i < b2Rev.length; i++) {
      if (b2Rev[i] === '1') {
        steps.push(bin1.padEnd(bin1.length + i, '0').padStart(bin1.length + bin2.length, ' '));
      } else {
        steps.push("0".repeat(bin1.length + i).padStart(bin1.length + bin2.length, ' '));
      }
    }
    return steps;
  };

  const renderAddition = () => {
    const maxLength = Math.max(bin1.length, bin2.length);
    const p1 = bin1.padStart(maxLength, '0');
    const p2 = bin2.padStart(maxLength, '0');
    let carry = 0;
    const carryRow = [];
    let sum = "";
    
    for (let i = maxLength - 1; i >= 0; i--) {
      const b1 = parseInt(p1[i]);
      const b2 = parseInt(p2[i]);
      const cur = b1 + b2 + carry;
      carryRow.unshift(carry);
      sum = (cur % 2) + sum;
      carry = cur >= 2 ? 1 : 0;
    }
    const finalSum = carry > 0 ? "1" + sum : sum;

    return (
      <div className="space-y-6">
        <div className="bg-slate-900 p-8 rounded-2xl text-white font-mono text-3xl flex flex-col items-end">
          <div className="text-amber-400 text-sm tracking-[1.5rem] mb-1">
             {carryRow.map((c, i) => <span key={i} className={c ? "opacity-100" : "opacity-0"}>{c}</span>)}
             <span className="inline-block w-4"></span>
          </div>
          <div className="tracking-[1.5rem] opacity-60">{p1}</div>
          <div className="tracking-[1.5rem] border-b-4 border-slate-700 pb-2 relative w-full text-right">
            <Plus className="absolute left-0 bottom-4 w-8 h-8 text-blue-400" />
            {p2}
          </div>
          <div className="tracking-[1.5rem] text-emerald-400 pt-4 font-bold">{finalSum}</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-blue-50 border-blue-100">
            <h4 className="font-bold text-blue-800 text-sm mb-2">Règles d'Addition</h4>
            <ul className="text-xs text-blue-700 space-y-1">
              <li>• 0 + 0 = 0</li>
              <li>• 0 + 1 = 1</li>
              <li>• 1 + 1 = 10 (Poser 0, Retenir 1)</li>
              <li>• 1 + 1 + 1 = 11 (Poser 1, Retenir 1)</li>
            </ul>
          </Card>
          <div className="flex items-center justify-center p-4 bg-white border border-slate-200 rounded-xl">
             <div className="text-center">
               <p className="text-xs text-slate-400 uppercase">Vérification Décimale</p>
               <p className="text-xl font-bold">{val1} + {val2} = {val1 + val2}</p>
             </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSubtraction = () => {
    const maxLength = Math.max(bin1.length, bin2.length);
    const p1 = bin1.padStart(maxLength, '0');
    const p2 = bin2.padStart(maxLength, '0');
    const result = (val1 - val2).toString(2);

    return (
      <div className="space-y-6">
        <div className="bg-slate-900 p-8 rounded-2xl text-white font-mono text-3xl flex flex-col items-end">
          <div className="tracking-[1.5rem]">{p1}</div>
          <div className="tracking-[1.5rem] border-b-4 border-slate-700 pb-2 relative w-full text-right">
            <Minus className="absolute left-0 bottom-4 w-8 h-8 text-rose-400" />
            {p2}
          </div>
          <div className="tracking-[1.5rem] text-rose-400 pt-4 font-bold">{val1 < val2 ? "ERR" : result}</div>
        </div>
        <Card className="bg-rose-50 border-rose-100">
          <h4 className="font-bold text-rose-800 text-sm mb-2">Règle de l'Emprunt (Borrow)</h4>
          <p className="text-xs text-rose-700 leading-relaxed">
            Lorsque vous faites <strong>0 - 1</strong>, vous devez emprunter 1 à la colonne de gauche. 
            Le 0 devient alors <strong>10</strong> (soit 2 en décimal), et 2 - 1 = <strong>1</strong>.
          </p>
        </Card>
      </div>
    );
  };

  const renderMultiplication = () => {
    const steps = getMultiplicationSteps();
    const result = (val1 * val2).toString(2);

    return (
      <div className="space-y-6">
        <div className="bg-slate-900 p-8 rounded-2xl text-white font-mono text-2xl flex flex-col items-end overflow-x-auto">
          <div className="tracking-[1rem]">{bin1}</div>
          <div className="tracking-[1rem] border-b-2 border-slate-700 pb-2 relative w-full text-right">
            <X className="absolute left-0 bottom-2 w-6 h-6 text-amber-400" />
            {bin2}
          </div>
          <div className="py-2 text-right">
            {steps.map((step, i) => (
              <div key={i} className="tracking-[1rem] text-slate-500 text-sm">{step}</div>
            ))}
          </div>
          <div className="tracking-[1rem] text-amber-400 pt-2 border-t-4 border-slate-700 w-full text-right font-bold">{result}</div>
        </div>
        <div className="p-4 bg-slate-100 rounded-xl text-sm border border-slate-200">
          <p className="font-semibold text-slate-700 mb-1">Méthode de la Multiplication :</p>
          <ol className="list-decimal pl-5 text-slate-600 space-y-1">
            <li>Multiplier chaque bit du multiplicateur par le multiplicande.</li>
            <li>Décaler chaque produit partiel vers la gauche (ajouter des 0).</li>
            <li>Additionner tous les produits partiels obtenus.</li>
          </ol>
        </div>
      </div>
    );
  };

  const renderDivision = () => {
    const quotient = Math.floor(val1 / (val2 || 1)).toString(2);
    const remainder = (val1 % (val2 || 1)).toString(2);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 p-8 rounded-2xl text-white font-mono flex flex-col items-center justify-center">
             <div className="text-center">
                <div className="text-xs uppercase text-slate-500 mb-4 tracking-widest">Calcul Euclidien</div>
                <div className="text-4xl font-bold text-emerald-400 mb-2">{quotient}</div>
                <div className="text-sm text-slate-400">Quotient</div>
             </div>
          </div>
          <div className="bg-slate-900 p-8 rounded-2xl text-white font-mono flex flex-col items-center justify-center">
             <div className="text-center">
                <div className="text-xs uppercase text-slate-500 mb-4 tracking-widest">Reste Final</div>
                <div className="text-4xl font-bold text-blue-400 mb-2">{remainder}</div>
                <div className="text-sm text-slate-400">Modulo</div>
             </div>
          </div>
        </div>
        <Card title="Processus de Division Longue">
          <div className="space-y-4 text-sm text-slate-600">
            <p>La division binaire suit la même logique que la division décimale :</p>
            <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-emerald-500 font-mono text-xs">
              Exemple: {bin1} / {bin2} <br/><br/>
              1. Comparer le diviseur avec les bits de gauche du dividende.<br/>
              2. Si le diviseur est plus petit ou égal, mettre 1 au quotient et soustraire.<br/>
              3. Abaisser le bit suivant et recommencer.
            </div>
          </div>
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card title="Calculatrice Binaire Pédagogique">
        <div className="flex flex-wrap gap-2 mb-8 bg-slate-100 p-1.5 rounded-2xl">
          {[
            { id: 'ADD', label: 'Addition', icon: Plus, color: 'text-blue-600' },
            { id: 'SUB', label: 'Soustraction', icon: Minus, color: 'text-rose-600' },
            { id: 'MUL', label: 'Multiplication', icon: X, color: 'text-amber-600' },
            { id: 'DIV', label: 'Division', icon: Divide, color: 'text-emerald-600' },
          ].map((op) => (
            <button
              key={op.id}
              onClick={() => setActiveOp(op.id as Operation)}
              className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition-all ${
                activeOp === op.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <op.icon className={`w-5 h-5 ${activeOp === op.id ? op.color : ''}`} />
              <span className="text-xs sm:text-sm">{op.label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className="space-y-2">
            <div className="flex justify-between items-end">
               <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nombre A (Haut)</label>
               <span className="text-xs text-slate-400">Dèc: {val1}</span>
            </div>
            <input 
              type="text" 
              value={bin1}
              onChange={(e) => setBin1(e.target.value.replace(/[^01]/g, '').substring(0, 12))}
              className="w-full px-5 py-3 rounded-2xl border-2 border-slate-200 focus:border-blue-500 outline-none transition-all mono text-2xl font-bold text-slate-800"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
               <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nombre B (Bas / Diviseur)</label>
               <span className="text-xs text-slate-400">Dèc: {val2}</span>
            </div>
            <input 
              type="text" 
              value={bin2}
              onChange={(e) => setBin2(e.target.value.replace(/[^01]/g, '').substring(0, 12))}
              className="w-full px-5 py-3 rounded-2xl border-2 border-slate-200 focus:border-blue-500 outline-none transition-all mono text-2xl font-bold text-slate-800"
            />
          </div>
        </div>

        <div className="transition-all duration-300">
           {activeOp === 'ADD' && renderAddition()}
           {activeOp === 'SUB' && renderSubtraction()}
           {activeOp === 'MUL' && renderMultiplication()}
           {activeOp === 'DIV' && renderDivision()}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Exemples d'Application" className="h-full">
           <div className="space-y-6">
              <div className="border-l-4 border-blue-500 pl-4">
                 <h4 className="font-bold text-slate-800 text-sm">Informatique Réseau</h4>
                 <p className="text-xs text-slate-500 mt-1 italic">Le calcul des masques de sous-réseau (Subnet Mask) repose entièrement sur les opérations logiques et arithmétiques binaires.</p>
              </div>
              <div className="border-l-4 border-amber-500 pl-4">
                 <h4 className="font-bold text-slate-800 text-sm">Graphisme Numérique</h4>
                 <p className="text-xs text-slate-500 mt-1 italic">Le mélange des couleurs (Alpha Blending) utilise des multiplications binaires pour calculer la transparence des pixels.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                 <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0" />
                 <div>
                    <h4 className="font-bold text-slate-800 text-sm">Le saviez-vous ?</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">Les processeurs modernes ne savent pas "soustraire". Ils transforment toute soustraction en une <strong>addition</strong> en utilisant le complément à 2 !</p>
                 </div>
              </div>
           </div>
        </Card>
        
        <div className="space-y-6">
           <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Info className="w-5 h-5" /> Quiz Rapide
              </h3>
              <div className="space-y-4">
                 <p className="text-sm opacity-90">Quelle est la valeur de <span className="mono font-bold">1101 + 1</span> ?</p>
                 <div className="grid grid-cols-2 gap-2">
                    <button className="py-2 px-4 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-mono transition-colors">A. 1110</button>
                    <button className="py-2 px-4 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-mono transition-colors">B. 1111</button>
                    <button className="py-2 px-4 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-mono transition-colors">C. 1102</button>
                    <button className="py-2 px-4 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-mono transition-colors">D. 2000</button>
                 </div>
                 <p className="text-[10px] opacity-60 text-center italic mt-2">(Réponse : A. 1110, car 1+1=10 en binaire)</p>
              </div>
           </div>
           
           <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-800 mb-3 text-sm">Prochainement : Complément à 2</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                 Pour représenter les nombres négatifs, on utilise le complément à 2. Cela permet de simplifier l'architecture des processeurs.
              </p>
              <button className="mt-4 flex items-center gap-2 text-blue-600 font-bold text-xs hover:gap-3 transition-all">
                 Lire la suite <ArrowRight className="w-3 h-3" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

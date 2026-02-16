
import React, { useState, useMemo } from 'react';
import { baseToDecimalPolynomial } from '../utils/math';
import { Card } from './ui/Card';
import { Sigma, BookOpenCheck } from 'lucide-react';

const EXAMPLES = [
  { val: "FF", base: 16, label: "Hex 255" },
  { val: "1010", base: 2, label: "Binaire 10" },
  { val: "777", base: 8, label: "Octal 511" },
  { val: "1101.1", base: 2, label: "Réel Binaire" },
  { val: "DEAD", base: 16, label: "Dead code" },
];

export const ConverterBTo10: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>("1101.101");
  const [base, setBase] = useState<number>(2);

  const { integerTerms, fractionTerms, total } = useMemo(() => 
    baseToDecimalPolynomial(inputValue, base), 
    [inputValue, base]
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card title="Configuration du Décodage (b → 10)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre en Base {base}</label>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value.toUpperCase())}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all mono uppercase"
              placeholder="Ex: 1A.F"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Base d'origine (b)</label>
            <select 
              value={base}
              onChange={(e) => setBase(parseInt(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white"
            >
              {[2, 3, 4, 8, 16, 20].map(b => (
                <option key={b} value={b}>Base {b}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
             <BookOpenCheck className="w-3 h-3" /> Exemples Rapides
           </p>
           <div className="flex flex-wrap gap-2">
             {EXAMPLES.map((ex, i) => (
               <button 
                key={i}
                onClick={() => { setInputValue(ex.val); setBase(ex.base); }}
                className="px-3 py-1.5 text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all"
               >
                 {ex.label}
               </button>
             ))}
           </div>
        </div>
      </Card>

      <Card title="Développement Polynomial">
        <div className="mb-8 p-6 bg-slate-50 rounded-xl overflow-x-auto">
          <div className="flex flex-wrap items-center gap-2 text-lg mono min-w-max">
            <span className="font-bold text-indigo-600">P({base}) =</span>
            {[...integerTerms, ...fractionTerms].map((term, i) => (
              <React.Fragment key={i}>
                <div className="group relative flex flex-col items-center">
                  <div className="bg-white border border-slate-200 px-3 py-1 rounded shadow-sm hover:border-indigo-400 transition-colors">
                    {term.digit} × {term.base}<sup className="text-xs">{term.power}</sup>
                  </div>
                  <div className="absolute -bottom-6 text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    = {term.result.toFixed(4).replace(/\.?0+$/, "")}
                  </div>
                </div>
                {i < [...integerTerms, ...fractionTerms].length - 1 && <span className="text-slate-400">+</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-semibold text-slate-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">i≥0</span>
              Partie Entière (Droite → Gauche)
            </h4>
            <div className="space-y-2">
              {integerTerms.map((term, i) => (
                <div key={i} className="flex justify-between items-center text-sm p-2 hover:bg-slate-50 rounded transition-colors">
                  <span className="mono">{term.digit} × {term.base}^{term.power}</span>
                  <span className="font-medium text-slate-900">{term.result}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-slate-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">i&lt;0</span>
              Partie Fractionnaire (Gauche → Droite)
            </h4>
            <div className="space-y-2">
              {fractionTerms.length > 0 ? fractionTerms.map((term, i) => (
                <div key={i} className="flex justify-between items-center text-sm p-2 hover:bg-slate-50 rounded transition-colors">
                  <span className="mono">{term.digit} × {term.base}^{term.power}</span>
                  <span className="font-medium text-slate-900">{term.result.toFixed(6).replace(/\.?0+$/, "")}</span>
                </div>
              )) : (
                <p className="text-slate-400 text-sm italic py-2">Aucune partie fractionnaire</p>
              )}
            </div>
          </div>
        </div>
      </Card>

      <Card className="bg-indigo-600 text-white border-none shadow-lg">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold mb-1 opacity-90">Valeur Décimale Finale</h2>
            <p className="text-xs text-indigo-100 uppercase tracking-widest">({inputValue})<sub>{base}</sub> → Base 10</p>
          </div>
          <div className="text-4xl md:text-5xl font-black mono tracking-wider bg-white/10 px-8 py-4 rounded-2xl backdrop-blur-sm shadow-inner">
            {total.toString().length > 15 ? total.toFixed(6).replace(/\.?0+$/, "") : total}
          </div>
        </div>
      </Card>
    </div>
  );
};

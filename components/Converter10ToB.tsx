
import React, { useState, useMemo } from 'react';
import { decimalToBaseSteps, decimalFractionToBaseSteps, ALPHABET } from '../utils/math';
import { Card } from './ui/Card';
import { ArrowDown, BookOpenCheck } from 'lucide-react';

const EXAMPLES = [
  { val: "255", label: "Max 8-bits" },
  { val: "1024", label: "1 Kilo" },
  { val: "42", label: "Réponse" },
  { val: "3.1415", label: "Pi" },
  { val: "65535", label: "Max 16-bits" },
];

export const Converter10ToB: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>("25.625");
  const [base, setBase] = useState<number>(2);

  const num = parseFloat(inputValue) || 0;
  const intPart = Math.floor(num);
  const fracPart = num - intPart;

  const intSteps = useMemo(() => decimalToBaseSteps(intPart, base), [intPart, base]);
  const fracSteps = useMemo(() => decimalFractionToBaseSteps(fracPart, base), [fracPart, base]);

  const resultInt = intSteps.map(s => ALPHABET[s.remainder!]).reverse().join('');
  const resultFrac = fracSteps.map(s => ALPHABET[s.integerPart!]).join('');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card title="Configuration du Codage (10 → b)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre Décimal (Base 10)</label>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Ex: 42.5"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Base de destination (b)</label>
            <select 
              value={base}
              onChange={(e) => setBase(parseInt(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
            >
              {[2, 8, 16, 3, 4, 5, 6, 7, 9, 10, 12, 20].map(b => (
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
                onClick={() => setInputValue(ex.val)}
                className="px-3 py-1.5 text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200 rounded-lg hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all"
               >
                 {ex.label} ({ex.val})
               </button>
             ))}
           </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Partie Entière : Divisions Successives">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm mono">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="py-2 px-3">Dividende</th>
                  <th className="py-2 px-3">÷ Base</th>
                  <th className="py-2 px-3">Quotient</th>
                  <th className="py-2 px-3 bg-blue-50 text-blue-700">Reste</th>
                </tr>
              </thead>
              <tbody>
                {intSteps.map((step, idx) => (
                  <tr key={idx} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                    <td className="py-2 px-3">{step.dividend}</td>
                    <td className="py-2 px-3">{step.divisor}</td>
                    <td className="py-2 px-3">{step.quotient}</td>
                    <td className="py-2 px-3 font-bold bg-blue-50 text-blue-800">{ALPHABET[step.remainder!]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg flex items-center gap-4">
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold text-blue-400">Lecture inverse</span>
              <ArrowDown className="w-4 h-4 text-blue-500 rotate-180" />
            </div>
            <div>
              <p className="text-sm text-blue-600 font-medium">Résultat Entier:</p>
              <p className="text-2xl font-bold text-blue-900 mono">{resultInt || '0'}</p>
            </div>
          </div>
        </Card>

        <Card title="Partie Décimale : Multiplications Successives">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm mono">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="py-2 px-3">Valeur</th>
                  <th className="py-2 px-3">× Base</th>
                  <th className="py-2 px-3">Résultat</th>
                  <th className="py-2 px-3 bg-emerald-50 text-emerald-700">Partie Entière</th>
                </tr>
              </thead>
              <tbody>
                {fracSteps.map((step, idx) => (
                  <tr key={idx} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                    <td className="py-2 px-3">{step.value}</td>
                    <td className="py-2 px-3">{step.divisor}</td>
                    <td className="py-2 px-3">{step.multiplied}</td>
                    <td className="py-2 px-3 font-bold bg-emerald-50 text-emerald-800">{ALPHABET[step.integerPart!]}</td>
                  </tr>
                ))}
                {fracSteps.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-4 text-center text-slate-400 italic">Pas de partie décimale</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {fracSteps.length > 0 && (
            <div className="mt-6 p-4 bg-emerald-50 rounded-lg flex items-center gap-4">
               <div className="flex flex-col items-center">
                <span className="text-[10px] uppercase font-bold text-emerald-400">Lecture directe</span>
                <ArrowDown className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm text-emerald-600 font-medium">Résultat Décimal:</p>
                <p className="text-2xl font-bold text-emerald-900 mono">0.{resultFrac}</p>
              </div>
            </div>
          )}
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-none shadow-lg">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold mb-1 opacity-90 italic">Résultat Final de Codage</h2>
            <p className="text-xs text-blue-100 uppercase tracking-widest">({inputValue})₁₀ → ({base})</p>
          </div>
          <div className="text-4xl md:text-5xl font-black mono tracking-wider bg-white/10 px-8 py-4 rounded-2xl backdrop-blur-sm shadow-inner">
            {resultInt || '0'}{resultFrac ? '.' + resultFrac : ''}<sub className="text-lg opacity-60 ml-1">{base}</sub>
          </div>
        </div>
      </Card>
    </div>
  );
};

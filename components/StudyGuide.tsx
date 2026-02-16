
import React from 'react';
import { Card } from './ui/Card';
import { BookOpen, HelpCircle, CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const StudyGuide: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Introduction */}
      <section className="space-y-4">
        <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
          <BookOpen className="text-blue-600" />
          I. Les Bases de la Numération
        </h3>
        <p className="text-slate-600 leading-relaxed">
          Un système de numération est un ensemble de règles qui permettent d'écrire et de lire les nombres. 
          Le plus connu est le système <strong>décimal (base 10)</strong>, car nous avons 10 doigts !
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-l-4 border-l-blue-500">
            <h4 className="font-bold text-slate-800 mb-2">Base (b)</h4>
            {/* Fix: Wrap set notation in string literals to avoid "Left side of comma operator is unused" error */}
            <p className="text-sm text-slate-500">C'est le nombre de symboles différents utilisés. <br/>Exemple: Base 2 = {"{0, 1}"}, Base 16 = {"{0..9, A..F}"}.</p>
          </Card>
          <Card className="border-l-4 border-l-indigo-500">
            <h4 className="font-bold text-slate-800 mb-2">Poids d'un chiffre</h4>
            <p className="text-sm text-slate-500">La valeur d'un chiffre dépend de sa position. C'est ce qu'on appelle la numération de position.</p>
          </Card>
        </div>
      </section>

      {/* Conversion 10 -> B */}
      <section className="space-y-6">
        <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
          <CheckCircle2 className="text-emerald-600" />
          II. Changements de Base (Codage)
        </h3>
        
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-slate-700">A) Codage : Base 10 vers Base b</h4>
          <p className="text-sm text-slate-600">On utilise la méthode des <strong>divisions successives</strong> pour la partie entière.</p>
          
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <p className="font-bold text-slate-800 mb-4 uppercase text-xs tracking-widest text-emerald-600">Exemple détaillé : 13₁₀ en binaire (base 2)</p>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex items-center gap-4">
                <span className="w-24 text-right">13 ÷ 2 = 6</span>
                <span className="bg-emerald-100 px-2 py-1 rounded text-emerald-700 font-bold">Reste 1</span>
                <span className="text-slate-400">↑ Fin (Bit de poids faible)</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-24 text-right">6 ÷ 2 = 3</span>
                <span className="bg-emerald-100 px-2 py-1 rounded text-emerald-700 font-bold">Reste 0</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-24 text-right">3 ÷ 2 = 1</span>
                <span className="bg-emerald-100 px-2 py-1 rounded text-emerald-700 font-bold">Reste 1</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-24 text-right">1 ÷ 2 = 0</span>
                <span className="bg-emerald-100 px-2 py-1 rounded text-emerald-700 font-bold">Reste 1</span>
                <span className="text-slate-400">↑ Début (Bit de poids fort)</span>
              </div>
            </div>
            <p className="mt-4 text-sm font-bold text-center p-3 bg-slate-900 text-white rounded-xl">
              Résultat (lecture du bas vers le haut) : 1101₂
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl">
          <h4 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
            <Info className="w-4 h-4" /> La partie décimale (virgule)
          </h4>
          <p className="text-sm text-amber-700 leading-relaxed">
            Pour la partie après la virgule, on <strong>multiplie</strong> par la base. 
            On s'arrête quand la partie décimale devient nulle ou si on a assez de précision.
            <br/><br/>
            <strong>Exemple : 0.625₁₀ en binaire</strong><br/>
            0.625 × 2 = <span className="font-bold">1</span>.25 (On garde 1)<br/>
            0.25 × 2 = <span className="font-bold">0</span>.5 (On garde 0)<br/>
            0.5 × 2 = <span className="font-bold">1</span>.0 (On garde 1) ➔ STOP<br/>
            Résultat : 0.101₂
          </p>
        </div>
      </section>

      {/* Arithmétique */}
      <section className="space-y-6">
        <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
          <AlertCircle className="text-rose-600" />
          III. Arithmétique Binaire
        </h3>
        <p className="text-slate-600">
          Les règles sont les mêmes qu'en décimal, mais on "retient" dès qu'on arrive à 2.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="L'Addition" className="border-t-4 border-t-blue-500">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-slate-50 rounded"><span>0 + 0</span> <span className="font-bold">0</span></div>
              <div className="flex justify-between p-2 bg-slate-50 rounded"><span>0 + 1</span> <span className="font-bold">1</span></div>
              <div className="flex justify-between p-2 bg-slate-50 rounded"><span>1 + 1</span> <span className="font-bold">10 (0 ret. 1)</span></div>
              <div className="flex justify-between p-2 bg-slate-50 rounded"><span>1 + 1 + 1</span> <span className="font-bold">11 (1 ret. 1)</span></div>
            </div>
          </Card>
          <Card title="La Soustraction" className="border-t-4 border-t-rose-500">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-slate-50 rounded"><span>0 - 0</span> <span className="font-bold">0</span></div>
              <div className="flex justify-between p-2 bg-slate-50 rounded"><span>1 - 0</span> <span className="font-bold">1</span></div>
              <div className="flex justify-between p-2 bg-slate-50 rounded"><span>1 - 1</span> <span className="font-bold">0</span></div>
              <div className="flex justify-between p-2 bg-rose-50 rounded text-rose-700"><span>0 - 1</span> <span className="font-bold">1 (emprunt 1)</span></div>
            </div>
          </Card>
        </div>
      </section>

      <div className="p-8 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl text-white text-center">
        <HelpCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <h3 className="text-xl font-bold mb-2">Besoin de tester ?</h3>
        <p className="text-blue-100 text-sm mb-6">Utilise les onglets "Codage" et "Arithmétique" dans le menu à gauche pour pratiquer avec tes propres chiffres !</p>
      </div>
    </div>
  );
};

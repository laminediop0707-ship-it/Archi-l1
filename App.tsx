
import React, { useState } from 'react';
import { SectionType } from './types';
import { Converter10ToB } from './components/Converter10ToB';
import { ConverterBTo10 } from './components/ConverterBTo10';
import { BinaryArithmetic } from './components/BinaryArithmetic';
import { SpecialCases } from './components/SpecialCases';
import { StudyGuide } from './components/StudyGuide';
import { 
  BookOpen, 
  Hash, 
  ArrowLeftRight, 
  Settings, 
  Calculator, 
  Cpu, 
  ChevronRight,
  Info,
  Plus,
  Zap,
  Microchip,
  Binary,
  Layers,
  GraduationCap
} from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionType>(SectionType.DEFINITIONS);

  const renderContent = () => {
    switch (activeSection) {
      case SectionType.DEFINITIONS:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Système de Numération", icon: Hash, desc: "C'est un ensemble de règles et de symboles permettant d'écrire et de nommer les nombres. Chaque système a ses propres conventions de représentation.", color: "bg-blue-500" },
                { title: "Nombre", icon: BookOpen, desc: "C'est une représentation abstraite d'une quantité. Un même nombre peut avoir des visages différents selon la base choisie.", color: "bg-indigo-500" },
                { title: "Base (b)", icon: Settings, desc: "C'est le pivot du système. Elle définit le nombre de symboles uniques (chiffres) disponibles pour représenter les valeurs.", color: "bg-purple-500" },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow group">
                  <div className={`${item.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon className="text-white w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-slate-800">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-900 p-6 text-white">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Microchip className="text-blue-400 w-5 h-5" />
                    Pourquoi plusieurs bases ?
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 shrink-0">10</div>
                    <div>
                      <h4 className="font-bold text-slate-800">Décimal (Base 10)</h4>
                      <p className="text-sm text-slate-500">Standard humain. Utilise les chiffres de 0 à 9. Adapté à notre quotidien mais inefficace pour les circuits électroniques.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 shrink-0">2</div>
                    <div>
                      <h4 className="font-bold text-slate-800">Binaire (Base 2)</h4>
                      <p className="text-sm text-slate-500">Le langage des machines. 0 (bas) ou 1 (haut). C'est la base de toute l'informatique moderne.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center font-bold text-purple-600 shrink-0">16</div>
                    <div>
                      <h4 className="font-bold text-slate-800">Hexadécimal (Base 16)</h4>
                      <p className="text-sm text-slate-500">Utilisé pour condenser le binaire. Très commun pour les adresses mémoire et les codes couleurs (ex: #FFFFFF).</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
                  <Zap className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
                  <h3 className="text-2xl font-black mb-4 italic">Prêt pour le Cours ?</h3>
                  <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                    Découvre les explications détaillées, les méthodes de calcul et les astuces pour maîtriser le chapitre 1.
                  </p>
                  <button 
                    onClick={() => setActiveSection(SectionType.STUDY_GUIDE)}
                    className="flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors"
                  >
                    <GraduationCap className="w-5 h-5" />
                    Ouvrir le Cours Complet
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                   <h4 className="font-bold text-slate-800 mb-2">Astuce Mémoire</h4>
                   <p className="text-slate-500 text-sm mb-4">Combien vaut 42₁₀ en binaire ?</p>
                   <div className="flex items-center gap-2">
                     <span className="px-3 py-1 bg-slate-100 rounded mono text-slate-600 text-xs">42 / 2 = 21 (r 0)</span>
                     <ChevronRight className="w-3 h-3 text-slate-300" />
                     <span className="font-bold text-blue-600 text-xs">... 101010₂</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        );
      case SectionType.STUDY_GUIDE:
        return <StudyGuide />;
      case SectionType.CODAGE:
        return <Converter10ToB />;
      case SectionType.DECODAGE:
        return <ConverterBTo10 />;
      case SectionType.SPECIAL_CASES:
        return <SpecialCases />;
      case SectionType.ARITHMETIQUE:
        return <BinaryArithmetic />;
      default:
        return <div className="p-12 text-center text-slate-400">Sélectionne une section dans le menu.</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <nav className="w-full lg:w-80 bg-slate-900 text-slate-400 lg:fixed lg:h-full z-20 overflow-y-auto border-r border-slate-800">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10 group cursor-pointer" onClick={() => setActiveSection(SectionType.DEFINITIONS)}>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Cpu className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-white font-black text-xl tracking-tight">NUMERA</h1>
              <p className="text-[10px] text-slate-500 font-bold tracking-[0.2em] uppercase">Master Class</p>
            </div>
          </div>

          <div className="space-y-1">
            <p className="px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Cours & Théorie</p>
            {[
              { id: SectionType.DEFINITIONS, label: "Introduction", icon: BookOpen },
              { id: SectionType.STUDY_GUIDE, label: "Cours Complet", icon: GraduationCap },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                  activeSection === item.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                    : 'hover:bg-slate-800 hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </button>
            ))}

            <p className="px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-6 mb-2">Outils Interactifs</p>
            {[
              { id: SectionType.CODAGE, label: "Codage (10 → b)", icon: Calculator },
              { id: SectionType.DECODAGE, label: "Décodage (b → 10)", icon: Hash },
              { id: SectionType.SPECIAL_CASES, label: "Cas Particuliers", icon: Layers },
              { id: SectionType.ARITHMETIQUE, label: "Arithmétique", icon: Plus },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                  activeSection === item.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40' 
                    : 'hover:bg-slate-800 hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50">
             <h4 className="text-white text-xs font-bold mb-2 uppercase flex items-center gap-2">
               <Zap className="w-3 h-3 text-amber-400" /> Version Gratuite
             </h4>
             <p className="text-[11px] text-slate-400 leading-relaxed">
               Cette application est entièrement autonome. Aucun frais, aucun compte requis.
             </p>
          </div>
        </div>
      </nav>

      <main className="flex-1 lg:ml-80 bg-slate-50 p-6 lg:p-12">
        <header className="max-w-5xl mx-auto mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              {activeSection === SectionType.DEFINITIONS && "Introduction"}
              {activeSection === SectionType.STUDY_GUIDE && "Chapitre 1 : Guide Complet"}
              {activeSection === SectionType.CODAGE && "Le Codage (Vers base b)"}
              {activeSection === SectionType.DECODAGE && "Le Décodage (Vers base 10)"}
              {activeSection === SectionType.SPECIAL_CASES && "Transcodage Direct"}
              {activeSection === SectionType.ARITHMETIQUE && "Arithmétique Binaire"}
            </h2>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
            <Binary className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-semibold text-slate-600 italic">Code Statique & Gratuit</span>
          </div>
        </header>

        <div className="max-w-5xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;

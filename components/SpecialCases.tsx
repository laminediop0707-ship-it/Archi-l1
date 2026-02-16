
import React, { useState } from 'react';
import { Card } from './ui/Card';
import { ArrowRightLeft, Layers } from 'lucide-react';

export const SpecialCases: React.FC = () => {
  const [binary, setBinary] = useState("11010111");
  const [groupSize, setGroupSize] = useState(4); // 3 for octal, 4 for hex

  const getGroups = (str: string, size: number) => {
    // Pad left to be multiple of size
    const padded = str.padStart(Math.ceil(str.length / size) * size, '0');
    const result = [];
    for (let i = 0; i < padded.length; i += size) {
      const chunk = padded.substring(i, i + size);
      result.push({
        bits: chunk,
        val: parseInt(chunk, 2).toString(16).toUpperCase()
      });
    }
    return result;
  };

  const groups = getGroups(binary, groupSize);
  const targetBase = Math.pow(2, groupSize);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card title="Transcodage Direct (Base 2 ↔ Base 2ⁱ)">
        <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm italic">
          <strong>Astuce :</strong> Pour passer de la base 2 à une base 2ⁱ (ex: 8 ou 16), on n'a pas besoin de repasser par la base 10 ! On regroupe simplement les bits par paquets de i.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre Binaire</label>
            <input 
              type="text" 
              value={binary}
              onChange={(e) => setBinary(e.target.value.replace(/[^01]/g, ''))}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all mono"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Base de destination (2ⁱ)</label>
            <div className="flex gap-2">
              <button 
                onClick={() => setGroupSize(3)}
                className={`flex-1 py-2 rounded-lg font-bold transition-all ${groupSize === 3 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                Base 8 (i=3)
              </button>
              <button 
                onClick={() => setGroupSize(4)}
                className={`flex-1 py-2 rounded-lg font-bold transition-all ${groupSize === 4 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                Base 16 (i=4)
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-6 py-8">
          {/* Visual Grouping */}
          <div className="flex flex-wrap justify-center gap-4">
            {groups.map((g, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="px-4 py-2 bg-blue-50 text-blue-700 border-2 border-blue-200 rounded-lg mono text-xl font-bold">
                  {g.bits}
                </div>
                <div className="h-6 w-0.5 bg-slate-200 relative">
                  <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-slate-200 rounded-full"></div>
                </div>
                <div className="px-4 py-2 bg-emerald-500 text-white rounded-lg mono text-xl font-bold shadow-md">
                  {g.val}
                </div>
              </div>
            ))}
          </div>

          <div className="w-full flex items-center justify-center gap-4 text-slate-400">
            <div className="h-px flex-1 bg-slate-200"></div>
            <Layers className="w-5 h-5" />
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>

          <div className="text-center">
            <p className="text-sm text-slate-500 uppercase font-bold tracking-widest mb-2">Résultat en Base {targetBase}</p>
            <p className="text-5xl font-black mono text-slate-900 tracking-tighter">
              {groups.map(g => g.val).join('')}<sub className="text-xl font-normal opacity-40 ml-1">{targetBase}</sub>
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Exemple Base 2 → 16 (Hex)">
          <div className="space-y-3 text-sm">
            <p className="font-medium text-slate-800">Nombre : (10110111)₂</p>
            <ol className="list-decimal pl-4 space-y-2 text-slate-600">
              <li>On divise en paquets de 4 : <span className="mono font-bold text-blue-600">1011</span> | <span className="mono font-bold text-blue-600">0111</span></li>
              <li>1011 en hexadécimal = <span className="font-bold">B</span></li>
              <li>0111 en hexadécimal = <span className="font-bold">7</span></li>
              <li>Résultat : <span className="font-bold text-emerald-600">(B7)₁₆</span></li>
            </ol>
          </div>
        </Card>
        <Card title="Exemple Base 2 → 8 (Octal)">
          <div className="space-y-3 text-sm">
            <p className="font-medium text-slate-800">Nombre : (111010)₂</p>
            <ol className="list-decimal pl-4 space-y-2 text-slate-600">
              <li>On divise en paquets de 3 : <span className="mono font-bold text-blue-600">111</span> | <span className="mono font-bold text-blue-600">010</span></li>
              <li>111 en octal = <span className="font-bold">7</span></li>
              <li>010 en octal = <span className="font-bold">2</span></li>
              <li>Résultat : <span className="font-bold text-emerald-600">(72)₈</span></li>
            </ol>
          </div>
        </Card>
      </div>
    </div>
  );
};

import React from 'react';
import { Star, Zap } from 'lucide-react';
import { RETRO_FILTERS, LAYOUTS } from '../constants';

const Sidebar = ({ currentFilter, setCurrentFilter, currentLayout, setCurrentLayout }) => (
  <aside className="lg:col-span-4 space-y-8">
    <div className="torn-paper p-6 rotate-[1deg]">
      <h2 className="font-anton text-2xl text-retro-navy mb-4 border-b-2 border-retro-navy pb-2">SELECT FILM</h2>
      <div className="grid grid-cols-2 gap-2">
        {RETRO_FILTERS.map((f) => (
          <button
            key={f.name}
            onClick={() => setCurrentFilter(f)}
            className={`flex flex-col items-center justify-center p-3 font-anton text-[10px] tracking-widest transition-all ${
              currentFilter.name === f.name ? 'bg-retro-red text-retro-cream' : 'bg-retro-navy/5 text-retro-navy hover:bg-retro-navy/10'
            }`}
          >
            {f.name.toUpperCase()}
          </button>
        ))}
      </div>
    </div>

    <div className="torn-paper p-6 rotate-[-1deg]">
      <h2 className="font-anton text-2xl text-retro-navy mb-4 border-b-2 border-retro-navy pb-2">SELECT FRAME</h2>
      <div className="space-y-3">
        {LAYOUTS.map((l) => (
          <button
            key={l.id}
            onClick={() => setCurrentLayout(l)}
            className={`w-full flex items-center gap-4 p-2 border-2 transition-all ${
              currentLayout.id === l.id 
                ? 'bg-retro-navy border-retro-navy shadow-[4px_4px_0px_#b22222]' 
                : 'bg-white border-retro-navy/10 hover:border-retro-navy/30'
            }`}
          >
            {/* Visual Photo Preview */}
            <div className="w-16 h-20 bg-retro-cream shrink-0 overflow-hidden border border-retro-navy/20">
              <img src={l.preview} alt={l.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
            </div>

            <div className="flex-1 text-left">
              <div className={`font-anton text-sm tracking-widest ${currentLayout.id === l.id ? 'text-retro-cream' : 'text-retro-navy'}`}>
                {l.name.toUpperCase()}
              </div>
              <div className={`font-elite text-[10px] leading-tight mt-1 ${currentLayout.id === l.id ? 'text-retro-cream/60' : 'text-retro-navy/40'}`}>
                {l.desc}
              </div>
            </div>
            {currentLayout.id === l.id && <Star size={16} fill="#f4d03f" className="text-retro-yellow" />}
          </button>
        ))}
      </div>
    </div>

    <div className="bg-retro-yellow p-6 border-4 border-retro-navy shadow-[10px_10px_0px_#1a2a44]">
      <h4 className="font-anton text-lg text-retro-navy flex items-center gap-2">
        <Zap size={18} /> ATTENTION!
      </h4>
      <p className="font-elite text-[11px] leading-tight mt-2 text-retro-navy font-bold">
        AMBIL POSE TERBAIK ANDA UNTUK SERI {currentLayout.name.toUpperCase()} TERBARU. JANGAN PERNAH BERHENTI BERGAYA!
      </p>
    </div>
  </aside>
);

export default Sidebar;

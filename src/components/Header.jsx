import React from 'react';
import { Star } from 'lucide-react';

const Header = () => (
  <header className="flex flex-col items-center gap-4">
    <div className="torn-paper px-12 py-6 rotate-[-1deg] shadow-2xl">
      <h1 className="font-anton text-4xl md:text-6xl tracking-tighter text-retro-navy leading-none">
        PHOTOBOOTH_<span className="text-retro-red">BYKANESUUU</span>
      </h1>
      <div className="flex items-center justify-between mt-2 border-t-2 border-retro-navy pt-2">
        <span className="font-elite text-sm font-bold">EST. 2026 // PREMIUM EDITION</span>
        <div className="flex gap-1">
          <Star size={12} fill="#1a2a44" />
          <Star size={12} fill="#1a2a44" />
          <Star size={12} fill="#1a2a44" />
        </div>
      </div>
    </div>
  </header>
);

export default Header;

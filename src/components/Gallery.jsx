import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Download, Trash2 } from 'lucide-react';

const Gallery = ({ strips, deleteStrip }) => (
  <section className="space-y-12 py-12">
    <div className="flex items-center justify-center">
      <div className="bg-retro-navy text-retro-cream px-10 py-3 rotate-[-1deg] shadow-xl">
        <h2 className="font-anton text-4xl tracking-widest uppercase">THE ARCHIVE</h2>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
      <AnimatePresence mode="popLayout">
        {strips.length === 0 ? (
          <div className="col-span-full py-20 flex flex-col items-center justify-center torn-paper opacity-50 grayscale">
            <ImageIcon size={60} className="mb-4" />
            <p className="font-anton text-xl tracking-widest uppercase">No Archive Found</p>
          </div>
        ) : (
          strips.map(s => (
            <motion.div
              layout
              key={s.id}
              initial={{ opacity: 0, rotate: 10, scale: 0.8 }}
              animate={{ opacity: 1, rotate: (Math.random()*4-2), scale: 1 }}
              className="group relative bg-white p-3 shadow-2xl hover:z-50 hover:scale-105 transition-all duration-300"
            >
              <img src={s.src} alt="Archive" className="w-full h-auto" />
              <div className="absolute inset-0 bg-retro-red/90 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-6 text-white text-center">
                <h4 className="font-anton text-2xl mb-4">ARCHIVE #{s.id.toString().slice(-4)}</h4>
                <div className="flex gap-4">
                  <a href={s.src} download={`Photobooth-${s.id}.png`} className="retro-btn p-4 rounded-full bg-retro-yellow text-retro-navy">
                    <Download size={24} />
                  </a>
                  <button onClick={() => deleteStrip(s.id)} className="retro-btn p-4 rounded-full bg-white text-retro-red">
                    <Trash2 size={24} />
                  </button>
                </div>
                <span className="font-elite text-xs mt-6 font-bold">{s.time}</span>
              </div>
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  </section>
);

export default Gallery;

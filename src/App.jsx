import React, { useState, useRef, useEffect } from 'react';
import Webcam from 'react-webcam';
import { Camera, RotateCcw, Loader2, Megaphone, Star, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

// Project Modules
import { RETRO_FILTERS, LAYOUTS } from './constants';
import * as CanvasUtils from './utils/canvasGenerator';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Gallery from './components/Gallery';

const App = () => {
  const webcamRef = useRef(null);
  const [strips, setStrips] = useState([]);
  const [currentFilter, setCurrentFilter] = useState(RETRO_FILTERS[0]);
  const [currentLayout, setCurrentLayout] = useState(LAYOUTS[0]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [shots, setShots] = useState([]);
  const [countdown, setCountdown] = useState(null);
  const [flash, setFlash] = useState(false);
  const [showFilterName, setShowFilterName] = useState(false);

  // Play sound when filter changes
  useEffect(() => {
    playSound('beep');
    setShowFilterName(true);
    const timer = setTimeout(() => setShowFilterName(false), 1500);
    return () => clearTimeout(timer);
  }, [currentFilter]);

  const playSound = (type) => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      if (type === 'beep') {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
      } else if (type === 'shutter') {
        const playClick = (time, freq, vol, duration) => {
          const bufferSize = audioCtx.sampleRate * duration;
          const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
          const noise = audioCtx.createBufferSource();
          noise.buffer = buffer;
          const filter = audioCtx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(freq, time);
          const gainNode = audioCtx.createGain();
          gainNode.gain.setValueAtTime(vol, time);
          gainNode.gain.exponentialRampToValueAtTime(0.01, time + duration);
          noise.connect(filter);
          filter.connect(gainNode);
          gainNode.connect(audioCtx.destination);
          noise.start(time);
        };
        const now = audioCtx.currentTime;
        playClick(now, 3000, 0.4, 0.05);
        playClick(now + 0.04, 1500, 0.2, 0.08);
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.connect(g); g.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(150, now);
        g.gain.setValueAtTime(0.1, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now); osc.stop(now + 0.1);
      }
    } catch (e) {
      console.error("Audio error", e);
    }
  };

  const startCaptureSession = async () => {
    if (isCapturing) return;
    setIsCapturing(true);
    setShots([]);
    const capturedShots = [];
    const numShots = currentLayout.id === 'strip' ? 4 : 3; 
    
    for (let i = 1; i <= numShots; i++) {
      for (let c = 3; c >= 0; c--) {
        setCountdown(c);
        if (c > 0) {
          playSound('beep');
        } else if (c === 0) {
          playSound('shutter');
          setFlash(true);
          const imageSrc = webcamRef.current.getScreenshot();
          capturedShots.push(imageSrc);
          setShots([...capturedShots]);
          setTimeout(() => setFlash(false), 200);
        }
        await new Promise(r => setTimeout(r, 800));
      }
    }
    setCountdown(null);

    let finalDataUrl = '';
    const { id } = currentLayout;
    
    if (id === 'newspaper') finalDataUrl = await CanvasUtils.generateNewspaperCard(capturedShots, currentFilter);
    else if (id === 'purwokerto') finalDataUrl = await CanvasUtils.generatePurwokertoCard(capturedShots, currentFilter);
    else if (id === 'the1975') finalDataUrl = await CanvasUtils.generate1975Card(capturedShots, currentFilter);
    else finalDataUrl = await CanvasUtils.generateRetroStrip(capturedShots, currentFilter);

    saveToGallery(finalDataUrl);
    setIsCapturing(false);
  };

  const saveToGallery = (stripDataUrl) => {
    setStrips(prev => [{ id: Date.now(), src: stripDataUrl, time: new Date().toLocaleTimeString() }, ...prev]);
    confetti({ particleCount: 200, spread: 90, origin: { y: 0.6 }, colors: ['#b22222', '#f5f5dc', '#1a2a44', '#f4d03f'] });
  };

  const deleteStrip = (id) => setStrips(prev => prev.filter(s => s.id !== id));

  const numShotsCount = currentLayout.id === 'strip' ? 4 : 3;

  return (
    <div className="min-h-screen py-8 px-4 md:px-12 relative overflow-hidden">
      <motion.div animate={{ rotate: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="fixed top-10 left-10 text-retro-yellow opacity-40 pointer-events-none hidden lg:block"><Megaphone size={120} strokeWidth={3} /></motion.div>
      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 3 }} className="fixed bottom-20 right-10 text-retro-yellow opacity-40 pointer-events-none hidden lg:block"><Star size={100} fill="currentColor" /></motion.div>

      <div className="max-w-[1200px] mx-auto space-y-12 relative z-10">
        <Header />

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="relative group p-4 bg-retro-navy shadow-[20px_20px_0px_rgba(0,0,0,0.3)] rotate-[1deg]">
              <div className="relative aspect-[4/3] bg-black overflow-hidden border-4 border-retro-cream">
                <Webcam audio={false} ref={webcamRef} screenshotFormat="image/png" className={`w-full h-full object-cover mirror transition-all duration-700 ${currentFilter.class}`} />
                <div className="absolute inset-0 border-[20px] border-retro-navy/20 pointer-events-none" />
                
                <AnimatePresence>
                  {showFilterName && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute bottom-10 left-10 z-20">
                      <div className="bg-retro-red text-retro-cream px-4 py-2 font-anton text-xl tracking-widest shadow-xl rotate-[-2deg]">
                        {currentFilter.name.toUpperCase()}
                      </div>
                    </motion.div>
                  )}

                  {countdown !== null && countdown > 0 && (
                    <motion.div key="countdown" initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="font-anton text-[15rem] text-retro-yellow drop-shadow-[10px_10px_0px_#000]">{countdown}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                {flash && <div className="absolute inset-0 z-50 animate-flash-red" />}
              </div>
              {isCapturing && (
                <div className="absolute top-8 right-8 flex flex-col gap-2">
                  {[...Array(numShotsCount)].map((_, i) => (
                    <div key={i} className={`w-4 h-4 border-2 border-white ${shots.length >= i + 1 ? 'bg-retro-yellow' : 'bg-transparent'}`} />
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 justify-between torn-paper p-8">
               <div className="space-y-1">
                  <h3 className="font-anton text-3xl text-retro-navy uppercase leading-none">Initiate Capture</h3>
                  <p className="font-elite text-xs text-retro-red font-bold uppercase">Ready for {currentLayout.name} series</p>
               </div>
               <button onClick={startCaptureSession} disabled={isCapturing} className="retro-btn w-32 h-32 rounded-full flex flex-col items-center justify-center gap-1 group">
                 {isCapturing ? <Loader2 className="animate-spin" /> : <Camera size={40} />}
                 <span className="text-[10px] font-black">START</span>
               </button>
               <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-2">
                    <button className="retro-btn p-3 rounded-lg"><RotateCcw size={20} /></button>
                    <button className="retro-btn p-3 rounded-lg"><Film size={20} /></button>
                  </div>
                  <span className="font-elite text-[10px] opacity-40 uppercase font-black">Secure Link Established</span>
               </div>
            </div>
          </div>

          <Sidebar 
            currentFilter={currentFilter} setCurrentFilter={setCurrentFilter}
            currentLayout={currentLayout} setCurrentLayout={setCurrentLayout}
          />
        </main>

        <Gallery strips={strips} deleteStrip={deleteStrip} />

        <footer className="py-20 text-center">
          <div className="inline-block bg-retro-navy text-retro-cream px-6 py-2 font-elite text-[10px] uppercase tracking-[0.4em] font-black">
            © 2026 PHOTOBOOTH_BYKANESUUU // ALL RIGHTS RESERVED
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;

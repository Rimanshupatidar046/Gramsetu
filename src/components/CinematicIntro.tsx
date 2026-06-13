import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Handshake3D from './Handshake3D';
import { Volume2, VolumeX, Hand, Handshake } from 'lucide-react';

export default function CinematicIntro({ onComplete }: { onComplete: () => void }) {
  const [scene, setScene] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const speak = useCallback((text: string) => {
    if (isMuted) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN';
    utterance.rate = 0.9; 
    utterance.pitch = 0.95;
    const voices = window.speechSynthesis.getVoices();
    // Try to find a high-quality male voice if available
    const preferredVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Natural')) || voices[0];
    if (preferredVoice) utterance.voice = preferredVoice;
    window.speechSynthesis.speak(utterance);
  }, [isMuted]);

  useEffect(() => {
    if (scene === 1) {
      speak("ग्रामसेतु पारिस्थितिकी तंत्र आरम्भ हो रहा है। साझा बुद्धिमत्ता के माध्यम से गांवों को जोड़ना।");
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setScene(2), 500);
            return 100;
          }
          return prev + 2;
        });
      }, 20);
      return () => clearInterval(interval);
    }
    
    if (scene === 2) {
      speak("भारत के खेतों में, एक नई शक्ति उदय हो रही है। किसान और प्रदाता, प्रौद्योगिकी और विश्वास के मिलन बिंदु पर मिल रहे हैं।");
      setTimeout(() => setScene(3), 5000);
    }

    if (scene === 3) {
      speak("ग्रामसेतु में आपका स्वागत है। जहाँ हर हाथ मिलाना एक स्मार्ट गाँव को शक्ति देता है।");
      setTimeout(() => setScene(4), 5000);
    }

    if (scene === 4) {
      setTimeout(onComplete, 1000);
    }
  }, [scene, onComplete, speak]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted) window.speechSynthesis.cancel();
  };

  return (
    <div className="fixed inset-0 z-[200] bg-dark-green overflow-hidden">
      <AnimatePresence mode="wait">
        {scene === 1 && (
          <motion.div
            key="scene1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full flex flex-col items-center justify-center space-y-8"
          >
            <div className="relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 border-2 border-primary-green/20 rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white font-black text-2xl">{progress}%</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-primary-green font-black uppercase tracking-[0.5em] text-xs mb-2">पारिस्थितिकी तंत्र आरम्भ हो रहा है</p>
              <h2 className="text-white/40 font-medium italic text-sm">साझा बुद्धिमत्ता के माध्यम से गांवों को जोड़ना</h2>
            </div>
          </motion.div>
        )}

        {scene === 2 && (
          <motion.div
            key="scene2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full flex items-center justify-center relative bg-gradient-to-b from-[#0F3D2E] to-[#1FA971]/20"
          >
            <div className="absolute inset-0 overflow-hidden opacity-20">
               <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-green rounded-full blur-[120px]" />
               <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-orange-accent rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-6xl px-12 h-full">
               <motion.div 
                 initial={{ opacity: 0, y: -50 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.5, duration: 1 }}
                 className="text-center absolute top-1/4"
               >
                 <motion.div 
                   animate={{ scale: [1, 1.05, 1] }}
                   transition={{ duration: 2, repeat: Infinity }}
                   className="px-8 py-3 bg-primary-green text-white rounded-full text-xs font-black uppercase tracking-[0.2em] mb-4 shadow-xl shadow-primary-green/20 inline-block"
                 >
                   भारत इंटेलिजेंस सिंक हो रहा है...
                 </motion.div>
                 <h2 className="text-white text-4xl lg:text-5xl font-display font-black tracking-tighter max-w-xs mx-auto leading-none uppercase">डिजिटल परिवर्तन</h2>
               </motion.div>

               <div className="relative flex items-center justify-center w-full mt-32">
                  {/* Left Hand approaching */}
                  <motion.div
                    initial={{ x: -500, opacity: 0 }}
                    animate={{ x: [-500, -20, -20], opacity: [0, 1, 0] }}
                    transition={{ duration: 2.5, times: [0, 0.8, 1], ease: "easeOut" }}
                    className="absolute right-1/2"
                  >
                     <Hand className="w-40 h-40 text-primary-green rotate-90" strokeWidth={1.5} />
                  </motion.div>

                  {/* Right Hand approaching */}
                  <motion.div
                    initial={{ x: 500, opacity: 0 }}
                    animate={{ x: [500, 20, 20], opacity: [0, 1, 0] }}
                    transition={{ duration: 2.5, times: [0, 0.8, 1], ease: "easeOut" }}
                    className="absolute left-1/2"
                  >
                     <Hand className="w-40 h-40 text-orange-accent -rotate-90 scale-y-[-1]" strokeWidth={1.5} />
                  </motion.div>

                  {/* Handshake forming and shaking */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                       opacity: [0, 0, 1, 1, 1, 1],
                       scale: [0.8, 0.8, 1.1, 1, 1, 1],
                       y: [0, 0, 0, -20, 20, 0] 
                    }}
                    transition={{ 
                       duration: 5, 
                       times: [0, 0.45, 0.5, 0.6, 0.7, 0.8],
                       ease: "easeInOut"
                    }}
                    className="absolute flex flex-col items-center"
                  >
                     <Handshake className="w-56 h-56 text-white drop-shadow-[0_0_30px_rgba(31,169,113,0.5)]" strokeWidth={1.5} />
                     <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0, 1] }}
                        transition={{ duration: 5, times: [0, 0.6, 0.7] }}
                        className="text-white/80 font-black uppercase tracking-[0.4em] text-sm mt-8"
                     >
                        सशक्त साझेदारी
                     </motion.p>
                  </motion.div>
               </div>
            </div>
          </motion.div>
        )}

        {scene === 3 && (
          <motion.div
            key="scene3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full flex items-center justify-center bg-dark-green relative overflow-hidden"
          >
            <div className="absolute inset-0">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-green/20 via-transparent to-transparent" />
            </div>

            <div className="absolute inset-x-0 inset-y-0 flex flex-col items-center justify-center z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, type: "spring" }}
                className="w-full h-full max-w-4xl"
              >
                <Handshake3D />
              </motion.div>
              
              <div className="absolute flex flex-col items-center justify-center pointer-events-none">
                <motion.h1 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
                  className="text-white text-8xl md:text-[14rem] font-display font-black tracking-tighter leading-none"
                >
                  ग्रामसेतु
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="text-primary-green font-black uppercase tracking-[0.5em] text-sm mt-4 bg-dark-green/80 backdrop-blur-md px-8 py-2 rounded-full border border-white/10"
                >
                  भारत का पहला साझा इंटेलिजेंस प्लेटफॉर्म
                </motion.p>
              </div>
            </div>
          </motion.div>
        )}

        {scene === 4 && (
          <motion.div
            key="scene4"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            className="h-full bg-white flex items-center justify-center"
          >
             <motion.div 
               animate={{ scale: [1, 1.2, 0] }}
               transition={{ duration: 1 }}
               className="w-20 h-20 bg-primary-green rounded-full blur-2xl"
             />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-12 left-12 flex items-center gap-4 z-[300]">
        <button 
          onClick={toggleMute}
          className="w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center text-white/60 hover:text-white transition-colors"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">
          {isMuted ? "ऑडियो म्यूट" : "सिनेमैटिक ऑडियो सक्रिय"}
        </p>
      </div>

      <button 
        onClick={onComplete}
        className="absolute top-12 right-12 text-white/40 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors z-[300]"
      >
        परिचय छोड़ें
      </button>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {[1, 2, 3].map((s) => (
          <div 
            key={s} 
            className={`h-1 rounded-full transition-all duration-500 ${scene === s ? 'w-8 bg-primary-green' : 'w-2 bg-white/20'}`} 
          />
        ))}
      </div>
    </div>
  );
}

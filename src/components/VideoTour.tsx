import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Volume2, VolumeX } from 'lucide-react';

export default function VideoTour({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [isMuted, setIsMuted] = useState(true);

  const speak = useCallback((text: string) => {
    if (isMuted) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN';
    utterance.rate = 0.95;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }, [isMuted]);

  useEffect(() => {
    if (isOpen) {
      const script = [
        "ग्रामसेतु के विज़न में आपका स्वागत है।",
        "ग्रामीण भारत के केंद्र में, हम एक नया डिजिटल बुनियादी ढांचा बना रहे हैं।",
        "एक ऐसा मंच जहां हर किसान को सामूहिक बुद्धिमत्ता के माध्यम से प्रीमियम उपकरणों तक पहुंच प्राप्त हो।",
        "अनुरोधों को समूहित करके, हम ईंधन कम करते हैं, पैसा बचाते हैं, और सभी के लिए रसद का प्रबंधन अनुकूल करते हैं।",
        "साथ चल रहे हैं। साथ बढ़ रहे हैं। यही भारत का भविष्य है।"
      ];
      
      let index = 0;
      const interval = setInterval(() => {
        if (index < script.length) {
          speak(script[index]);
          index++;
        } else {
          clearInterval(interval);
        }
      }, 5000);

      speak(script[0]);
      index = 1;

      return () => {
        clearInterval(interval);
        window.speechSynthesis.cancel();
      };
    }
  }, [isOpen, speak]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] bg-black flex items-center justify-center p-4 md:p-12"
        >
          <div className="absolute inset-0">
            <video 
              autoPlay 
              loop 
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover opacity-60"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-connection-loop-4664-large.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
          </div>

          <div className="relative z-10 w-full max-w-6xl aspect-video bg-black/40 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group">
             <video 
                autoPlay 
                loop 
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-connection-loop-4664-large.mp4" type="video/mp4" />
              </video>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 pointer-events-none">
                 <motion.div
                   initial={{ y: 20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.5 }}
                   className="space-y-4"
                 >
                   <h2 className="text-white text-5xl md:text-7xl font-display font-black tracking-tighter">भारत का भविष्य</h2>
                   <p className="text-primary-green font-black uppercase tracking-[0.4em] text-sm italic">ग्रामसेतु: सामूहिक समृद्धि के लिए एक विज़न</p>
                 </motion.div>
              </div>

              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setIsMuted(!isMuted)}
                      className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/10"
                    >
                      {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </button>
                    <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
                       <p className="text-[10px] font-black text-white uppercase tracking-widest">सिनेमा व्यू • 4K HDR</p>
                    </div>
                 </div>

                 <div className="h-1 flex-1 mx-8 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                      className="h-full bg-primary-green"
                    />
                 </div>
              </div>
          </div>

          <button 
            onClick={onClose}
            className="absolute top-8 right-8 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-all border border-white/10 group"
          >
            <X size={24} className="group-hover:rotate-90 transition-transform duration-500" />
            <span className="absolute -bottom-8 text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">विज़न बंद करें</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

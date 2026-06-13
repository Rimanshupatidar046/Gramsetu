import { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, Play, ArrowRight, Sparkles, Volume2 } from 'lucide-react';
import VideoTour from './VideoTour';
import AudioReader from './AudioReader';
import { useLanguage } from '../contexts/LanguageContext';

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const { t } = useLanguage();

  // High-quality rural / professional custom avatars for our social proof
  const avatars = [
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
  ];

  const handleRequestService = () => {
    const section = document.getElementById('services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center bg-[#FDFCF9] overflow-hidden pt-28 pb-16">
      {/* Decorative Warm golden ambient light and blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#E6F0E6] via-[#FDFCF9] to-transparent opacity-60 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[450px] h-[450px] rounded-full bg-[#EAE8E4]/40 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT SIDE (CONTENT) */}
          <div className="lg:col-span-6 space-y-8 z-10 flex flex-col justify-center">
            
            {/* LOGO AREA & TAGLINE */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-start gap-1"
            >
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 bg-[#2F7D32]/10 rounded-xl flex items-center justify-center text-[#2F7D32] shadow-sm">
                  <Leaf size={18} fill="currentColor" />
                </span>
                <span className="text-xl font-display font-black text-[#1B3B21] tracking-tight">GramaSeva</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#2F7D32] ml-1">
                {t('tagLine', 'hero')}
              </p>
            </motion.div>

            {/* MAIN HEADING AND NARRATOR */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="text-4xl md:text-6xl font-display font-black text-[#1B3B21] leading-[1.05] tracking-tight"
                >
                  {t('titleLine1', 'hero')} <br />
                  <span className="text-[#2F7D32] italic font-serif font-light">{t('titleLine2', 'hero')}</span>
                </motion.h1>
                <div className="mt-2 audio-controller-ignore shrink-0">
                  <AudioReader 
                    text={`${t('titleLine1', 'hero')} ${t('titleLine2', 'hero')}. ${t('subtitle', 'hero')}`} 
                    size="md"
                  />
                </div>
              </div>

              {/* SUBHEADING */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-base text-[#4E5B50] font-medium leading-relaxed max-w-xl"
              >
                {t('subtitle', 'hero')}
              </motion.p>
            </div>

            {/* CTA BUTTONS SECTION */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              {/* Primary Action Button (#2F7D32) */}
              <button 
                onClick={handleRequestService}
                className="px-8 py-4.5 bg-[#2F7D32] text-white font-black rounded-[1.25rem] text-xs uppercase tracking-widest hover:bg-[#256328] transition-all flex items-center justify-center gap-3 active:scale-95 cursor-pointer shadow-lg shadow-[#2F7D32]/25 relative overflow-hidden group border border-transparent"
              >
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                {t('primaryBtn', 'hero')} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Secondary Action Button (White/transparent green border) */}
              <button 
                onClick={() => setIsVideoOpen(true)}
                className="px-8 py-4.5 bg-white text-[#2F7D32] border-2 border-[#2F7D32]/25 hover:border-[#2F7D32] font-black rounded-[1.25rem] text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3 active:scale-95 cursor-pointer hover:bg-[#2F7D32]/5 shadow-sm"
              >
                <Play size={12} fill="currentColor" className="text-[#2F7D32]" /> {t('secondaryBtn', 'hero')}
              </button>
            </motion.div>

            {/* SOCIAL PROOF SECTION */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex items-center gap-4 pt-6 mt-2 border-t border-[#1B3B21]/5"
            >
              {/* Avatar Stack */}
              <div className="flex -space-x-3 overflow-hidden">
                {avatars.map((avatar, idx) => (
                  <img
                    key={idx}
                    className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                    src={avatar}
                    alt="Villager"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <p className="text-xs font-black text-[#1B3B21] tracking-tight">
                  {t('socialProofJoined', 'hero')}
                </p>
                <p className="text-[10px] font-semibold text-[#5A6E5E]">
                  {t('socialProofDaily', 'hero')}
                </p>
              </div>
            </motion.div>

          </div>

          {/* RIGHT SIDE (VISUAL CHRONOLOGY) */}
          <div className="lg:col-span-6 relative h-[450px] md:h-[550px] flex items-center justify-center rounded-[2rem] overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full relative rounded-[2.2rem] overflow-hidden group shadow-2xl shadow-green-950/10 border border-[#1B3B21]/5"
            >
              {/* Depth of Field & High-End visual image */}
              <img 
                src="/src/assets/images/cinematic_golden_tractor_1779558619655.png" 
                alt="Cinematic Tractor on lush Indian field during Sunrise" 
                className="w-full h-full object-cover select-none scale-102 transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Sunrise Golden glow and fog overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3B21]/45 via-transparent to-transparent opacity-80" />
              <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FDFCF9]/30 to-transparent pointer-events-none" />
              
              {/* Side blend back gradient to Left content container on desktop */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#FDFCF9]/35 to-transparent pointer-events-none" />

              {/* Floating micro-UI badge inside visual frame for extreme polish */}
              <div className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-white/70 p-4 rounded-2xl border border-white/40 flex items-center justify-between shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#2F7D32] rounded-xl flex items-center justify-center text-white text-lg">
                    🌾
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-[#1B3B21]">Active Cluster</h4>
                    <p className="text-[10px] font-bold text-[#2F7D32] uppercase tracking-wider">Mandsaur Village Pool</p>
                  </div>
                </div>
                <span className="px-3 py-1.5 bg-[#2F7D32]/10 rounded-lg text-[9px] font-black uppercase text-[#2F7D32] tracking-wider animate-pulse">
                  6 requests joined
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      <VideoTour isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </section>
  );
}

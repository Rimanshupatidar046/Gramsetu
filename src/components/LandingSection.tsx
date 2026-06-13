import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import Handshake3D from './Handshake3D';
import Farmer3D from './Farmer3D';
import VideoTour from './VideoTour';
import { ArrowRight, Sparkles, MapPin, Users, Zap, Play } from 'lucide-react';

export default function LandingSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const farmerX = useTransform(scrollYProgress, [0, 0.5], ["70%", "10%"]);
  const ecosystemScale = useTransform(scrollYProgress, [0.3, 0.8], [0.8, 1.2]);
  const ecosystemOpacity = useTransform(scrollYProgress, [0.4, 0.7], [0, 1]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[250vh] bg-white">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        {/* Background Mesh & Video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-20 transition-opacity duration-1000"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-connection-loop-4664-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/40 to-white/90 backdrop-blur-[1px]" />
          <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-primary-green/5 rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-orange-200/10 rounded-full blur-[150px]" />
        </div>

        {/* Hero Content (Fades out on scroll) */}
        <motion.div 
          style={{ opacity: textOpacity }}
          className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-20"
        >
          <div className="lg:w-3/5 space-y-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/50 backdrop-blur-md rounded-full border border-black/5 shadow-sm"
            >
              <Sparkles className="text-orange-500" size={16} />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-dark-green/60">ग्रामीण वाणिज्य का विकास</span>
            </motion.div>
            
            <div className="space-y-8">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="text-7xl lg:text-[10rem] font-display font-black text-dark-green leading-[0.8] tracking-tighter"
              >
                अपनी <br />
                विरासत <br />
                से <span className="text-primary-green serif italic font-light">जुड़ें।</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl lg:text-2xl text-gray-500/80 max-w-lg leading-relaxed font-medium tracking-tight"
              >
                एआई-संचालित सामूहिक बुद्धिमत्ता के साथ भारत की रीढ़ को सशक्त बनाना।
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-6"
            >
              <button 
                onClick={() => {
                  const el = document.getElementById('services');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-14 py-7 bg-dark-green text-white font-black rounded-[2.5rem] shadow-[0_25px_60px_-15px_rgba(15,61,46,0.4)] hover:bg-primary-green transition-all transform hover:-translate-y-1 active:scale-95 uppercase tracking-[0.2em] text-[11px] flex items-center gap-4 group"
              >
                अपनी यात्रा शुरू करें <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>

              <button 
                onClick={() => setIsVideoOpen(true)}
                className="px-12 py-7 bg-white text-dark-green font-black rounded-[2.5rem] border border-black/5 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 uppercase tracking-[0.2em] text-[11px] flex items-center gap-5 group"
              >
                <div className="w-10 h-10 bg-primary-green/10 text-primary-green rounded-full flex items-center justify-center group-hover:bg-primary-green group-hover:text-white transition-all">
                   <Play size={16} fill="currentColor" />
                </div>
                विज़न देखें
              </button>
            </motion.div>
          </div>
        </motion.div>

        <VideoTour isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />

        {/* Cinematic Farmer & Ecosystem Transition - 3D Canvas */}
        <div className="absolute inset-0 pointer-events-none z-20">
          <motion.div 
            className="absolute inset-0"
          >
            <Farmer3D progress={scrollYProgress} />
            
            {/* Label that follows the 3D Network */}
            <motion.div 
              style={{ 
                left: useTransform(scrollYProgress, [0, 1], ["75%", "10%"]),
                top: useTransform(scrollYProgress, [0, 1], ["50%", "30%"]),
                opacity: textOpacity 
              }}
              className="absolute -translate-y-1/2 space-y-1 bg-white/60 backdrop-blur-xl p-6 rounded-[2rem] border border-white/20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] pointer-events-auto"
            >
              <p className="text-dark-green font-black uppercase text-2xl leading-none tracking-tighter mix-blend-multiply">नेटवर्क जीवंतता</p>
              <p className="text-primary-green font-black uppercase tracking-[0.3em] text-[9px] opacity-60">रियल-टाइम सामूहिक सिंक • भारत स्टैक</p>
            </motion.div>
          </motion.div>

          <motion.div 
            style={{ 
              scale: ecosystemScale,
              opacity: ecosystemOpacity
            }}
            className="absolute inset-0 flex items-center justify-center pt-24"
          >
            <div className="w-full max-w-5xl px-12 grid grid-cols-3 gap-8">
              {[
                { title: "गांव क्लस्टर", desc: "12 पास के अनुरोध मिले", icon: MapPin, val: "सक्रिय" },
                { title: "साझा बचत", desc: "सामूहिक कुल: ₹1.2L", icon: Zap, val: "लाइव" },
                { title: "एआई इंटेलिजेंस", desc: "ईंधन के लिए अनुकूलित रूट", icon: Sparkles, val: "तैयार" }
              ].map((item, i) => (
                <div key={i} className="group p-8 bg-white/40 backdrop-blur-3xl border border-white/40 rounded-[3rem] space-y-6 hover:bg-white/60 transition-all duration-500 shadow-sm hover:shadow-2xl hover:-translate-y-2">
                  <div className="w-16 h-16 bg-primary-green text-white rounded-3xl flex items-center justify-center shadow-lg shadow-primary-green/20 group-hover:scale-110 transition-transform">
                    <item.icon size={28} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-black text-dark-green text-lg tracking-tight">{item.title}</h4>
                      <span className="text-[9px] font-black text-primary-green bg-primary-green/10 px-3 py-1 rounded-full uppercase tracking-widest">{item.val}</span>
                    </div>
                    <p className="text-sm text-gray-500/80 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Progress */}
        <motion.div 
          style={{ width: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
          className="absolute bottom-0 left-0 h-1.5 bg-primary-green z-30"
        />
      </div>
    </section>
  );
}

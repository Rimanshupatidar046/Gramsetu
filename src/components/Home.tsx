import { useState, useEffect } from 'react';
import Hero from './Hero';
import ServiceGrid from './ServiceGrid';
import AIGroupingShowcase from './AIGroupingShowcase';
import DashboardPreview from './DashboardPreview';
import HowItWorks from './HowItWorks';
import LiveMap from './LiveMap';
import ServiceListSection from './ServiceListSection';
import FarmerDashboard from './FarmerDashboard';
import GramMitra from './GramMitra';
import Footer from './Footer';
import CinematicIntro from './CinematicIntro';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Award, TrendingUp, Leaf, Star, ShieldCheck, Zap, Heart } from 'lucide-react';
import { SERVICES, PROVIDERS } from '../data/mockData';

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Only show intro once per session
    const hasSeenIntro = sessionStorage.getItem('gramsetu-intro-seen');
    if (hasSeenIntro) {
      setShowIntro(false);
    }

    // Safety fallback
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('gramsetu-intro-seen', 'true');
  };

  return (
    <div className="relative selection:bg-primary-green selection:text-white bg-beige/10">
      <AnimatePresence>
        {showIntro && (
          <CinematicIntro onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary-green z-[100] origin-left"
        style={{ scaleX }}
      />
      
      <main>
        <div id="home">
          <Hero />
        </div>
        
        <section className="py-12 border-y border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="font-display font-bold text-2xl flex items-center gap-2 italic">AGRITECH</div>
             <div className="font-display font-bold text-2xl flex items-center gap-2 italic">RURAL HUB</div>
             <div className="font-display font-bold text-2xl flex items-center gap-2 italic">FARM NET</div>
             <div className="font-display font-bold text-2xl flex items-center gap-2 italic">VILLAGE IO</div>
          </div>
        </section>

        <ServiceGrid />

        <div className="bg-beige/20 pt-12 pb-24 space-y-12">
          <div className="max-w-7xl mx-auto px-6 mb-12">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="inline-block px-4 py-1.5 bg-dark-green text-white rounded-full text-xs font-bold uppercase tracking-widest mb-4"
             >
               Real-Time Inventory
             </motion.div>
             <h2 className="text-4xl font-display font-black text-dark-green uppercase">Browse Available <br/><span className="text-primary-green">Resources Near You</span></h2>
          </div>

          {SERVICES.map((service) => {
            const allProviders = PROVIDERS[service.id as keyof typeof PROVIDERS] || [];
            return allProviders.length > 0 && (
              <ServiceListSection 
                key={service.id}
                title={service.name} 
                icon={service.icon} 
                color={service.color}
                serviceId={service.id}
                totalCount={allProviders.length}
                providers={allProviders.slice(0, 6) as any} 
              />
            );
          })}
        </div>
        
        <FarmerDashboard />
        
        <AIGroupingShowcase />
        
        <LiveMap />

        <HowItWorks />

        {/* Village Champions / Leaderboard */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               <motion.div
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="space-y-8"
               >
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-dark-green uppercase">
                    Village <br /> <span className="text-primary-green">Champions</span>
                  </h2>
                  <div className="space-y-6">
                     {[
                       { village: 'Khamgaon', score: 98, savings: '₹1.2L', rank: 1 },
                       { village: 'Pipla', score: 92, savings: '₹85K', rank: 2 },
                       { village: 'Nagpur Rural', score: 88, savings: '₹72K', rank: 3 }
                     ].map((item, i) => (
                       <div key={i} className="flex items-center gap-4 p-4 glass rounded-2xl hover:border-primary-green/30 transition-all cursor-pointer">
                          <div className={item.rank === 1 ? "w-12 h-12 bg-orange-400 text-white flex items-center justify-center font-bold rounded-xl" : "w-12 h-12 bg-gray-100 text-gray-500 flex items-center justify-center font-bold rounded-xl"}>
                             #{item.rank}
                          </div>
                          <div className="flex-1">
                             <h4 className="font-bold text-dark-green">{item.village}</h4>
                             <p className="text-xs text-gray-400">Score: {item.score}%</p>
                          </div>
                          <div className="text-right">
                             <p className="text-primary-green font-bold">{item.savings}</p>
                          </div>
                       </div>
                     ))}
                  </div>
               </motion.div>
               <div className="relative">
                  <div className="grid grid-cols-2 gap-6">
                     <div className="glass p-8 rounded-[40px] text-center space-y-4">
                        <Award className="w-12 h-12 text-primary-green mx-auto" />
                        <p className="text-4xl font-bold text-primary-green">A+</p>
                     </div>
                     <div className="glass p-8 rounded-[40px] text-center space-y-4">
                        <TrendingUp className="w-12 h-12 text-blue-500 mx-auto" />
                        <p className="text-4xl font-bold text-blue-500">+42%</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        <DashboardPreview />
        
        <section className="py-24 bg-white">
           <div className="max-w-7xl mx-auto px-6">
             <div className="text-center mb-16">
               <h2 className="text-4xl font-display font-bold text-dark-green mb-4">What Farmers Are Saying</h2>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { name: 'Gopal Deshmukh', village: 'Khamgaon', quote: 'Booking a tractor through GramSetu saved me ₹600 on my first booking.', role: 'Corn Farmer' },
                 { name: 'Savitri Bai', village: 'Pipla', quote: 'The tanker arrives on time now because the route is optimized.', role: 'Dairy Farmer' },
                 { name: 'Rahul Patil', village: 'Nidhal', quote: 'I used the AI assistant to find a mechanic for my pump.', role: 'Vegetable Farmer' }
               ].map((t, idx) => (
                 <motion.div key={idx} whileHover={{ y: -10 }} className="p-10 glass rounded-[48px] relative">
                   <p className="text-lg font-medium text-dark-green italic mb-8">"{t.quote}"</p>
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-primary-green/10 rounded-full" />
                     <div>
                       <h5 className="font-bold text-dark-green">{t.name}</h5>
                       <p className="text-xs text-gray-400">{t.village} • {t.role}</p>
                     </div>
                   </div>
                 </motion.div>
               ))}
             </div>
           </div>
        </section>

        <section className="py-24 max-w-7xl mx-auto px-6 mb-24">
           <div className="bg-dark-green rounded-[60px] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
             <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Ready to transform?</h2>
             <div className="flex flex-wrap justify-center gap-6">
               <button className="px-10 py-5 bg-primary-green text-white font-bold rounded-2xl">Get Started</button>
             </div>
           </div>
        </section>
      </main>

      <Footer />
      <GramMitra />
    </div>
  );
}

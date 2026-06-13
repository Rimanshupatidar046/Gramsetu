import { useState } from 'react';
import { motion } from 'motion/react';
import { Tractor, Droplets, Wrench, Sprout, Truck, Zap, FlaskConical, Shovel, ArrowRight, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import AudioReader from './AudioReader';

const services = [
  { id: 'tractor', name: 'Tractor', icon: Tractor, color: 'bg-green-50 text-green-600', count: 12, price: '₹800/hr' },
  { id: 'tanker', name: 'Water Tanker', icon: Droplets, color: 'bg-blue-50 text-blue-600', count: 5, price: '₹400/trip' },
  { id: 'mechanic', name: 'Mechanic', icon: Wrench, color: 'bg-orange-50 text-orange-600', count: 8, price: '₹200/visit' },
  { id: 'seeds', name: 'Seed Supplier', icon: Sprout, color: 'bg-emerald-50 text-emerald-600', count: 15, price: 'Best Price' },
  { id: 'transport', name: 'Transport', icon: Truck, color: 'bg-purple-50 text-purple-600', count: 7, price: '₹500/trip' },
  { id: 'electrician', name: 'Electrician', icon: Zap, color: 'bg-yellow-50 text-yellow-600', count: 4, price: '₹150/visit' },
  { id: 'fertilizer', name: 'Fertilizer', icon: FlaskConical, color: 'bg-red-50 text-red-600', count: 10, price: 'Delivery' },
  { id: 'harvester', name: 'Harvester', icon: Shovel, color: 'bg-amber-50 text-amber-600', count: 3, price: '₹2500/acre' },
];

export default function ServiceGrid() {
  const [showAll, setShowAll] = useState(false);
  const { t } = useLanguage();

  const visibleServices = showAll ? services : services.slice(0, 6);

  return (
    <section id="services" className="py-32 bg-beige relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-green/5 rounded-full border border-primary-green/10"
            >
              <Sparkles className="text-primary-green" size={14} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-green">Curated Service Ecosystem</span>
            </motion.div>
            <div className="flex items-center gap-4">
              <h2 className="text-4xl md:text-6xl font-display font-black text-dark-green leading-[0.9] tracking-tighter">
                Essential Services, <br />
                <span className="text-primary-green italic serif">Smarter</span> Access.
              </h2>
              {/* Voice Assist Narrative Audio Option next to header */}
              <AudioReader text="Essential Services, Smarter Access. Explore top machinery operators and inputs near you." />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => {
                const el = document.getElementById(service.name.toLowerCase());
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="bg-white p-8 rounded-[2.5rem] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.03)] border border-black/5 flex flex-col justify-between h-full group-hover:shadow-[0_40px_80px_-15px_rgba(31,169,113,0.15)] group-hover:border-primary-green/20 transition-all duration-500 relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-green/[0.02] rounded-full -mr-16 -mt-16 group-hover:bg-primary-green/[0.05] transition-all" />
                
                <div>
                  <div className={cn(
                    "w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl transition-all group-hover:scale-110", 
                    service.color
                  )}>
                    <service.icon size={40} />
                  </div>
                  <h3 className="text-2xl font-black text-dark-green mb-2 group-hover:text-primary-green transition-colors leading-tight">
                    {service.name}
                  </h3>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em] mb-4">
                    {service.count} <span className="text-primary-green">Trusted</span> Providers
                  </p>
                </div>
                
                <div className="mt-8 pt-6 border-t border-black/5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest">Starts at</p>
                    <span className="text-lg font-black text-dark-green">{service.price}</span>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-beige group-hover:bg-primary-green flex items-center justify-center text-dark-green group-hover:text-white transition-all shadow-lg group-hover:-rotate-45">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All - Toggle Expand Control block */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-dark-green font-black rounded-full border-2 border-dark-green/10 shadow-xl hover:shadow-2xl hover:border-primary-green/30 transition-all uppercase tracking-widest text-xs active:scale-95 cursor-pointer"
          >
            {showAll ? (
              <>
                {t('viewLess')} <ChevronUp size={16} className="text-primary-green" />
              </>
            ) : (
              <>
                {t('viewAll')} <ChevronDown size={16} className="text-primary-green animate-bounce" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

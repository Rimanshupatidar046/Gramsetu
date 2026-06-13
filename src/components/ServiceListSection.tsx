import { useState } from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Navigation, Sparkles, MessageSquare } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useStore, ProviderItem } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import ReviewsModal from './ReviewsModal';

interface Provider {
  id: string;
  name: string;
  provider: string;
  rating: number;
  price: string;
  village: string;
  distance: string;
  image: string;
  hp?: string;
  efficiency?: string;
}

interface ServiceSectionProps {
  key?: string;
  title: string;
  icon: any;
  providers: Provider[];
  color: string;
  serviceId?: string;
  totalCount?: number;
}

export default function ServiceListSection({ title, icon: Icon, providers, color, serviceId, totalCount }: ServiceSectionProps) {
  const navigate = useNavigate();
  const { reviews } = useStore();
  const [selectedItem, setSelectedItem] = useState<Provider | null>(null);

  const handleBookNow = (serviceType: string) => {
    navigate(`/book/${serviceType.toLowerCase()}`);
  };

  return (
    <section id={title.toLowerCase()} className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-6 group/title">
            <motion.div 
              whileHover={{ 
                scale: 1.1, 
                rotate: [0, -5, 5, 0],
                transition: { duration: 0.4 }
              }}
              className={cn(
                "w-20 h-20 rounded-[2.5rem] flex items-center justify-center shadow-[0_20px_50px_-10px_rgba(31,169,113,0.3)] relative overflow-hidden", 
                color
              )}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/title:opacity-100 transition-opacity" />
              <Icon size={38} className="relative z-10" />
            </motion.div>
            <div>
              <h2 className="text-5xl font-display font-black text-dark-green tracking-tighter leading-[0.8] mb-2">{title}</h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-green rounded-full animate-pulse" />
                <p className="text-[10px] text-primary-green font-black uppercase tracking-[0.2em]">{providers.length} Premium Providers Active</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary-green/10 text-primary-green rounded-xl border border-primary-green/20">
            <Sparkles size={16} />
            <span className="text-xs font-bold uppercase">AI Recommended</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((item, idx) => {
            const itemReviews = reviews.filter(r => r.productId === item.id);
            const reviewsCount = itemReviews.length;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="bento-card group flex flex-col h-full bg-white"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedItem(item);
                    }}
                    className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg border border-black/5 hover:scale-105 active:scale-95 transition-all cursor-pointer z-10"
                    title="View Reviews"
                  >
                    <Star className="text-orange-400 fill-orange-400" size={13} />
                    <span className="text-xs font-black text-dark-green">{item.rating} ({reviewsCount})</span>
                  </button>
                  <div className="absolute bottom-4 left-4 bg-dark-green text-white px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                     <MapPin size={12} /> {item.distance}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-xl font-extrabold text-dark-green mb-1">{item.name}</h3>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Provided by <span className="text-primary-green">{item.provider}</span></p>
                    
                    {title === "Tractor" && (item.hp || item.efficiency) && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.hp && (
                          <div className="px-2 py-1 bg-beige rounded-lg flex flex-col">
                            <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Power</span>
                            <span className="text-xs font-bold text-dark-green">{item.hp}</span>
                          </div>
                        )}
                        {item.efficiency && (
                          <div className="px-2 py-1 bg-beige rounded-lg flex flex-col">
                            <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Fuel Efficiency</span>
                            <span className="text-xs font-bold text-dark-green">{item.efficiency}</span>
                          </div>
                        )}
                        <button className="ml-auto text-[10px] font-black text-primary-green uppercase border-b border-primary-green/20 hover:border-primary-green transition-all pb-0.5">
                          View Specifications
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="mt-auto space-y-4">
                    <div className="flex items-center justify-between p-4 bg-beige rounded-2xl border border-black/5">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pricing</p>
                        <p className="text-lg font-black text-dark-green">{item.price}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Availability</p>
                        <p className="text-xs font-bold text-primary-green">Immediate</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleBookNow(title)}
                        className="flex-1 py-4 bg-dark-green text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-primary-green transition-all shadow-xl shadow-dark-green/10 active:scale-[0.98] cursor-pointer"
                      >
                        Book Now
                      </button>
                      <button 
                        onClick={() => setSelectedItem(item)}
                        className="px-4 bg-beige text-dark-green rounded-2xl hover:bg-dark-green hover:text-white transition-all border border-black/5 flex items-center justify-center cursor-pointer"
                        title="View Reviews & Feedback"
                      >
                        <MessageSquare size={16} />
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                       <Navigation size={12} /> Serving {item.village} & nearby areas
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {totalCount && totalCount > providers.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => navigate(`/all-items?category=${serviceId}`)}
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-dark-green font-black rounded-full border-2 border-dark-green/10 shadow-xl hover:shadow-2xl hover:border-primary-green/30 transition-all uppercase tracking-widest text-xs active:scale-95 cursor-pointer"
            >
              View All {title}s ({totalCount} Available)
            </button>
          </div>
        )}
      </div>

      <ReviewsModal 
        isOpen={!!selectedItem} 
        onClose={() => setSelectedItem(null)} 
        item={selectedItem as any} 
        category={serviceId || 'tractor'} 
      />
    </section>
  );
}

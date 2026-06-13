import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Tractor, 
  Droplets, 
  Wrench, 
  Sprout, 
  Truck, 
  Zap, 
  FlaskConical, 
  Shovel, 
  Search, 
  SlidersHorizontal, 
  Star, 
  MapPin, 
  ArrowLeft, 
  Navigation, 
  Sparkles,
  ChevronDown,
  MessageSquare
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SERVICES } from '../data/mockData';
import { useStore } from '../store/useStore';
import { useLanguage } from '../contexts/LanguageContext';
import AudioReader from './AudioReader';
import ReviewsModal from './ReviewsModal';

const categoryIcons: Record<string, any> = {
  tractor: Tractor,
  tanker: Droplets,
  mechanic: Wrench,
  seeds: Sprout,
  transport: Truck,
  electrician: Zap,
  fertilizer: FlaskConical,
  harvester: Shovel,
};

export default function AllServices() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useLanguage();
  const { providersList, reviews } = useStore();
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  // Get pre-selected category from URL query parameters (e.g. ?category=tanker)
  const initialCategory = searchParams.get('category') || 'tractor';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  
  // States for search and filter controls
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'price-desc' | 'distance'>('rating');
  const [selectedVillage, setSelectedVillage] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Sync category state with search parameter
  useEffect(() => {
    const categoryQuery = searchParams.get('category');
    if (categoryQuery && SERVICES.some(s => s.id === categoryQuery)) {
      setSelectedCategory(categoryQuery);
    }
  }, [searchParams]);

  const handleCategoryChange = (key: string) => {
    setSelectedCategory(key);
    setSearchParams({ category: key });
    setSearchQuery(''); // Reset search when switching tabs
  };

  const handleBookNow = (serviceId: string) => {
    navigate(`/book/${serviceId}`);
  };

  // Extract all unique villages for filter dropdown
  const currentCategoryProviders = providersList[selectedCategory] || [];
  const villages = ['all', ...Array.from(new Set(currentCategoryProviders.map(p => p.village)))];

  // Helper function to extract numeric pricing (e.g., "₹800/hr" -> 800)
  const getNumericPrice = (priceStr: string) => {
    const matched = priceStr.match(/\d+/);
    return matched ? parseInt(matched[0], 10) : 0;
  };

  // Helper function to extract numeric distance (e.g., "1.2 km" -> 1.2)
  const getNumericDistance = (distanceStr: string) => {
    const parseFloatVal = parseFloat(distanceStr);
    return isNaN(parseFloatVal) ? 999 : parseFloatVal;
  };

  // Filters & Sorting logic
  const filteredAndSortedProviders = currentCategoryProviders
    .filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.provider.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVillage = selectedVillage === 'all' || item.village === selectedVillage;
      return matchesSearch && matchesVillage;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'price-asc') {
        return getNumericPrice(a.price) - getNumericPrice(b.price);
      }
      if (sortBy === 'price-desc') {
        return getNumericPrice(b.price) - getNumericPrice(a.price);
      }
      if (sortBy === 'distance') {
        return getNumericDistance(a.distance) - getNumericDistance(b.distance);
      }
      return 0;
    });

  const activeCategoryName = SERVICES.find(s => s.id === selectedCategory)?.name || selectedCategory;

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-dark-green pt-28 pb-24">
      
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-green/5 blur-3xl rounded-full pointer-events-none -mr-40" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-beige/40 blur-3xl rounded-full pointer-events-none -ml-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Breadcrumb & Header Box */}
        <div className="mb-12">
          <button 
            onClick={() => navigate('/')}
            className="group inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary-green hover:text-dark-green transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-black/5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-[#2F7D32]/10 text-[#2F7D32] rounded-full text-[10px] font-black uppercase tracking-wider">
                  Full Inventory Pool
                </span>
                <Sparkles size={14} className="text-[#2F7D32] animate-spin-pulse" />
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-black text-[#1B3B21] tracking-tight">
                All Available {activeCategoryName}s
              </h1>
              <p className="text-sm text-[#4E5B50] font-medium mt-1 leading-relaxed max-w-2xl">
                Browse through the complete on-demand list of operators, tractor fleets, tankers, and mechanics helper pools centered around your local village zone.
              </p>
            </div>

            {/* Speaking utility */}
            <div className="audio-controller-ignore">
              <AudioReader 
                text={`Showing all ${filteredAndSortedProviders.length} available operators for ${activeCategoryName}. Use search and filters to find the best match.`} 
                size="md"
              />
            </div>
          </div>
        </div>

        {/* Dynamic Category Selector Tabs bar */}
        <div className="mb-12 overflow-x-auto scrollbar-none pb-2">
          <div className="flex gap-4 min-w-max">
            {SERVICES.map((service) => {
              const IconComponent = categoryIcons[service.id] || Tractor;
              const isSelected = selectedCategory === service.id;
              const count = providersList[service.id]?.length || 0;

              return (
                <button
                  key={service.id}
                  onClick={() => handleCategoryChange(service.id)}
                  className={`
                    px-6 py-4 rounded-[1.5rem] font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-all duration-300 border cursor-pointer
                    ${isSelected 
                      ? 'bg-dark-green text-white border-transparent shadow-xl shadow-dark-green/15 scale-102' 
                      : 'bg-white text-gray-500 hover:text-dark-green border-black/5 hover:border-dark-green/20'
                    }
                  `}
                >
                  <IconComponent size={18} className={isSelected ? 'text-primary-green' : 'text-gray-400'} />
                  <span>{service.name}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${isSelected ? 'bg-[#2F7D32] text-white' : 'bg-beige text-dark-green'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search, Filter controls panel */}
        <div className="bg-white p-6 rounded-[2rem] border border-black/5 shadow-2xl shadow-green-950/5 mb-10 space-y-6">
          <div className="flex flex-col lg:flex-row gap-4">
            
            {/* Search Input Box */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text"
                placeholder={`Search for equipment, brands or owner name...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-[#F2F1EC]/40 rounded-xl border border-transparent focus:border-[#2F7D32]/30 focus:bg-white text-xs font-semibold text-dark-green outline-none transition-all placeholder:text-gray-400"
              />
            </div>

            {/* Quick Actions Panel */}
            <div className="flex flex-wrap sm:flex-nowrap gap-4">
              
              {/* Sort selector dropdown */}
              <div className="flex-1 sm:flex-initial relative flex items-center bg-[#F2F1EC]/40 rounded-xl px-4 border border-transparent">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 mr-2">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-black uppercase tracking-widest text-dark-green border-none outline-none pr-6 cursor-pointer"
                >
                  <option value="rating">Best Rated ⭐</option>
                  <option value="price-asc">Price: Low to High 💰</option>
                  <option value="price-desc">Price: High to Low 💲</option>
                  <option value="distance">Distance: Nearest 📍</option>
                </select>
                <ChevronDown size={14} className="absolute right-4 pointer-events-none text-gray-400" />
              </div>

              {/* Village selector dropdown */}
              <div className="flex-1 sm:flex-initial relative flex items-center bg-[#F2F1EC]/40 rounded-xl px-4 border border-transparent">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 mr-2">Village:</span>
                <select
                  value={selectedVillage}
                  onChange={(e) => setSelectedVillage(e.target.value)}
                  className="bg-transparent text-xs font-black uppercase tracking-widest text-dark-green border-none outline-none pr-6 cursor-pointer"
                >
                  <option value="all">All Locations 🗺️</option>
                  {villages.slice(1).map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-4 pointer-events-none text-gray-400" />
              </div>

              {/* Reset Search / Filters */}
              {(searchQuery !== '' || selectedVillage !== 'all' || sortBy !== 'rating') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSortBy('rating');
                    setSelectedVillage('all');
                  }}
                  className="px-6 py-4 text-[10px] font-black uppercase tracking-widest bg-beige hover:bg-[#2F7D32]/5 text-[#2F7D32] rounded-xl cursor-pointer transition-colors"
                >
                  Reset Filtering
                </button>
              )}

            </div>
          </div>
        </div>

        {/* Section Counter Summary */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-xs font-black uppercase tracking-wider text-gray-400">
            Showing <span className="text-primary-green">{filteredAndSortedProviders.length}</span> out of {currentCategoryProviders.length} registered {activeCategoryName} pools
          </p>
        </div>

        {/* Providers items Grid layout */}
        {filteredAndSortedProviders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredAndSortedProviders.map((item, idx) => {
                const itemReviews = reviews.filter(r => r.productId === item.id);
                const reviewsCount = itemReviews.length;
                
                return (
                  <motion.div
                    key={item.id}
                    layoutId={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.3) }}
                    whileHover={{ y: -8 }}
                    className="bento-card bg-white group flex flex-col h-full overflow-hidden"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        referrerPolicy="no-referrer"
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
                      <div className="absolute bottom-4 left-4 bg-dark-green/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 border border-white/10">
                         <MapPin size={12} className="text-primary-green" /> {item.distance}
                      </div>
                    </div>
  
                      {(() => {
                        const itemAsAny = item as any;
                        return (
                          <div className="p-6 flex-1 flex flex-col">
                            <div className="mb-4">
                              <h3 className="text-xl font-extrabold text-dark-green tracking-tight mb-1">
                                {item.name}
                              </h3>
                              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                                Provided by <span className="text-primary-green font-black">{item.provider}</span>
                              </p>
                              
                              {selectedCategory === "tractor" && (itemAsAny.hp || itemAsAny.efficiency) && (
                                <div className="flex flex-wrap gap-2 mb-4">
                                  {itemAsAny.hp && (
                                    <div className="px-3 py-1.5 bg-[#F2F1EC]/70 rounded-xl flex flex-col border border-[#1B3B21]/5">
                                      <span className="text-[8px] font-black text-gray-400 uppercase tracking-tighter">Power</span>
                                      <span className="text-xs font-extrabold text-[#1B3B21]">{itemAsAny.hp}</span>
                                    </div>
                                  )}
                                  {itemAsAny.efficiency && (
                                    <div className="px-3 py-1.5 bg-[#F2F1EC]/70 rounded-xl flex flex-col border border-[#1B3B21]/5">
                                      <span className="text-[8px] font-black text-gray-400 uppercase tracking-tighter">Fuel efficiency</span>
                                      <span className="text-xs font-extrabold text-[#1B3B21]">{itemAsAny.efficiency}</span>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
  
                            <div className="mt-auto space-y-4 pt-4 border-t border-black/5">
                              <div className="flex items-center justify-between p-4 bg-[#F2F1EC]/50 rounded-2xl border border-black/5">
                                <div>
                                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Rate</p>
                                  <p className="text-base font-black text-dark-green">{item.price}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Status</p>
                                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-primary-green tracking-wider">
                                    <span className="w-1.5 h-1.5 bg-primary-green rounded-full animate-ping" />
                                    Immediate
                                  </span>
                                </div>
                              </div>
  
                              <div className="flex gap-2">
                                <button 
                                  onClick={() => handleBookNow(selectedCategory)}
                                  className="flex-1 py-4.5 bg-dark-green hover:bg-[#2F7D32] text-white rounded-[1.25rem] font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-dark-green/10 active:scale-[0.98] cursor-pointer"
                                >
                                  Book Now
                                </button>
                                <button 
                                  onClick={() => setSelectedItem(item)}
                                  className="px-4 bg-beige text-dark-green rounded-[1.25rem] hover:bg-dark-green hover:text-white transition-all border border-black/5 flex items-center justify-center cursor-pointer"
                                  title="View Reviews & Feedback"
                                >
                                  <MessageSquare size={16} />
                                </button>
                              </div>
                              
                              <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-tight">
                                 <Navigation size={12} className="text-primary-green" /> Hub Service Zone: {item.village}
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          /* Empty Search Fallback */
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-white rounded-[2.5rem] border border-black/5 p-8 max-w-lg mx-auto shadow-sm"
          >
            <div className="w-20 h-20 bg-[#2F7D32]/10 rounded-full flex items-center justify-center text-[#2F7D32] mx-auto text-4xl mb-6">
              🔍
            </div>
            <h3 className="text-2xl font-display font-black text-dark-green mb-2">No Matching Services</h3>
            <p className="text-xs text-gray-400 font-bold mb-6">
              We couldn't find any operators or equipment matching "{searchQuery}" in our local database for this category. Try switching the location filter or searching other tabs.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedVillage('all');
                setSortBy('rating');
              }}
              className="px-6 py-3 bg-[#2F7D32] hover:bg-dark-green text-white font-black text-[10px] uppercase tracking-widest rounded-xl transition-colors cursor-pointer"
            >
              Clear All Filtering
            </button>
          </motion.div>
        )}

        {/* Call to action card footer */}
        <div className="mt-20 bg-dark-green text-white rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-green/20 rounded-full blur-3xl pointer-events-none -mr-20 -mb-20" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="px-3 py-1 bg-primary-green/20 border border-primary-green/30 text-primary-green rounded-full text-[9px] font-black uppercase tracking-widest">
                Collective Hauling Benefits
              </span>
              <h2 className="text-3xl font-display font-black">Couldn't find what you need?</h2>
              <p className="text-xs text-gray-200 font-bold max-w-xl leading-relaxed">
                Add a custom request on the dashboard! Our unique AI pooling technology automatically monitors similar requirements in neighboring villages to match operators and guarantee bulk pricing.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button 
                onClick={() => navigate('/farmer-dashboard')}
                className="px-8 py-4.5 bg-primary-green hover:bg-white hover:text-dark-green text-white font-black text-xs uppercase tracking-widest rounded-[1.25rem] transition-colors cursor-pointer shadow-xl shadow-black/10 active:scale-[0.98]"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>

      </div>

      <ReviewsModal 
        isOpen={!!selectedItem} 
        onClose={() => setSelectedItem(null)} 
        item={selectedItem} 
        category={selectedCategory} 
      />
    </div>
  );
}

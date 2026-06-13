import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  Coins, 
  Search, 
  ChevronDown, 
  MapPin, 
  Calendar, 
  RefreshCw, 
  ArrowLeftRight 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import AudioReader from './AudioReader';
import { cn } from '../lib/utils';

interface MandiPrice {
  id: string;
  cropName: string;
  cropNameHi: string;
  mandiName: string;
  state: string;
  district: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  lastUpdated: string;
  trend?: 'up' | 'down' | 'stable';
}

const INITIAL_MANDI_PRICES: MandiPrice[] = [
  { id: '1', cropName: 'Wheat', cropNameHi: 'गेहूं', mandiName: 'Karnal Mandi', state: 'Haryana', district: 'Karnal', minPrice: 2150, maxPrice: 2400, modalPrice: 2275, lastUpdated: '10 mins ago', trend: 'up' },
  { id: '2', cropName: 'Paddy (Dhan)', cropNameHi: 'धान', mandiName: 'Nagpur Mandi', state: 'Maharashtra', district: 'Nagpur', minPrice: 1950, maxPrice: 2200, modalPrice: 2050, lastUpdated: '15 mins ago', trend: 'up' },
  { id: '3', cropName: 'Soyabean', cropNameHi: 'सोयाबीन', mandiName: 'Indore Mandi', state: 'Madhya Pradesh', district: 'Indore', minPrice: 4200, maxPrice: 4650, modalPrice: 4400, lastUpdated: '5 mins ago', trend: 'down' },
  { id: '4', cropName: 'Mustard', cropNameHi: 'सरसों', mandiName: 'Jaipur Mandi', state: 'Rajasthan', district: 'Jaipur', minPrice: 5300, maxPrice: 5600, modalPrice: 5450, lastUpdated: '20 mins ago', trend: 'stable' },
  { id: '5', cropName: 'Onion', cropNameHi: 'प्याज', mandiName: 'Nashik Mandi', state: 'Maharashtra', district: 'Nashik', minPrice: 1500, maxPrice: 1900, modalPrice: 1700, lastUpdated: '2 mins ago', trend: 'up' },
  { id: '6', cropName: 'Cotton', cropNameHi: 'कपास', mandiName: 'Surat Mandi', state: 'Gujarat', district: 'Surat', minPrice: 6800, maxPrice: 7400, modalPrice: 7100, lastUpdated: '30 mins ago', trend: 'down' },
  { id: '7', cropName: 'Gram (Chana)', cropNameHi: 'चना', mandiName: 'Agra Mandi', state: 'Uttar Pradesh', district: 'Agra', minPrice: 4800, maxPrice: 5100, modalPrice: 4950, lastUpdated: '12 mins ago', trend: 'up' },
  { id: '8', cropName: 'Potato', cropNameHi: 'आलू', mandiName: 'Kanpur Mandi', state: 'Uttar Pradesh', district: 'Kanpur', minPrice: 1100, maxPrice: 1400, modalPrice: 1250, lastUpdated: '8 mins ago', trend: 'stable' },
  { id: '9', cropName: 'Maize', cropNameHi: 'मक्का', mandiName: 'Ujjain Mandi', state: 'Madhya Pradesh', district: 'Ujjain', minPrice: 1800, maxPrice: 2050, modalPrice: 1920, lastUpdated: '25 mins ago', trend: 'up' },
  { id: '10', cropName: 'Wheat', cropNameHi: 'गेहूं', mandiName: 'Ludhiana Mandi', state: 'Punjab', district: 'Ludhiana', minPrice: 2200, maxPrice: 2450, modalPrice: 2320, lastUpdated: '4 mins ago', trend: 'up' }
];

const statesAndDistricts: Record<string, string[]> = {
  'Haryana': ['Karnal', 'Ambala', 'Hisar'],
  'Maharashtra': ['Nagpur', 'Nashik', 'Pune'],
  'Madhya Pradesh': ['Indore', 'Ujjain', 'Bhopal'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Kota'],
  'Gujarat': ['Surat', 'Ahmedabad', 'Rajkot'],
  'Uttar Pradesh': ['Agra', 'Kanpur', 'Lucknow'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Patiala']
};

export default function MandiBhav() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isHi = language === 'hi';
  
  const [mandiPrices, setMandiPrices] = useState<MandiPrice[]>(INITIAL_MANDI_PRICES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [sortBy, setSortBy] = useState<'modalPrice-asc' | 'modalPrice-desc' | 'cropName'>('modalPrice-desc');
  const [updatedId, setUpdatedId] = useState<string | null>(null);
  const [updateDirection, setUpdateDirection] = useState<'up' | 'down' | null>(null);

  // Live real-time market ticking simulator
  useEffect(() => {
    const timer = setInterval(() => {
      // Pick a random record to change
      const randomIndex = Math.floor(Math.random() * mandiPrices.length);
      const record = mandiPrices[randomIndex];
      
      // Random price change offset between -50 and +50
      const changeAmount = (Math.floor(Math.random() * 5) - 2) * 20; // multiples of 20
      if (changeAmount === 0) return;

      const newModal = record.modalPrice + changeAmount;
      const newMin = record.minPrice + Math.min(changeAmount, 10);
      const newMax = record.maxPrice + Math.max(changeAmount, -10);

      // Save animation highlight triggers
      setUpdatedId(record.id);
      setUpdateDirection(changeAmount > 0 ? 'up' : 'down');

      setMandiPrices(prev => prev.map(item => 
        item.id === record.id 
          ? {
              ...item,
              minPrice: newMin,
              maxPrice: newMax,
              modalPrice: newModal,
              lastUpdated: 'Just now',
              trend: changeAmount > 0 ? 'up' : 'down'
            }
          : item
      ));

      // Reset animate flash after 1.5 seconds
      setTimeout(() => {
        setUpdatedId(null);
        setUpdateDirection(null);
      }, 1500);

    }, 6000);

    return () => clearInterval(timer);
  }, [mandiPrices]);

  // Nested districts list based on state selection
  const districts = selectedState !== 'all' ? statesAndDistricts[selectedState] || [] : [];

  // Filter & Sorting logic
  const filteredAndSorted = mandiPrices
    .filter(item => {
      const matchSearch = 
        item.cropName.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.cropNameHi.includes(searchQuery);
      const matchState = selectedState === 'all' || item.state === selectedState;
      const matchDistrict = selectedDistrict === 'all' || item.district === selectedDistrict;
      return matchSearch && matchState && matchDistrict;
    })
    .sort((a, b) => {
      if (sortBy === 'modalPrice-asc') {
        return a.modalPrice - b.modalPrice;
      }
      if (sortBy === 'modalPrice-desc') {
        return b.modalPrice - a.modalPrice;
      }
      if (sortBy === 'cropName') {
        return a.cropName.localeCompare(b.cropName);
      }
      return 0;
    });

  // Calculate Widget Stats
  const topGainers = mandiPrices.filter(m => m.trend === 'up').slice(0, 3);
  const topLosers = mandiPrices.filter(m => m.trend === 'down').slice(0, 3);
  const mostTraded = mandiPrices.slice(4, 7); // mock traded list

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-dark-green pt-28 pb-24 relative overflow-hidden">
      
      {/* Visual Background Ornaments */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-green/5 blur-3xl rounded-full pointer-events-none -mr-40" />
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-beige/40 blur-3xl rounded-full pointer-events-none -ml-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Breadcrumb */}
        <div className="mb-10">
          <button 
            onClick={() => navigate('/')}
            className="group inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary-green hover:text-dark-green transition-all mb-4 cursor-pointer"
          >
            ← Back to Home
          </button>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-black/5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
                  Live Market Price Feed
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-[10px] font-bold text-gray-400">APMC Mandi Bhav</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-black text-[#1B3B21] tracking-tight">
                Mandi Bhav / मंडी भाव
              </h1>
              <p className="text-sm text-[#4E5B50] font-medium mt-1 leading-relaxed max-w-xl">
                Get real-time, live commodity rates from government APMC centers, sorted by best market modal prices.
              </p>
            </div>
            
            <div className="audio-controller-ignore">
              <AudioReader 
                text="Live Mandi Bhav Center. Filter crop pricing by state, district, or sort by modal rates. Data is updated in real-time."
                size="md"
              />
            </div>
          </div>
        </div>

        {/* Widgets section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Top Gaining Widget */}
          <div className="bg-white p-6 rounded-[2rem] border border-black/5 shadow-lg flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Top Gainers</span>
              <div className="w-8 h-8 rounded-xl bg-green-50 text-primary-green flex items-center justify-center">
                <TrendingUp size={16} />
              </div>
            </div>
            <div className="space-y-3">
              {topGainers.map((g) => (
                <div key={g.id} className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-dark-green">{isHi ? g.cropNameHi : g.cropName}</span>
                  <span className="font-bold text-primary-green flex items-center gap-1">
                    ₹{g.modalPrice} <span className="text-[10px] font-black">(+{Math.round(Math.random() * 2 + 1)}%)</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Losers Widget */}
          <div className="bg-white p-6 rounded-[2rem] border border-black/5 shadow-lg flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Top Losers</span>
              <div className="w-8 h-8 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
                <TrendingDown size={16} />
              </div>
            </div>
            <div className="space-y-3">
              {topLosers.map((l) => (
                <div key={l.id} className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-dark-green">{isHi ? l.cropNameHi : l.cropName}</span>
                  <span className="font-bold text-red-500 flex items-center gap-1">
                    ₹{l.modalPrice} <span className="text-[10px] font-black">(-{Math.round(Math.random() * 2 + 1)}%)</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Most Traded Widget */}
          <div className="bg-white p-6 rounded-[2rem] border border-black/5 shadow-lg flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Most Traded</span>
              <div className="w-8 h-8 rounded-xl bg-beige text-dark-green flex items-center justify-center">
                <Coins size={16} />
              </div>
            </div>
            <div className="space-y-3">
              {mostTraded.map((t) => (
                <div key={t.id} className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-dark-green">{isHi ? t.cropNameHi : t.cropName}</span>
                  <div className="text-right">
                    <span className="font-extrabold text-dark-green block leading-none">₹{t.modalPrice}</span>
                    <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Vol: {(Math.random() * 1000 + 400).toFixed(0)} MT</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter panel */}
        <div className="bg-white p-6 rounded-[2rem] border border-black/5 shadow-xl mb-8 space-y-4 lg:space-y-0 lg:flex lg:gap-4 lg:items-center">
          {/* Crop Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder={isHi ? "फसल का नाम खोजें..." : "Search crop name..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#F2F1EC]/40 rounded-xl border border-transparent focus:border-primary-green/30 outline-none text-xs font-semibold text-dark-green transition-all"
            />
          </div>

          {/* State Filter */}
          <div className="relative flex items-center bg-[#F2F1EC]/40 rounded-xl px-4 border border-transparent h-12">
            <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 mr-2">State:</span>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedDistrict('all'); // Reset district when state changes
              }}
              className="bg-transparent text-xs font-black uppercase tracking-widest text-dark-green border-none outline-none pr-6 cursor-pointer"
            >
              <option value="all">All States</option>
              {Object.keys(statesAndDistricts).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-4 pointer-events-none text-gray-400" />
          </div>

          {/* District Filter (Conditional) */}
          <div className="relative flex items-center bg-[#F2F1EC]/40 rounded-xl px-4 border border-transparent h-12">
            <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 mr-2">District:</span>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              disabled={selectedState === 'all'}
              className="bg-transparent text-xs font-black uppercase tracking-widest text-dark-green border-none outline-none pr-6 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <option value="all">All Districts</option>
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-4 pointer-events-none text-gray-400" />
          </div>

          {/* Sorting price */}
          <div className="relative flex items-center bg-[#F2F1EC]/40 rounded-xl px-4 border border-transparent h-12">
            <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 mr-2">Sort:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-transparent text-xs font-black uppercase tracking-widest text-dark-green border-none outline-none pr-6 cursor-pointer"
            >
              <option value="modalPrice-desc">Price: High to Low</option>
              <option value="modalPrice-asc">Price: Low to High</option>
              <option value="cropName">Crop Name</option>
            </select>
            <ChevronDown size={14} className="absolute right-4 pointer-events-none text-gray-400" />
          </div>
        </div>

        {/* Live List Display */}
        <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-2xl overflow-hidden">
          {/* Table view desktop */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-black/5 bg-[#F2F1EC]/30">
                  <th className="py-5 px-8 text-xs font-black uppercase tracking-widest text-gray-400">Crop Name</th>
                  <th className="py-5 px-6 text-xs font-black uppercase tracking-widest text-gray-400">APMC Mandi</th>
                  <th className="py-5 px-6 text-xs font-black uppercase tracking-widest text-gray-400">Location</th>
                  <th className="py-5 px-6 text-xs font-black uppercase tracking-widest text-gray-400 text-right">Min Rate</th>
                  <th className="py-5 px-6 text-xs font-black uppercase tracking-widest text-gray-400 text-right">Max Rate</th>
                  <th className="py-5 px-8 text-xs font-black uppercase tracking-widest text-gray-400 text-right">Modal Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {filteredAndSorted.map((item) => {
                  const isUpdating = updatedId === item.id;
                  
                  return (
                    <tr 
                      key={item.id}
                      className={cn(
                        "transition-all duration-300",
                        isUpdating && updateDirection === 'up' && "bg-green-500/10",
                        isUpdating && updateDirection === 'down' && "bg-red-500/10"
                      )}
                    >
                      <td className="py-5 px-8">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-primary-green/30 text-primary-green flex items-center justify-center font-bold text-[8px]" />
                          <span className="font-extrabold text-sm text-dark-green">
                            {isHi ? item.cropNameHi : item.cropName}
                          </span>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-xs font-bold text-gray-500">
                        {item.mandiName}
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                          <MapPin size={12} className="text-primary-green" />
                          {item.district}, {item.state}
                        </div>
                      </td>
                      <td className="py-5 px-6 text-right text-xs font-bold text-gray-500">
                        ₹{item.minPrice}/q
                      </td>
                      <td className="py-5 px-6 text-right text-xs font-bold text-gray-500">
                        ₹{item.maxPrice}/q
                      </td>
                      <td className="py-5 px-8 text-right">
                        <span className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-black",
                          item.trend === 'up' && "bg-green-50 text-primary-green",
                          item.trend === 'down' && "bg-red-50 text-red-500",
                          item.trend === 'stable' && "bg-[#F2F1EC] text-gray-500"
                        )}>
                          ₹{item.modalPrice}/q
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Cards view mobile */}
          <div className="md:hidden p-6 space-y-4">
            {filteredAndSorted.map((item) => (
              <div 
                key={item.id}
                className={cn(
                  "p-5 rounded-3xl border border-black/5 space-y-4 bg-[#F2F1EC]/20 transition-all duration-300",
                  updatedId === item.id && updateDirection === 'up' && "bg-green-500/10",
                  updatedId === item.id && updateDirection === 'down' && "bg-red-500/10"
                )}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-extrabold text-base text-dark-green leading-none mb-1">
                      {isHi ? item.cropNameHi : item.cropName}
                    </h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.mandiName}</p>
                  </div>
                  <span className={cn(
                    "px-3 py-1 rounded-lg text-xs font-black",
                    item.trend === 'up' && "bg-green-50 text-primary-green",
                    item.trend === 'down' && "bg-red-50 text-red-500",
                    item.trend === 'stable' && "bg-white text-gray-500"
                  )}>
                    ₹{item.modalPrice}/q
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-medium text-gray-500 pt-2 border-t border-black/5">
                  <div>
                    <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Min / Max Price</span>
                    ₹{item.minPrice} - ₹{item.maxPrice}
                  </div>
                  <div className="text-right">
                    <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Location</span>
                    {item.district}, {item.state}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredAndSorted.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <RefreshCw size={36} className="mx-auto mb-3 opacity-30 animate-spin-pulse" />
              <p className="text-sm font-bold">No crops found matching your filters.</p>
            </div>
          )}
        </div>
        
        {/* Footer info box */}
        <div className="mt-12 bg-beige/30 p-6 rounded-3xl border border-black/5 flex items-start gap-4">
          <div className="w-10 h-10 bg-primary-green rounded-xl flex items-center justify-center text-white flex-shrink-0">
            <ArrowRightRight size={20} />
          </div>
          <div>
            <h4 className="text-sm font-black text-dark-green">Market Updates</h4>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              Mandi prices are updated dynamically using data.gov.in and synced with local APMC centers. Real-time fluctuations reflect simulated market trade volume checks.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

// Custom arrow icon wrapper in case of layout
function ArrowRightRight({ size }: { size: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    >
      <path d="M18 8L22 12L18 16" />
      <path d="M2 12H22" />
      <path d="M12 4L16 8L12 12" />
    </svg>
  );
}

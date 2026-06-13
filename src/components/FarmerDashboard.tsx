import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trash2, 
  Clock, 
  CheckCircle2, 
  Users as UsersIcon, 
  Plus, 
  LayoutDashboard, 
  Truck,
  Tractor,
  IndianRupee,
  Zap,
  Sparkles,
  Wrench,
  ArrowLeft,
  Briefcase,
  Mic
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '@/src/lib/utils';
import ProviderFleetManager from './ProviderFleetManager';
import ProviderEarnings from './ProviderEarnings';
import ProviderAvailability from './ProviderAvailability';
import ProviderProfile from './ProviderProfile';
import { useNotifications } from '../hooks/useNotifications';
import { useLanguage } from '../contexts/LanguageContext';
import AudioReader from './AudioReader';

export default function FarmerDashboard({ initialTab = 'farmer' }: { initialTab?: 'farmer' | 'provider' }) {
  const { requests, removeRequest, user: storeUser, addRequest } = useStore();
  const { sendNotification } = useNotifications();
  const { t } = useLanguage();
  
  const [unveiled, setUnveiled] = useState(false);
  const [activeTab, setActiveTab] = useState<'farmer' | 'provider'>(initialTab);
  const [providerSubTab, setProviderSubTab] = useState<'profile' | 'fleet' | 'earnings' | 'availability'>('profile');
  const [isAddingBooking, setIsAddingBooking] = useState(false);

  const handleAddBooking = async (type: string) => {
    const newRequest = {
      id: Math.random().toString(36).substring(7),
      type,
      village: storeUser?.village || 'Unknown',
      status: 'pending' as const,
      timestamp: Date.now(),
    };
    addRequest(newRequest);
    setIsAddingBooking(false);

    if (storeUser?.id) {
      await sendNotification({
        userId: storeUser.id,
        title: 'Request Published',
        message: `Your ${type} request is now live. Other farmers in ${storeUser.village || 'your village'} are being notified for grouping.`,
        type: 'info'
      });
    }
  };

  return (
    <section id="my-dashboard" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {!unveiled ? (
          /* Initial Collapsed Visual Portal Selector */
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 bg-beige/50 border border-black/5 rounded-full text-xs font-black uppercase text-[#1fa971] tracking-widest">
              <Zap size={12} /> Live Workspaces
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-dark-green tracking-tight mb-4">
              {t('sectionTitle', 'dashboard')}
            </h2>
            <p className="text-sm text-gray-400 font-bold mb-12 max-w-2xl mx-auto leading-relaxed">
              {t('sectionDesc', 'dashboard')}
            </p>

            <div 
              className="grid gap-8 justify-center"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 380px), 1fr))' }}
            >
              {/* Farmer Workspace Card */}
              <div 
                onClick={() => {
                  setActiveTab('farmer');
                  setUnveiled(true);
                }}
                className="group p-8 bg-beige/10 hover:bg-primary-green/[0.03] rounded-[2.5rem] border border-dark-green/5 hover:border-[#1fa971] transition-all duration-500 text-left flex flex-col justify-between cursor-pointer shadow-sm relative overflow-hidden min-h-[380px]"
              >
                <div className="absolute top-0 right-0 w-36 h-36 bg-primary-green opacity-5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-all duration-1000" />
                
                <div>
                  <div className="flex items-center justify-between mb-8 relative z-10">
                    <div className="w-14 h-14 bg-primary-green/10 text-primary-green rounded-2xl flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform duration-500">
                      🌾
                    </div>
                    {/* Inline line speech narrator helper option */}
                    <div className="audio-controller-ignore">
                      <AudioReader size="sm" text={`${t('farmerTitle', 'dashboard')}. ${t('farmerSub', 'dashboard')}`} />
                    </div>
                  </div>

                  <h3 className="text-2xl font-display font-black text-dark-green group-hover:text-primary-green transition-colors">
                    {t('farmerTitle', 'dashboard')}
                  </h3>
                  <p className="text-xs text-gray-400 font-semibold mt-3 leading-relaxed border-b border-black/5 pb-4">
                    {t('farmerSub', 'dashboard')}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs font-bold text-gray-500">
                    <li className="flex items-center gap-2">🟢 {t('activeReqs', 'dashboard')}</li>
                    <li className="flex items-center gap-2">🟢 {t('openSoil', 'dashboard')}</li>
                    <li className="flex items-center gap-2">🟢 {t('openCoop', 'dashboard')}</li>
                  </ul>
                </div>

                <div className="w-full mt-8 py-4 bg-[#1fa971] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-dark-green transition-colors duration-300 relative z-10 text-center">
                  {t('unveilFarmer', 'dashboard')}
                </div>
              </div>

              {/* Provider Workspace Card */}
              <div 
                onClick={() => {
                  setActiveTab('provider');
                  setUnveiled(true);
                }}
                className="group p-8 bg-beige/10 hover:bg-dark-green/[0.03] rounded-[2.5rem] border border-dark-green/5 hover:border-dark-green transition-all duration-500 text-left flex flex-col justify-between cursor-pointer shadow-sm relative overflow-hidden min-h-[380px]"
              >
                <div className="absolute top-0 right-0 w-36 h-36 bg-dark-green opacity-5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-all duration-1000" />

                <div>
                  <div className="flex items-center justify-between mb-8 relative z-10">
                    <div className="w-14 h-14 bg-dark-green/10 text-dark-green rounded-2xl flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform duration-500">
                      🚜
                    </div>
                    {/* Inline line speech narrator helper option */}
                    <div className="audio-controller-ignore">
                      <AudioReader size="sm" text={`${t('providerTitle', 'dashboard')}. ${t('providerSub', 'dashboard')}`} />
                    </div>
                  </div>

                  <h3 className="text-2xl font-display font-black text-dark-green group-hover:text-dark-green transition-colors">
                    {t('providerTitle', 'dashboard')}
                  </h3>
                  <p className="text-xs text-gray-400 font-semibold mt-3 leading-relaxed border-b border-black/5 pb-4">
                    {t('providerSub', 'dashboard')}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs font-bold text-gray-500">
                    <li className="flex items-center gap-2">🔵 {t('openRoute', 'dashboard')}</li>
                    <li className="flex items-center gap-2">🔵 {t('openFleet', 'dashboard')}</li>
                  </ul>
                </div>

                <div className="w-full mt-8 py-4 bg-dark-green text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#1fa971] transition-colors duration-300 relative z-10 text-center">
                  {t('unveilProvider', 'dashboard')}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Unveiled Full Workspaces Content */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Dashboard Controls: Back button & Tab Switcher */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-black/5 pb-8">
              <button
                onClick={() => setUnveiled(false)}
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#1fa971] hover:text-dark-green cursor-pointer transition-colors"
              >
                <ArrowLeft size={16} /> Back to Portal Switcher
              </button>

              <div className="flex p-1 bg-beige rounded-2xl border border-black/5 shadow-inner self-center md:self-auto">
                <button
                  onClick={() => setActiveTab('farmer')}
                  className={cn(
                    "px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-3",
                    activeTab === 'farmer' ? "bg-white text-dark-green shadow-sm" : "text-gray-400 hover:text-dark-green"
                  )}
                >
                  <LayoutDashboard size={16} /> Farmer View
                </button>
                <button
                  onClick={() => setActiveTab('provider')}
                  className={cn(
                    "px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-3",
                    activeTab === 'provider' ? "bg-white text-dark-green shadow-sm" : "text-gray-400 hover:text-dark-green"
                  )}
                >
                  <Truck size={16} /> Provider View
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Dashboard Sidebar Stats */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bento-card p-8 bg-dark-green text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-green opacity-20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <IndianRupee size={20} className="text-primary-green" />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Smart Savings</p>
                </div>
                <h3 className="text-5xl font-black mb-1">₹{requests.length * 450}</h3>
                <p className="text-xs font-bold text-primary-green uppercase tracking-widest">+12% from last month</p>
                
                <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-1">Active Jobs</p>
                    <p className="text-3xl font-black">{requests.filter(r => r.status !== 'completed').length}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-1">Impact</p>
                    <div className="flex items-center gap-2">
                       <Zap size={14} className="text-orange-500" />
                       <p className="text-xl font-black">HIGH</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Recommendation Widget */}
            <div className="bento-card p-8 bg-beige/30 border border-dark-green/5 relative overflow-hidden">
               <div className="flex items-center gap-2 text-primary-green font-black uppercase tracking-[0.2em] text-[10px] mb-4">
                 <Sparkles size={14} /> AI Recommendation
               </div>
               <p className="font-bold text-dark-green text-sm leading-tight mb-6">
                 Demand in Pipla Village is high this Sunday. Grouping now could save you an additional ₹400.
               </p>
               <button className="w-full py-4 bg-white rounded-2xl text-[10px] font-black uppercase tracking-widest border border-black/5 shadow-sm hover:bg-dark-green hover:text-white transition-all">
                 Apply Optimization
               </button>
            </div>

            {/* Live activity feed */}
            <div className="space-y-4">
               <p className="px-1 text-[10px] font-black text-gray-400 uppercase tracking-widest">Village Activity</p>
               <div className="space-y-3">
                 {[
                   { user: 'Babu Rao', action: 'booked Tractor', time: '2m ago', icon: '🚜' },
                   { user: 'Sanjay D.', action: 'saved ₹800', time: '15m ago', icon: '💰' },
                   { user: 'Pipla', action: 'Connected', time: '1h ago', icon: '🤝' },
                 ].map((activity, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, x: -10 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     className="flex items-center gap-4 p-4 bg-white rounded-[1.5rem] border border-black/[0.03] shadow-sm hover:shadow-md transition-shadow"
                   >
                     <div className="w-10 h-10 bg-beige rounded-xl flex items-center justify-center text-xl">
                       {activity.icon}
                     </div>
                     <div className="flex-1">
                       <p className="text-[11px] font-bold text-dark-green leading-none">
                         <span className="font-black">{activity.user}</span> {activity.action}
                       </p>
                       <p className="text-[9px] text-gray-400 font-medium uppercase tracking-tighter mt-1">{activity.time}</p>
                     </div>
                   </motion.div>
                 ))}
               </div>
            </div>

            <div 
              onClick={() => setIsAddingBooking(!isAddingBooking)}
              className={cn(
                "bento-card p-6 border-dashed border-2 transition-all flex items-center justify-center min-h-[120px] group cursor-pointer",
                isAddingBooking ? "bg-primary-green/5 border-primary-green" : "bg-beige/30 border-dark-green/10 hover:border-primary-green"
              )}
            >
               <div className="text-center">
                 <motion.div 
                   animate={{ rotate: isAddingBooking ? 45 : 0 }}
                   className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform"
                 >
                   <Plus className="text-primary-green" size={20} />
                 </motion.div>
                 <p className="text-xs font-bold text-dark-green uppercase">
                   {isAddingBooking ? "Cancel Request" : "New Request"}
                 </p>
               </div>
            </div>

            <AnimatePresence>
              {isAddingBooking && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white p-6 rounded-[2rem] border border-black/5 shadow-xl space-y-4">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Select Service Type</p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'tractor', label: 'Tractor', icon: '🚜' },
                        { id: 'tanker', label: 'Tanker', icon: '🚰' },
                        { id: 'harvester', label: 'Harvester', icon: '🛠️' },
                        { id: 'trolley', label: 'Trolley', icon: '🚚' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => handleAddBooking(item.id)}
                          className="p-4 bg-beige/50 rounded-2xl border border-black/5 hover:border-primary-green hover:bg-primary-green/5 transition-all text-center group"
                        >
                          <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{item.icon}</div>
                          <p className="text-[10px] font-black text-dark-green uppercase tracking-widest">{item.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Main Dashboard Content */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {activeTab === 'farmer' ? (
                <motion.div
                  key="farmer-view"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  {/* Farmer Tasks Bento Grid */}
                  <div className="mb-12">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Dedicated Agronomy, Coop, Job & Voice Portals</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <Link to="/farmer/soil-advisor" className="p-6 bg-beige/30 hover:bg-[#1fa971]/5 border border-dark-green/5 hover:border-[#1fa971] rounded-3xl transition-all group relative overflow-hidden flex flex-col justify-between">
                        <div>
                          <div className="w-10 h-10 bg-[#1fa971]/10 rounded-xl flex items-center justify-center text-[#1fa971] mb-4 group-hover:scale-110 transition-transform">
                            <Sparkles size={18} />
                          </div>
                          <h4 className="text-base font-black text-dark-green group-hover:text-primary-green transition-colors">Soil Health & Crop Advisor →</h4>
                          <p className="text-xs text-gray-400 font-bold mt-1 leading-relaxed">Calibrate Nitrogen, Potassium, pH levels to calculate suitable crop match recommendations.</p>
                        </div>
                        <span className="text-[10px] font-black text-primary-green uppercase tracking-widest mt-6">Open Diagnostic Lab</span>
                      </Link>

                      <Link to="/farmer/coop-buying" className="p-6 bg-beige/30 hover:bg-dark-green/5 border border-dark-green/5 hover:border-dark-green rounded-3xl transition-all group relative overflow-hidden flex flex-col justify-between">
                        <div>
                          <div className="w-10 h-10 bg-dark-green/10 rounded-xl flex items-center justify-center text-dark-green mb-4 group-hover:scale-110 transition-transform">
                            <UsersIcon size={18} />
                          </div>
                          <h4 className="text-base font-black text-dark-green group-hover:text-dark-green transition-colors">Cooperative Ordering Hub →</h4>
                          <p className="text-xs text-gray-400 font-bold mt-1 leading-relaxed">Join forces with Khamgaon, Pipla or Nidhal villagers to purchase high-quality seed mixes at bulk rates.</p>
                        </div>
                        <span className="text-[10px] font-black text-dark-green uppercase tracking-widest mt-6">Open Cooperative Pool</span>
                      </Link>

                      <Link to="/find-jobs" className="p-6 bg-beige/30 hover:bg-[#1fa971]/5 border border-dark-green/5 hover:border-[#1fa971] rounded-3xl transition-all group relative overflow-hidden flex flex-col justify-between">
                        <div>
                          <div className="w-10 h-10 bg-[#1fa971]/10 rounded-xl flex items-center justify-center text-[#1fa971] mb-4 group-hover:scale-110 transition-transform">
                            <Briefcase size={18} />
                          </div>
                          <h4 className="text-base font-black text-dark-green group-hover:text-primary-green transition-colors">Find Local Jobs / नौकरियाँ →</h4>
                          <p className="text-xs text-gray-400 font-bold mt-1 leading-relaxed">Search for agricultural, driving, mechanical, and farm helper jobs nearby with local verification.</p>
                        </div>
                        <span className="text-[10px] font-black text-primary-green uppercase tracking-widest mt-6">Browse Job Openings</span>
                      </Link>

                      <Link to="/voice-assistant" className="p-6 bg-beige/30 hover:bg-[#1fa971]/5 border border-dark-green/5 hover:border-[#1fa971] rounded-3xl transition-all group relative overflow-hidden flex flex-col justify-between">
                        <div>
                          <div className="w-10 h-10 bg-[#1fa971]/10 rounded-xl flex items-center justify-center text-[#1fa971] mb-4 group-hover:scale-110 transition-transform">
                            <Mic size={18} />
                          </div>
                          <h4 className="text-base font-black text-dark-green group-hover:text-primary-green transition-colors">AI Voice Assistant / आवाज़ सहायक →</h4>
                          <p className="text-xs text-gray-400 font-bold mt-1 leading-relaxed">Talk to our local AI assistant to find jobs, check government schemes, or get farming help in your language.</p>
                        </div>
                        <span className="text-[10px] font-black text-primary-green uppercase tracking-widest mt-6">Open Voice Assistant</span>
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-display font-black text-dark-green">My Active Requests</h2>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                      {requests.length} total entries
                    </div>
                  </div>

                  {requests.length === 0 ? (
                    <div className="bg-beige/20 rounded-[2.5rem] p-12 text-center border border-dashed border-dark-green/10">
                      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <Clock className="text-gray-300" size={32} />
                      </div>
                      <h4 className="text-xl font-bold text-dark-green mb-2">No active service requests</h4>
                      <p className="text-sm text-gray-500 max-w-xs mx-auto">Start by browsing services below and booking a provider near you.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <AnimatePresence mode="popLayout">
                        {requests.map((request) => (
                          <motion.div
                            key={request.id}
                            layout
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bento-card p-6 bg-white flex items-center justify-between group"
                          >
                            <div className="flex items-center gap-6">
                              <div className={cn(
                                "w-14 h-14 rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-black/5",
                                request.status === 'pending' ? 'bg-orange-50 text-orange-500' : 
                                request.status === 'grouped' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'
                              )}>
                                {request.type === 'tractor' ? '🚜' : 
                                 request.type === 'tanker' ? '🚰' : 
                                 request.type === 'harvester' ? '🛠️' : 
                                 request.type === 'trolley' ? '🚚' : '📦'}
                              </div>
                              <div>
                                <h4 className="text-lg font-black text-dark-green capitalize">{request.type} Service</h4>
                                <div className="flex items-center gap-4 mt-1">
                                  <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase">
                                    <Clock size={10} /> {new Date(request.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </span>
                                  <span className={cn(
                                    "px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest",
                                    request.status === 'pending' ? 'bg-orange-100 text-orange-600' : 
                                    request.status === 'grouped' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                                  )}>
                                    {request.status}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-4">
                              {request.status === 'grouped' && (
                                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-primary-green/5 text-primary-green rounded-xl border border-primary-green/10">
                                  <UsersIcon size={14} />
                                  <span className="text-[10px] font-bold">5 Members Grouped</span>
                                </div>
                              )}
                              <button 
                                onClick={() => removeRequest(request.id)}
                                className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                              >
                                <Trash2 size={20} />
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="provider-view"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <div>
                      <h2 className="text-4xl font-display font-black text-dark-green tracking-tight leading-none">Provider Profile</h2>
                      <p className="text-gray-400 font-medium mt-2">Manage your personal details, fleet, and earnings.</p>
                    </div>
                    
                    {/* Sub-Navigation */}
                    <div className="flex p-1.5 bg-white rounded-2xl border border-black/5 shadow-inner">
                      {[
                        { id: 'profile', label: 'Profile', icon: UsersIcon },
                        { id: 'fleet', label: 'My Fleet', icon: Tractor },
                        { id: 'earnings', label: 'Earnings', icon: IndianRupee },
                        { id: 'availability', label: 'Availability', icon: Clock },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setProviderSubTab(tab.id as any)}
                          className={cn(
                            "flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                            providerSubTab === tab.id 
                              ? "bg-dark-green text-white shadow-xl shadow-dark-green/20" 
                              : "text-gray-400 hover:text-dark-green"
                          )}
                        >
                          <tab.icon size={14} /> {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Provider Dedicated Dispatch / Upkeep Bento Grid */}
                  <div className="mb-12">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 font-mono">Specialized Machinery Operations</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <Link to="/provider/route-optimizer" className="p-6 bg-beige/30 hover:bg-dark-green/5 border border-dark-green/5 hover:border-dark-green rounded-3xl transition-all group relative overflow-hidden flex flex-col justify-between">
                        <div>
                          <div className="w-10 h-10 bg-dark-green/10 rounded-xl flex items-center justify-center text-dark-green mb-4 group-hover:scale-110 transition-transform">
                            <Truck size={18} />
                          </div>
                          <h4 className="text-base font-black text-dark-green">AI Route Dispatch Optimizer →</h4>
                          <p className="text-xs text-gray-400 font-bold mt-1 leading-relaxed">Order multiple rural stops to reduce diesel consumption and calculate direct emissions savings.</p>
                        </div>
                        <span className="text-[10px] font-black text-dark-green uppercase tracking-widest mt-6">Open Routing Map</span>
                      </Link>

                      <Link to="/provider/maintenance" className="p-6 bg-beige/30 hover:bg-[#1fa971]/5 border border-dark-green/5 hover:border-[#1fa971] rounded-3xl transition-all group relative overflow-hidden flex flex-col justify-between">
                        <div>
                          <div className="w-10 h-10 bg-[#1fa971]/10 rounded-xl flex items-center justify-center text-[#1fa971] mb-4 group-hover:scale-110 transition-transform">
                            <Wrench size={18} />
                          </div>
                          <h4 className="text-base font-black text-dark-green group-hover:text-primary-green transition-colors">Machinery Upkeep Planner →</h4>
                          <p className="text-xs text-gray-400 font-bold mt-1 leading-relaxed">Diagnose engine oil health, inspect filter clogs, log tuneup tasks and track telematics alerts.</p>
                        </div>
                        <span className="text-[10px] font-black text-[#1fa971] uppercase tracking-widest mt-6">Track Fleet Health</span>
                      </Link>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {providerSubTab === 'profile' && (
                      <motion.div
                        key="profile"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                      >
                        <ProviderProfile />
                      </motion.div>
                    )}

                    {providerSubTab === 'fleet' && (
                      <motion.div
                        key="fleet"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                      >
                        <ProviderFleetManager />
                      </motion.div>
                    )}

                    {providerSubTab === 'earnings' && (
                      <motion.div
                        key="earnings"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                      >
                        <ProviderEarnings />
                      </motion.div>
                    )}

                    {providerSubTab === 'availability' && (
                      <motion.div
                        key="availability"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                      >
                        <ProviderAvailability />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        </motion.div>
      )}
      </div>
    </section>
  );
}

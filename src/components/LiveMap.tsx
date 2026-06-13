import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, Map as MapIcon, Plus, Minus, Layers, Users, Sparkles, Cpu, Check } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { PROVIDERS, SERVICES } from '../data/mockData';
import { useStore } from '../store/useStore';
import { useNotifications } from '../hooks/useNotifications';

export default function LiveMap() {
  const [viewMode, setViewMode] = useState<'cluster' | 'providers'>('cluster');
  const { requests, optimizeGrouping } = useStore();
  const { sendNotification } = useNotifications();
  const [isOptimizing, setIsOptimizing] = useState(false);

  // Group requests by village
  const villageCoords: Record<string, { x: string; y: string }> = {
    'Khamgaon': { x: '25%', y: '40%' },
    'Pipla': { x: '45%', y: '60%' },
    'Nidhal': { x: '68%', y: '30%' },
    'Nagpur Rural': { x: '82%', y: '70%' },
    'Unknown': { x: '50%', y: '50%' }
  };

  // Derive all providers with mock coordinates for the map
  const providerMarkers = Object.entries(PROVIDERS).flatMap(([type, providers]) => 
    providers.map((p, idx) => ({
      ...p,
      type,
      x: `${20 + (idx * 16 + Math.random() * 8) % 65}%`,
      y: `${25 + (idx * 13 + Math.random() * 8) % 55}%`,
      icon: SERVICES.find(s => s.id === type)?.icon
    }))
  );

  // Derive cluster markers dynamically from the Zustand requests store!
  const groupedRequests = requests.reduce((acc, req) => {
    const key = req.village || 'Khamgaon';
    if (!acc[key]) {
      acc[key] = {
        name: key,
        count: 0,
        pending: 0,
        grouped: 0,
        types: [] as string[]
      };
    }
    acc[key].count += 1;
    if (req.status === 'pending') acc[key].pending += 1;
    if (req.status === 'grouped') acc[key].grouped += 1;
    if (!acc[key].types.includes(req.type)) acc[key].types.push(req.type);
    return acc;
  }, {} as Record<string, { name: string; count: number; pending: number; grouped: number; types: string[] }>);

  const clusterMarkers = Object.values(groupedRequests).map((grp, idx) => {
    const coords = villageCoords[grp.name] || { x: `${30 + idx * 15}%`, y: `${40 + idx * 10}%` };
    return {
      x: coords.x,
      y: coords.y,
      label: `${grp.name} Cluster`,
      users: grp.count,
      pending: grp.pending,
      grouped: grp.grouped,
      types: grp.types
    };
  });

  const handleRunOptimizer = async () => {
    setIsOptimizing(true);
    await sendNotification({
      userId: '1',
      title: 'AI Processing Initiated',
      message: 'GramSetu Model gathering local demands, calculating road intersections...',
      type: 'info'
    });

    setTimeout(async () => {
      optimizeGrouping();
      setIsOptimizing(false);
      await sendNotification({
        userId: '1',
        title: 'Network Optimized! 🌾',
        message: 'Established 3 shared-fuel routes! Savings of 35% on fuel and ₹1,200 assigned.',
        type: 'success'
      });
    }, 2000);
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-display font-bold text-dark-green mb-4">
              Live Village <br /> <span className="text-primary-green">Cluster Map</span>
            </h2>
            <p className="text-gray-500 max-w-md">
              Real-time visualization of active requests and optimized provider routes across our network.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* View Toggle */}
            <div className="flex p-1.5 bg-white rounded-2xl border border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <button
                onClick={() => setViewMode('cluster')}
                className={cn(
                  "px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 uppercase tracking-widest",
                  viewMode === 'cluster' ? "bg-dark-green text-white shadow-xl shadow-dark-green/20" : "text-gray-400 hover:text-dark-green"
                )}
              >
                <Layers size={14} /> Cluster View
              </button>
              <button
                onClick={() => setViewMode('providers')}
                className={cn(
                  "px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 uppercase tracking-widest",
                  viewMode === 'providers' ? "bg-dark-green text-white shadow-xl shadow-dark-green/20" : "text-gray-400 hover:text-dark-green"
                )}
              >
                <MapPin size={14} /> Global Map
              </button>
            </div>

            <div className="flex items-center gap-2 px-6 py-3 bg-primary-green/5 rounded-2xl border border-primary-green/10">
              <div className="relative">
                <div className="w-2.5 h-2.5 bg-primary-green rounded-full animate-pulse" />
                <div className="absolute inset-0 bg-primary-green rounded-full animate-ping opacity-50" />
              </div>
              <span className="text-[10px] font-black text-primary-green uppercase tracking-[0.2em]">
                {viewMode === 'cluster' ? '42 AI Clusters Active' : `${providerMarkers.length} Live Providers`}
              </span>
            </div>
          </div>
        </div>

        <div className="relative h-[600px] w-full bg-dark-green rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl">
          {/* Map Grid Pattern */}
          <div className="absolute inset-0 opacity-20" style={{ 
            backgroundImage: 'radial-gradient(circle, #1FA971 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }} />

          {/* Map Feature Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
            <path d="M0 200 Q200 150 400 300 T800 250 T1200 400" fill="none" stroke="white" strokeWidth="1" />
          </svg>

          {/* Animated Markers Layer */}
          <AnimatePresence mode="wait">
            {viewMode === 'cluster' ? (
              <motion.div
                key="cluster-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0"
              >
                {clusterMarkers.map((marker, i) => (
                  <motion.div
                    key={`cluster-${i}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.05, type: 'spring' }}
                    style={{ left: marker.x, top: marker.y }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                  >
                    <div className="relative">
                      <div className="w-6 h-6 bg-primary-green rounded-full shadow-[0_0_20px_rgba(31,169,113,0.8)] flex items-center justify-center text-[10px] font-black text-white">
                        {marker.users}
                      </div>
                      <div className="absolute inset-0 bg-primary-green rounded-full animate-ping opacity-40 -z-10" />
                      
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-2 pointer-events-none">
                        <div className="bg-white px-4 py-3 rounded-2xl whitespace-nowrap shadow-2xl border border-black/5">
                            <p className="text-xs font-bold text-dark-green">{marker.label}</p>
                            <p className="text-[10px] text-primary-green font-bold uppercase">{marker.users} Active Requests</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="provider-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0"
              >
                {providerMarkers.map((marker, i) => (
                  <motion.div
                    key={`provider-${marker.id}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.02, type: 'spring' }}
                    style={{ left: marker.x, top: marker.y }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                  >
                    <div className="relative">
                      <div className="w-8 h-8 bg-white rounded-xl shadow-lg flex items-center justify-center text-primary-green group-hover:bg-primary-green group-hover:text-white transition-all">
                        {marker.icon ? <marker.icon size={16} /> : <MapPin size={16} />}
                      </div>
                      
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-2 pointer-events-none">
                        <div className="bg-white p-3 rounded-2xl whitespace-nowrap shadow-2xl border border-black/5 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                              <img src={marker.image} alt={marker.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-dark-green">{marker.name}</p>
                              <p className="text-[10px] text-primary-green font-bold uppercase">{marker.provider}</p>
                            </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Active Route (only in cluster view) */}
          <AnimatePresence>
            {viewMode === 'cluster' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-1/2 opacity-30 pointer-events-none"
              >
                <svg viewBox="0 0 800 400" className="w-full h-full fill-none">
                  <motion.path 
                    d="M100 300 Q400 100 700 250"
                    stroke="#1FA971"
                    strokeWidth="4"
                    strokeDasharray="12 12"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 3 }}
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Map Overlay Stats - Bento Card Style */}
          <div className="absolute top-10 left-10 glass p-6 rounded-3xl max-w-[240px] border-none shadow-2xl backdrop-blur-xl z-30">
             <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center text-primary-green">
                  {viewMode === 'cluster' ? <MapIcon size={18} /> : <Users size={18} />}
                </div>
                <div>
                  <h4 className="font-bold text-dark-green text-xs uppercase tracking-tight">
                    {viewMode === 'cluster' ? 'Active Route' : 'Fleet Overview'}
                  </h4>
                  <p className="text-[10px] text-gray-400">
                    {viewMode === 'cluster' ? 'GRP-V42 Optimized' : 'Real-time Tracker'}
                  </p>
                </div>
             </div>
             
             <div className="space-y-4">
                <div>
                   <p className="text-2xl font-black text-dark-green">
                    {viewMode === 'cluster' 
                      ? (requests.filter(r => r.status === 'grouped').length > 0 ? '7.8 Km' : '15.2 Km') 
                      : `${providerMarkers.length} Units`}
                   </p>
                   <p className="text-[10px] font-bold text-primary-green uppercase tracking-widest">
                    {viewMode === 'cluster' ? 'Total Distance' : 'Connected Assets'}
                   </p>
                </div>
                <div className="pt-4 border-t border-gray-100 italic">
                   <p className="text-xs font-bold text-dark-green">
                    {viewMode === 'cluster' 
                      ? (requests.filter(r => r.status === 'grouped').length > 0 ? 'ETA: 25 Mins (Saved 35% fuel!)' : 'No Active AI Grouping') 
                      : '100% Signal Integrity'}
                   </p>
                </div>
             </div>
          </div>

          {/* AI Grouping Action Panel */}
          <div className="absolute top-10 right-10 glass p-6 rounded-3xl max-w-[280px] border-none shadow-2xl backdrop-blur-xl z-30 border-t-4 border-t-primary-green">
             <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-primary-green text-white rounded-xl flex items-center justify-center animate-pulse">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-dark-green text-xs uppercase tracking-tight">AI Grouping Optimizer</h4>
                  <p className="text-[10px] text-primary-green font-black uppercase tracking-wider">Collective Engine</p>
                </div>
             </div>
             <p className="text-xs font-bold text-gray-400 mb-4 leading-normal">
                Detects nearby booking demands from Khamgaon, Pipla, & Nidhal to cluster route assignments.
             </p>
             
             <button
                onClick={handleRunOptimizer}
                disabled={isOptimizing}
                className={cn(
                  "w-full py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer",
                  isOptimizing 
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                    : "bg-primary-green text-white hover:bg-dark-green hover:shadow-lg"
                )}
             >
                {isOptimizing ? (
                  <>
                     <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-4 h-4 border-2 border-primary-green border-t-transparent rounded-full" />
                     Optimizing...
                  </>
                ) : requests.filter(r => r.status === 'pending').length === 0 ? (
                  <>
                     <Check size={16} /> Optimized (100%)
                  </>
                ) : (
                  <>
                     <Cpu size={16} /> Run AI Grouping
                  </>
                )}
             </button>

             {requests.filter(r => r.status === 'pending').length > 0 && (
                <div className="mt-3 flex items-center gap-1.5 justify-center py-1 bg-orange-50 text-orange-600 rounded-lg text-[9px] font-black uppercase tracking-wider">
                  <span>● {requests.filter(r => r.status === 'pending').length} Demands Pending Merge</span>
                </div>
             )}
          </div>

          {/* Map Controls */}
          <div className="absolute bottom-10 right-10 flex flex-col gap-3 z-30">
             <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-dark-green hover:bg-primary-green hover:text-white shadow-xl transition-all"><Plus size={20} /></button>
             <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-dark-green hover:bg-primary-green hover:text-white shadow-xl transition-all"><Minus size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}


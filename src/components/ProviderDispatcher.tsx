import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Navigation, 
  MapPin, 
  Clock, 
  Cpu, 
  Fuel, 
  Check, 
  Compass, 
  CheckCircle2, 
  Play, 
  Truck,
  IndianRupee,
  Leaf
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useNotifications } from '../hooks/useNotifications';
import { useStore } from '../store/useStore';

interface RouteStop {
  id: string;
  farmer: string;
  village: string;
  serviceType: string;
  status: 'idle' | 'enroute' | 'completed';
  requiredTime: string;
  durationHours: number;
}

const INITIAL_STOPS: RouteStop[] = [
  { id: 'stop-1', farmer: 'Rajendra Patel', village: 'Khamgaon', serviceType: 'tractor', status: 'idle', requiredTime: '08:30 AM', durationHours: 4 },
  { id: 'stop-2', farmer: 'Nilesh Rao', village: 'Pipla', serviceType: 'harvester', status: 'idle', requiredTime: '01:00 PM', durationHours: 5 },
  { id: 'stop-3', farmer: 'Ramlal Gaikwad', village: 'Nidhal', serviceType: 'tanker', status: 'idle', requiredTime: '11:15 AM', durationHours: 25 },
  { id: 'stop-4', farmer: 'Harpreet Singh', village: 'Nagpur Rural', serviceType: 'fertilizer', status: 'idle', requiredTime: '04:30 PM', durationHours: 2 }
];

export default function ProviderDispatcher() {
  const { sendNotification } = useNotifications();
  const { requests } = useStore();
  const [stops, setStops] = useState<RouteStop[]>(INITIAL_STOPS);
  const [isRouting, setIsRouting] = useState(false);
  const [routeCalculated, setRouteCalculated] = useState(false);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState<number>(0);
  
  // Diesel constants
  const [dieselPrice, setDieselPrice] = useState<number>(94);
  const [machineryConsumption, setMachineryConsumption] = useState<number>(4.5); // Liters per operating hour

  const optimizeRoute = () => {
    setIsRouting(true);
    setTimeout(() => {
      // Re-order stops so they matches geographic layouts (Khamgaon -> Pipla -> Nidhal -> Nagpur Rural)
      const sorted = [...stops].sort((a, b) => {
        const order: Record<string, number> = { 'Khamgaon': 1, 'Nidhal': 2, 'Pipla': 3, 'Nagpur Rural': 4 };
        return (order[a.village] || 5) - (order[b.village] || 5);
      });
      setStops(sorted);
      setIsRouting(false);
      setRouteCalculated(true);

      sendNotification({
        userId: '1',
        title: 'Route Pathed Successfully 🗺️',
        message: 'Calculated shortest-path schedule: 14.8 Km saved, reducing fuel burn by 6.2 Liters.',
        type: 'success'
      });
    }, 1500);
  };

  const updateStopStatus = (stopId: string, nextStatus: 'idle' | 'enroute' | 'completed') => {
    setStops(prev => prev.map(s => {
      if (s.id === stopId) {
        if (nextStatus === 'completed') {
          sendNotification({
            userId: '1',
            title: `Job Completed at ${s.village}! 🚩`,
            message: `Notified farmer ${s.farmer}. Rental contract funds unlocked from escrow.`,
            type: 'success'
          });
        } else if (nextStatus === 'enroute') {
          sendNotification({
            userId: '1',
            title: `Machinery dispatch to ${s.village}`,
            message: `Your provider is currently driving to your field. ETA: 12 minutes.`,
            type: 'info'
          });
        }
        return { ...s, status: nextStatus };
      }
      return s;
    }));
  };

  // Metrics derived from active route configuration
  const totalKm = routeCalculated ? 22.4 : 38.6;
  const totalHours = stops.reduce((sum, s) => sum + (s.status === 'completed' ? s.durationHours : s.durationHours), 0);
  const fuelBurnt = Math.round(totalKm * 0.4 + (totalHours * machineryConsumption));
  const dynamicDieselCost = Math.round(fuelBurnt * dieselPrice);

  return (
    <div className="min-h-screen bg-beige/30 pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.25em] text-primary-green">GPS Logistics Suite</span>
            <h1 className="text-4xl md:text-5xl font-display font-black text-dark-green tracking-tight mt-1">
              Rural Route Dispatcher & Optimizer
            </h1>
            <p className="text-sm font-medium text-gray-500 mt-2">
              Calculate diesel expenses, sequence booking deadlines chronologically, and deploy machinery across multiple stops with maximum mileage efficiency.
            </p>
          </div>

          <button
            onClick={optimizeRoute}
            disabled={isRouting}
            className={cn(
              "px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-white shadow-xl transition-all cursor-pointer flex items-center gap-2",
              isRouting ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none" : "bg-primary-green hover:bg-dark-green shadow-primary-green/20"
            )}
          >
            {isRouting ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                Sequencing route maps...
              </>
            ) : (
              <>
                <Cpu size={16} /> Run Shortest-Path Dispatch
              </>
            )}
          </button>
        </div>

        {/* Live Diesel Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Est. Trip Distance</span>
              <Compass className="text-primary-green" size={20} />
            </div>
            <h3 className="text-3xl font-black text-dark-green">{totalKm} Km</h3>
            <p className="text-[10px] text-primary-green font-bold uppercase mt-1">
              {routeCalculated ? "✓ Saved 16.2 Km (Shortest Route)" : "Pending sequencing optimization"}
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Diesel Consumption</span>
              <Fuel className="text-blue-500" size={20} />
            </div>
            <h3 className="text-3xl font-black text-dark-green">{fuelBurnt} Liters</h3>
            <p className="text-[10px] text-gray-400 font-bold mt-1">
              Based on {machineryConsumption} L/hr engine work
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Estimated Fuel Cost</span>
              <IndianRupee className="text-purple-500" size={20} />
            </div>
            <h3 className="text-3xl font-black text-dark-green">₹{dynamicDieselCost}</h3>
            <p className="text-[10px] text-gray-400 font-bold mt-1">
              At ₹{dieselPrice}/L regional tank rate
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Carbon Offsets Saving</span>
              <Leaf className="text-[#1fa971]" size={20} />
            </div>
            <h3 className="text-3xl font-black text-dark-green">{routeCalculated ? '8.4 Kg' : '0.0 Kg'} CO₂</h3>
            <p className="text-[10px] text-[#1fa971] font-bold uppercase mt-1">
              Accruing regional green credits
            </p>
          </div>
        </div>

        {/* Main Interface: Stop Dispatch Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between px-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                Stops & Checkpoints Sequence
              </p>
              {routeCalculated && (
                <span className="text-[9px] font-black text-[#1fa971] uppercase tracking-wider bg-green-50 px-2 py-0.5 rounded border border-green-100">
                  ⚡ AI Optimized (100% Efficient)
                </span>
              )}
            </div>

            <div className="space-y-4">
              {stops.map((stop, idx) => (
                <div 
                  key={stop.id} 
                  className={cn(
                    "bg-white p-6 rounded-[2rem] border transition-all flex flex-col md:flex-row md:items-center justify-between gap-6",
                    stop.status === 'completed' ? "border-green-100 bg-green-50/10 opacity-75" : 
                    stop.status === 'enroute' ? "border-primary-green ring-1 ring-primary-green" : "border-black/5"
                  )}
                >
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col items-center shrink-0">
                      <div className="text-xs font-black text-gray-400">STOP</div>
                      <div className="w-10 h-10 bg-beige rounded-full flex items-center justify-center font-black text-dark-green mt-1 text-sm">
                        {idx + 1}
                      </div>
                    </div>

                    <div className="h-10 w-px bg-gray-100 hidden md:block" />

                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-black text-dark-green">{stop.farmer}</span>
                        <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase">
                          <MapPin size={11} /> {stop.village}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="px-2 py-0.5 bg-beige rounded text-[9px] font-black uppercase text-dark-green tracking-wider">
                          {stop.serviceType} Booking
                        </span>
                        <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                          <Clock size={11} /> Deadline: <span className="font-extrabold text-dark-green">{stop.requiredTime}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions to traverse stops */}
                  <div className="flex items-center gap-3 self-end md:self-auto">
                    {stop.status === 'idle' && (
                      <button
                        onClick={() => updateStopStatus(stop.id, 'enroute')}
                        className="p-3 px-5 bg-beige hover:bg-primary-green hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest text-dark-green transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Play size={10} className="fill-current" /> Dispatch
                      </button>
                    )}

                    {stop.status === 'enroute' && (
                      <>
                        <button
                          onClick={() => updateStopStatus(stop.id, 'completed')}
                          className="p-3 px-5 bg-primary-green hover:bg-dark-green text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <Check size={12} className="stroke-[3px]" /> Complete Job
                        </button>
                        <button
                          onClick={() => updateStopStatus(stop.id, 'idle')}
                          className="p-3 text-red-500 hover:bg-red-50 rounded-xl text-[10px] font-extrabold uppercase"
                        >
                          Return Idle
                        </button>
                      </>
                    )}

                    {stop.status === 'completed' && (
                      <div className="flex items-center gap-1.5 px-4 py-2 bg-green-50 text-green-700 rounded-xl border border-green-100 text-[10px] font-black uppercase">
                        <CheckCircle2 size={13} /> Completed
                      </div>
                    )}
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Side Adjustment Form */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-green/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center text-primary-green">
                  <Navigation size={18} />
                </div>
                <h3 className="font-bold text-dark-green text-base tracking-tight">Ecosystem Calibration</h3>
              </div>

              {/* Machinery and Diesel values tuner */}
              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">Fuel Price (₹/Liter)</label>
                  <input 
                    type="number" 
                    value={dieselPrice} 
                    onChange={(e) => setDieselPrice(parseInt(e.target.value) || 0)}
                    className="w-full bg-beige/30 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">Load Consumption (L/Hour)</label>
                  <select 
                    value={machineryConsumption}
                    onChange={(e) => setMachineryConsumption(parseFloat(e.target.value))}
                    className="w-full bg-beige/30 hover:bg-beige/50 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                  >
                    <option value="3.5">Standard Small Tractor (3.5 L/hr)</option>
                    <option value="4.5">High-HP Mahindra/John Deere (4.5 L/hr)</option>
                    <option value="6.0">Harvester Combined Crawler (6.0 L/hr)</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl text-[10.5px] font-bold text-orange-700 leading-normal flex gap-2">
                    <span>💡</span>
                    <p>
                      Optimizing routes lowers delivery delays, so you can service up to two extra village plots in a single daily diesel loop.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

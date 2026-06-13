import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wrench, 
  Layers, 
  Clock, 
  AlertTriangle, 
  Sliders, 
  Fuel, 
  History, 
  CheckCircle, 
  Tractor, 
  User,
  Plus
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useNotifications } from '../hooks/useNotifications';

interface Machinery {
  id: string;
  name: string;
  type: string;
  hoursRun: number;
  oilLevel: number; // percentage
  filterClogged: boolean;
  warnings: string[];
}

interface MaintenanceHistory {
  id: string;
  machineryId: string;
  action: string;
  cost: number;
  date: string;
  performedBy: string;
}

const INITIAL_FLEET: Machinery[] = [
  { id: 'm-1', name: 'John Deere 5310', type: 'High-HP 4WD Tractor', hoursRun: 320, oilLevel: 82, filterClogged: false, warnings: [] },
  { id: 'm-2', name: 'Sonalika Tiger DI 65', type: 'Sowing/Slasher Tractor', hoursRun: 185, oilLevel: 45, filterClogged: true, warnings: ['Air Filter element clogged. Immediate replacement recommended.'] },
  { id: 'm-3', name: 'Kartar Combined Crawler 4000', type: 'Multicrop Harvester', hoursRun: 580, oilLevel: 15, filterClogged: false, warnings: ['Engine oil level dangerously low (15%). Add lubricating fluid.'] }
];

const INITIAL_HISTORY: MaintenanceHistory[] = [
  { id: 'h-1', machineryId: 'm-1', action: 'Engine oil filter replacement & lubrication flush', cost: 2400, date: 'May 10, 2026', performedBy: 'Sanjay Malik' },
  { id: 'h-2', machineryId: 'm-2', action: 'Rear tyre puncture vulcanization & alignment correction', cost: 1200, date: 'May 02, 2026', performedBy: 'Self Perform' },
  { id: 'h-3', machineryId: 'm-3', action: 'Hydraulic high-flex hose pressure tuning & pump check', cost: 5500, date: 'April 20, 2026', performedBy: 'John Deere Authorized Agent' }
];

export default function ProviderMaintenance() {
  const { sendNotification } = useNotifications();
  const [fleet, setFleet] = useState<Machinery[]>(INITIAL_FLEET);
  const [history, setHistory] = useState<MaintenanceHistory[]>(INITIAL_HISTORY);
  
  // Selection
  const [selectedMachineId, setSelectedMachineId] = useState<string>('m-1');
  
  // Custom Maintenance Form state
  const [action, setAction] = useState('');
  const [cost, setCost] = useState<number>(1500);
  const [performer, setPerformer] = useState('Self Perform');

  const selectedMachine = fleet.find(m => m.id === selectedMachineId) || fleet[0];

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!action) return;

    const newLog: MaintenanceHistory = {
      id: `h-${Date.now()}`,
      machineryId: selectedMachineId,
      action,
      cost,
      date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
      performedBy: performer
    };

    setHistory([newLog, ...history]);
    
    // Auto clear related warnings when actions resemble warnings
    setFleet(prev => prev.map(m => {
      if (m.id === selectedMachineId) {
        let warnings = [...m.warnings];
        let oilLevel = m.oilLevel;
        let filterClogged = m.filterClogged;

        if (action.toLowerCase().includes('oil')) {
          oilLevel = 100;
          warnings = warnings.filter(w => !w.toLowerCase().includes('oil'));
        }
        if (action.toLowerCase().includes('filter')) {
          filterClogged = false;
          warnings = warnings.filter(w => !w.toLowerCase().includes('filter'));
        }

        return { ...m, oilLevel, filterClogged, warnings };
      }
      return m;
    }));

    setAction('');
    
    sendNotification({
      userId: '1',
      title: 'Action Logged! 🛠️',
      message: `Registered maintenance action for ${selectedMachine.name}. Status updated successfully.`,
      type: 'success'
    });
  };

  const calibrateSensor = (id: string) => {
    sendNotification({
      userId: '1',
      title: 'Sensor Re-calibrating',
      message: 'Running live hardware self-test diagnostic routines...',
      type: 'info'
    });

    setTimeout(() => {
      setFleet(prev => prev.map(m => {
        if (m.id === id) {
          sendNotification({
            userId: '1',
            title: `${m.name} Connected`,
            message: 'Telematics verified. No structural frame fatigue detected.',
            type: 'success'
          });
          return { ...m, hoursRun: m.hoursRun + 1 };
        }
        return m;
      }));
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-beige/30 pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.25em] text-primary-green">FLEET RELIABILITY PORTAL</span>
            <h1 className="text-4xl md:text-5xl font-display font-black text-dark-green tracking-tight mt-1">
              Machinery Maintenance Advisor
            </h1>
            <p className="text-sm font-medium text-gray-500 mt-2">
              Log lube refills, inspect air blockages, and safeguard uptime performance of heavy tillage machinery.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Fleet selection Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">My Heavy Machinery Fleet</h2>

            <div className="space-y-4">
              {fleet.map((machine) => {
                const isSelected = machine.id === selectedMachineId;
                const hasWarnings = machine.warnings.length > 0;

                return (
                  <button
                    key={machine.id}
                    onClick={() => setSelectedMachineId(machine.id)}
                    className={cn(
                      "w-full text-left p-6 rounded-[2.5rem] border transition-all relative overflow-hidden flex items-start gap-4 cursor-pointer",
                      isSelected 
                        ? "bg-dark-green text-white border-dark-green shadow-xl shadow-dark-green/10" 
                        : "bg-white text-dark-green border-black/5 shadow-md hover:border-primary-green"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 mt-1",
                      isSelected ? "bg-white/10" : "bg-beige"
                    )}>
                      🚜
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-sm">{machine.name}</span>
                        {hasWarnings && (
                          <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shrink-0" />
                        )}
                      </div>
                      <p className={cn("text-[9px] font-bold uppercase mt-1", isSelected ? "text-primary-green" : "text-gray-400")}>
                        {machine.type}
                      </p>
                      
                      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-black/[0.04]">
                        <span className="flex items-center gap-1 text-[9px] font-bold">
                          <Clock size={11} /> {machine.hoursRun} Hrs run
                        </span>
                        <span className="flex items-center gap-1 text-[9px] font-bold">
                          <Fuel size={11} /> Oil Level: {machine.oilLevel}%
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Machinery details and health check logs */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Health Meter detail card */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-green/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl font-black text-dark-green tracking-tight">{selectedMachine.name} Logs</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Real-time status analysis telemetry</p>
                </div>
                <button
                  onClick={() => calibrateSensor(selectedMachine.id)}
                  className="px-5 py-2.5 bg-beige hover:bg-primary-green hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest text-[#1fa971] transition-all cursor-pointer self-start sm:self-auto border border-black/[0.02]"
                >
                  Recalibrate Fleet Sensors
                </button>
              </div>

              {/* Warning displays */}
              {selectedMachine.warnings.length > 0 && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-xs text-red-700 font-bold mb-6">
                  <AlertTriangle className="shrink-0 mt-0.5 text-red-500" size={16} />
                  <div>
                    <h5 className="font-extrabold text-[10px] uppercase tracking-wide">Impending Part Failure Indicator</h5>
                    <p className="text-[11px] leading-relaxed text-red-600 mt-1">{selectedMachine.warnings[0]}</p>
                  </div>
                </div>
              )}

              {/* Status parameters grids */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                
                <div className="p-5 bg-beige/20 rounded-2xl border border-black/[0.02] space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase text-gray-400">
                    <span>Engine Oil Quality</span>
                    <span className={selectedMachine.oilLevel < 25 ? "text-red-500 font-extrabold" : "text-green-600 font-extrabold"}>
                      {selectedMachine.oilLevel}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full", selectedMachine.oilLevel < 25 ? "bg-red-500" : "bg-primary-green")} 
                      style={{ width: `${selectedMachine.oilLevel}%` }}
                    />
                  </div>
                  <p className="text-[9px] text-gray-400 font-bold leading-none">Min threshold: 30% quality limit</p>
                </div>

                <div className="p-5 bg-beige/20 rounded-2xl border border-black/[0.02] space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase text-gray-400">
                    <span>Air Filter state</span>
                    <span className={selectedMachine.filterClogged ? "text-red-500 font-extrabold" : "text-green-600 font-extrabold"}>
                      {selectedMachine.filterClogged ? "CLOGGED" : "CLEAN"}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full", selectedMachine.filterClogged ? "bg-red-500 w-full" : "bg-primary-green w-1/4")}
                    />
                  </div>
                  <p className="text-[9px] text-gray-400 font-bold leading-none">Last swap: {selectedMachine.hoursRun - 140} hrs run</p>
                </div>

                <div className="p-5 bg-beige/20 rounded-2xl border border-black/[0.02] space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase text-gray-400">
                    <span>Total Engine Hours</span>
                    <span className="text-dark-green font-black">{selectedMachine.hoursRun} hrs</span>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full w-2/3" />
                  </div>
                  <p className="text-[9px] text-gray-400 font-bold leading-none">Overhaul due at: 1,000 hrs</p>
                </div>

              </div>

              {/* Add New Maintenance Log Form */}
              <div className="pt-6 border-t border-gray-100">
                <h4 className="text-xs font-black uppercase tracking-wider text-dark-green mb-4">Record Performed Maintenance Task</h4>
                
                <form onSubmit={handleAddLog} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-5">
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Cleared air filters and flushed hydraulic pump..."
                      value={action}
                      onChange={(e) => setAction(e.target.value)}
                      className="w-full bg-beige/30 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <input 
                      type="number"
                      min="0"
                      required
                      placeholder="Cost (₹)"
                      value={cost}
                      onChange={(e) => setCost(parseInt(e.target.value) || 0)}
                      className="w-full bg-beige/30 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <select
                      value={performer}
                      onChange={(e) => setPerformer(e.target.value)}
                      className="w-full bg-beige/30 rounded-xl px-2 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                    >
                      <option value="Self Perform">Self</option>
                      <option value="Vendor Agent">Vendor</option>
                      <option value="Local Mechanic">Garage</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-primary-green hover:bg-dark-green text-white font-black text-[10px] uppercase tracking-widest rounded-xl transition-colors cursor-pointer text-center"
                    >
                      LOG FILE
                    </button>
                  </div>
                </form>
              </div>

            </div>

            {/* Maintenance Log Trail Table */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#1fa971]/10 rounded-xl flex items-center justify-center text-primary-green">
                  <History size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-dark-green text-lg tracking-tight">Recent Maintenance Trail</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Historical upkeep logbooks</p>
                </div>
              </div>

              <div className="space-y-4">
                {history
                  .filter(h => h.machineryId === selectedMachineId)
                  .map((log) => (
                    <div key={log.id} className="p-4 bg-beige/15 rounded-2xl border border-black/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold text-dark-green leading-snug">{log.action}</p>
                        <div className="flex items-center gap-3 mt-1.5 text-[9px] font-bold text-gray-400 uppercase">
                          <span>Date: {log.date}</span>
                          <span>•</span>
                          <span>Mechanic: {log.performedBy}</span>
                        </div>
                      </div>
                      <div className="text-left sm:text-right shrink-0">
                        <span className="text-xs text-primary-green font-black">₹{log.cost}</span>
                        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">Total Outlay</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

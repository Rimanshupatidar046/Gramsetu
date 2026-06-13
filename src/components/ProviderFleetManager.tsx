import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Tractor, Truck, Hammer, Settings, Droplets } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface FleetItem {
  id: string;
  name: string;
  type: 'tractor' | 'trolley' | 'harvester' | 'tanker';
  status: 'available' | 'in-use' | 'maintenance';
}

export default function ProviderFleetManager() {
  const [fleet, setFleet] = useState<FleetItem[]>([
    { id: '1', name: 'John Deere 5050D', type: 'tractor', status: 'available' },
    { id: '2', name: 'Heavy Duty Trolley', type: 'trolley', status: 'available' },
    { id: '3', name: 'Kubota Combine', type: 'harvester', status: 'maintenance' }
  ]);

  const addItem = (type: FleetItem['type']) => {
    const newItem: FleetItem = {
      id: Math.random().toString(36).substring(7),
      name: `${type.charAt(0).toUpperCase() + type.slice(1)} Unit ${fleet.length + 1}`,
      type: type,
      status: 'available'
    };
    setFleet([...fleet, newItem]);
  };

  const removeItem = (id: string) => {
    setFleet(fleet.filter(item => item.id !== id));
  };

  const equipmentTypes: { type: FleetItem['type']; icon: any }[] = [
    { type: 'tractor', icon: Tractor },
    { type: 'trolley', icon: Truck },
    { type: 'harvester', icon: Hammer },
    { type: 'tanker', icon: Droplets }
  ];

  const toggleStatus = (id: string) => {
    setFleet(prev => prev.map(item => {
      if (item.id === id) {
        return { 
          ...item, 
          status: item.status === 'available' ? 'maintenance' : 'available' 
        };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h3 className="text-2xl font-black text-dark-green tracking-tight">Fleet Management</h3>
          <p className="text-sm text-gray-400 font-medium">Manage and list your agricultural equipment</p>
        </div>
        
        {/* Quick Add Actions */}
        <div className="flex flex-wrap gap-2">
          {equipmentTypes.map((eq) => (
            <button 
              key={eq.type}
              onClick={() => addItem(eq.type)}
              className="group flex items-center gap-2 px-4 py-2.5 bg-white border border-black/5 rounded-xl hover:border-primary-green hover:bg-primary-green/5 transition-all shadow-sm active:scale-95"
            >
              <eq.icon size={16} className="text-gray-400 group-hover:text-primary-green" />
              <span className="text-[10px] font-black uppercase tracking-widest text-dark-green">+ Add {eq.type}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {fleet.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bento-card p-6 bg-white border border-black/5 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shadow-lg",
                  item.status === 'available' ? 'bg-green-50 text-green-600' : 
                  item.status === 'maintenance' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                )}>
                  {item.type === 'tractor' && <Tractor size={24} />}
                  {item.type === 'trolley' && <Truck size={24} />}
                  {item.type === 'harvester' && <Hammer size={24} />}
                  {item.type === 'tanker' && <Droplets size={24} />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-dark-green leading-none">{item.name}</h4>
                    <button 
                      onClick={() => toggleStatus(item.id)}
                      className={cn(
                        "px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all border",
                        item.status === 'available' 
                          ? "bg-green-50 text-green-600 border-green-100" 
                          : "bg-orange-50 text-orange-600 border-orange-100"
                      )}
                    >
                      {item.status}
                    </button>
                  </div>
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-1">{item.type}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button className="p-3 text-gray-300 hover:text-dark-green hover:bg-beige rounded-xl transition-all">
                  <Settings size={18} />
                </button>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

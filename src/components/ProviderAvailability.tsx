import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, ToggleLeft as Toggle, ToggleRight, Sun, Moon, Sparkles } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function ProviderAvailability() {
  const [isOnline, setIsOnline] = useState(true);
  const [selectedDays, setSelectedDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const toggleDay = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-xl flex items-center justify-between overflow-hidden relative">
        <div className="relative z-10">
          <h4 className="text-xl font-black text-dark-green tracking-tight">Status Control</h4>
          <p className="text-sm text-gray-500 font-medium">When offline, your fleet won't appear in search.</p>
        </div>
        
        <button 
          onClick={() => setIsOnline(!isOnline)}
          className={cn(
            "flex items-center gap-4 px-8 py-4 rounded-2xl transition-all font-black uppercase tracking-widest text-xs border-2",
            isOnline ? "bg-primary-green/10 border-primary-green text-primary-green" : "bg-gray-100 border-gray-200 text-gray-400"
          )}
        >
          {isOnline ? <ToggleRight size={20} /> : <Toggle size={20} />}
          {isOnline ? 'Online' : 'Offline'}
        </button>

        {isOnline && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute top-0 right-0 w-24 h-24 bg-primary-green/5 blur-3xl"
          />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="text-primary-green" size={24} />
            <h5 className="font-black text-dark-green uppercase tracking-widest text-xs">Working Days</h5>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                className={cn(
                  "w-12 h-12 rounded-xl text-[10px] font-black uppercase transition-all border",
                  selectedDays.includes(day) 
                    ? "bg-dark-green text-white border-dark-green shadow-lg" 
                    : "bg-white text-gray-400 border-black/5 hover:border-dark-green/20"
                )}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <Clock className="text-primary-green" size={24} />
            <h5 className="font-black text-dark-green uppercase tracking-widest text-xs">Shift Timing</h5>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-beige/50 rounded-2xl border border-black/5">
              <div className="flex items-center gap-3">
                <Sun size={18} className="text-orange-500" />
                <span className="text-xs font-bold text-dark-green uppercase">Morning / Day</span>
              </div>
              <span className="text-xs font-black text-primary-green">06:00 - 18:00</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl border border-black/5 opacity-40">
              <div className="flex items-center gap-3">
                <Moon size={18} className="text-blue-500" />
                <span className="text-xs font-bold text-dark-green uppercase">Night Shift</span>
              </div>
              <span className="text-xs font-black text-gray-400">Disabled</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-dark-green p-8 rounded-[2.5rem] text-white relative overflow-hidden">
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-primary-green font-black uppercase tracking-[0.2em] text-[10px]">
              <Sparkles size={14} /> AI Recommendation
            </div>
            <p className="text-lg font-medium leading-tight">Demand in Pipla Village is high this Sunday. <br />Consider enabling Sunday shifts for 2x earnings.</p>
          </div>
          <button className="px-8 py-4 bg-primary-green rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-dark-green transition-all shadow-xl shadow-primary-green/20">
            Accept Tip
          </button>
        </div>
      </div>
    </div>
  );
}

import { motion } from 'motion/react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Wallet, IndianRupee } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', revenue: 2400 },
  { name: 'Tue', revenue: 1398 },
  { name: 'Wed', revenue: 9800 },
  { name: 'Thu', revenue: 3908 },
  { name: 'Fri', revenue: 4800 },
  { name: 'Sat', revenue: 3800 },
  { name: 'Sun', revenue: 4300 },
];

export default function ProviderEarnings() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-dark-green p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-green/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary-green/30 transition-all" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <Wallet size={20} className="text-primary-green" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Total Revenue</p>
            </div>
            <div className="flex items-end gap-3">
              <h3 className="text-5xl font-black tracking-tighter">₹42,850</h3>
              <div className="flex items-center gap-1 text-primary-green bg-primary-green/10 px-2 py-1 rounded-lg text-[10px] font-black mb-2">
                <ArrowUpRight size={12} /> +12%
              </div>
            </div>
            <p className="text-xs font-medium opacity-40 mt-4 tracking-wide uppercase">Next payout scheduled for May 20th</p>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-xl flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-beige rounded-xl flex items-center justify-center">
                <TrendingUp size={20} className="text-dark-green" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Monthly Target</p>
            </div>
            <p className="text-xs font-black text-dark-green">85%</p>
          </div>
          <div className="mt-8">
            <div className="w-full bg-beige h-2 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                transition={{ duration: 1.5 }}
                className="bg-primary-green h-full rounded-full"
              />
            </div>
            <p className="text-xs font-medium text-gray-500 mt-4">You are ₹7,150 away from your May goal.</p>
          </div>
        </motion.div>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-xl">
        <h4 className="text-xl font-black text-dark-green mb-8 tracking-tight">Revenue Trends</h4>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1FA971" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#1FA971" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 700, fill: '#A3A3A3' }}
                dy={10}
              />
              <YAxis 
                hide 
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: 'none', 
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                  padding: '12px' 
                }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#1FA971" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorRev)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

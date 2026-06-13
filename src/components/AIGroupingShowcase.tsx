import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { Users, Truck, IndianRupee, Zap, Leaf, Sparkles, Check, Play, Cpu } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useStore } from '../store/useStore';

export default function AIGroupingShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { requests, optimizeGrouping } = useStore();
  const [localGrouping, setLocalGrouping] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const pendingRequests = requests.filter(r => r.status === 'pending');

  const handleTriggerInteractiveGroup = () => {
    setLocalGrouping(true);
    setTimeout(() => {
      optimizeGrouping();
      setLocalGrouping(false);
    }, 1500);
  };

  const steps = [
    {
      icon: Users,
      title: "Decentralized Requests",
      desc: "Farmers from nearby villages request tractor services independently through our app.",
      color: "bg-blue-50 text-blue-500"
    },
    {
      icon: Zap,
      title: "AI Demand Clustering",
      desc: "Our engine detects proximity and aligns schedules automatically to minimize idle time.",
      color: "bg-orange-50 text-orange-500"
    },
    {
      icon: Truck,
      title: "Optimized Route Engine",
      desc: "One provider covers multiple farmers in a single high-efficiency loop, saving fuel and time.",
      color: "bg-primary-green/10 text-primary-green"
    }
  ];

  return (
    <section id="ai-grouping" ref={containerRef} className="py-32 bg-white relative overflow-hidden">
      {/* Abstract Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-primary-green/[0.02] rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Left: Cinematic Visualization */}
          <div className="relative h-[500px] md:h-[600px] order-2 lg:order-1">
            <div className="absolute inset-0 bg-beige/30 rounded-[3rem] border border-black/5" />
            
            {/* Village Nodes Visualization */}
            <div className="absolute inset-0">
              {[
                { t: '20%', l: '20%', emoji: '👨‍🌾' },
                { t: '15%', l: '70%', emoji: '🚜' },
                { t: '60%', l: '80%', emoji: '🏡' },
                { t: '75%', l: '35%', emoji: '🍶' },
                { t: '45%', l: '15%', emoji: '🌾' },
              ].map((node, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, type: "spring" }}
                  style={{ top: node.t, left: node.l }}
                  className="absolute z-20"
                >
                  <div className="relative group">
                    <div className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center text-2xl border border-black/5 group-hover:scale-110 transition-transform">
                      {node.emoji}
                    </div>
                    {/* Pulsing Aura */}
                    <div className="absolute inset-0 bg-primary-green/10 rounded-2xl animate-ping" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Smart Path */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
              <motion.path
                d="M 120 120 Q 200 50 350 100 T 450 350 T 250 450 T 80 300 Z"
                fill="none"
                stroke="#1FA971"
                strokeWidth="2"
                strokeDasharray="12 12"
                className="opacity-20"
              />
              <motion.path
                d="M 120 120 Q 200 50 350 100 T 450 350 T 250 450 T 80 300 Z"
                fill="none"
                stroke="#1FA971"
                strokeWidth="3"
                style={{ pathLength }}
              />
            </svg>

            {/* AI Core Highlight */}
            <motion.div
              style={{ opacity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
            >
              <div className="bg-white/90 backdrop-blur-2xl p-8 rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(31,169,113,0.3)] border border-primary-green/25 text-center min-w-[280px]">
                <div className="w-16 h-16 bg-primary-green text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-primary-green/20">
                  <Cpu size={32} />
                </div>
                <h4 className="text-4xl font-black text-dark-green tracking-tight">₹1,200</h4>
                <p className="text-[10px] font-black text-primary-green uppercase tracking-[0.2em] mt-1 whitespace-nowrap mb-4">Avg. Group Savings</p>
                
                {pendingRequests.length > 0 ? (
                  <button
                    onClick={handleTriggerInteractiveGroup}
                    disabled={localGrouping}
                    className="w-full py-3 bg-dark-green hover:bg-primary-green text-white font-black text-[10px] uppercase tracking-widest rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {localGrouping ? "Clustering..." : `Cluster ${pendingRequests.length} Village Demands`}
                  </button>
                ) : (
                  <div className="w-full py-2.5 bg-green-50 text-green-700 font-extrabold text-[10px] uppercase tracking-widest rounded-xl flex items-center justify-center gap-1.5">
                    <Check size={12} className="stroke-[3px]" /> Demands Synced
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right: Copy Content */}
          <div className="space-y-12 order-1 lg:order-2">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary-green/5 rounded-full border border-primary-green/10"
              >
                <Leaf className="text-primary-green" size={14} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-green">Collective Impact</span>
              </motion.div>
              
              <h2 className="text-5xl md:text-7xl font-display font-black text-dark-green leading-[0.9] tracking-tighter">
                The Intelligence Behind <br />
                <span className="text-primary-green">Village Grouping.</span>
              </h2>
              
              <p className="text-lg text-gray-500 max-w-lg leading-relaxed font-medium">
                Our AI model analyzes demand patterns across multiple villages to cluster requests, minimizing travel distance for providers and carbon footprint for the village.
              </p>
            </div>

            <div className="space-y-4">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bento-card p-6 bg-white flex items-center gap-6 group hover:translate-x-2 transition-transform"
                >
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg", step.color)}>
                    <step.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-dark-green mb-1">{step.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-6 flex items-center gap-12 border-t border-black/5">
              <div className="text-center">
                <p className="text-3xl font-black text-dark-green">35%</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Fuel Saved</p>
              </div>
              <div className="w-px h-12 bg-black/5" />
              <div className="text-center">
                <p className="text-3xl font-black text-dark-green">4,500+</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Successful Groups</p>
              </div>
              <div className="w-px h-12 bg-black/5" />
              <div className="text-center">
                <p className="text-3xl font-black text-dark-green">9.8/10</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Provider Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

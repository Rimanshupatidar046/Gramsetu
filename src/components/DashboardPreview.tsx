import { motion } from 'motion/react';
import { 
  BarChart3, Users, DollarSign, Leaf, 
  ChevronUp, Map as MapIcon, Calendar, 
  CheckCircle2, AlertCircle 
} from 'lucide-react';

const stats = [
  { label: 'कुल अनुरोध', value: '2,450', trend: '+12%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'उत्पन्न राजस्व', value: '₹14.2L', trend: '+18%', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'ईंधन की बचत', value: '3,200L', trend: '+24%', icon: Leaf, iconColor: 'text-emerald-500', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'सक्रिय गांव', value: '48', trend: '+4', icon: MapIcon, color: 'text-orange-600', bg: 'bg-orange-50' },
];

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="py-24 bg-beige/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-dark-green mb-6">
              <span className="text-primary-green">SaaS-स्तर एनालिटिक्स</span> के साथ <br /> प्रगति को ट्रैक करें
            </h2>
            <p className="text-gray-600 mb-10 max-w-lg leading-relaxed">
              प्रत्येक गांव को उनकी सामूहिक बचत, स्थिरता स्कोर और संसाधन उपयोग को ट्रैक करने के लिए एक समर्पित डैशबोर्ड मिलता है। वास्तविक दुनिया के प्रभाव के लिए वास्तविक समय डेटा।
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="glass p-6 rounded-2xl">
                  <div className={stat.bg + " w-10 h-10 rounded-xl flex items-center justify-center mb-4 " + stat.color}>
                    <stat.icon size={20} />
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-dark-green">{stat.value}</span>
                    <span className="text-[10px] font-bold text-primary-green bg-primary-green/10 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                      <ChevronUp size={8} /> {stat.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-[40px] p-8 shadow-2xl relative"
          >
            {/* Mock Dashboard UI */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-dark-green rounded-xl flex items-center justify-center text-white font-bold">GS</div>
                <div>
                  <h4 className="font-bold text-dark-green">खमगाँव गाँव</h4>
                  <p className="text-[10px] text-gray-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> लाइव अपडेट</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100"><Calendar size={14} /></div>
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100"><Users size={14} /></div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
               <div className="col-span-2 bg-gradient-to-br from-primary-green to-dark-green rounded-3xl p-6 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl" />
                 <p className="text-[10px] font-bold opacity-70 uppercase mb-1">आज की बचत</p>
                 <h3 className="text-3xl font-bold mb-4">₹12,450</h3>
                 <div className="flex gap-2">
                   <span className="px-2 py-1 bg-white/20 rounded-lg text-[10px] font-bold">+14% वृद्धि</span>
                   <span className="px-2 py-1 bg-white/20 rounded-lg text-[10px] font-bold">इको मोड ऑन</span>
                 </div>
               </div>
               <div className="bg-white border border-gray-100 rounded-3xl p-5 flex flex-col justify-between">
                 <p className="text-[10px] font-bold text-gray-400 uppercase">अलर्ट</p>
                 <div className="space-y-2">
                   <div className="w-full h-1 bg-primary-green/20 rounded-full overflow-hidden">
                     <div className="w-2/3 h-full bg-primary-green" />
                   </div>
                   <p className="text-[10px] font-bold text-dark-green">ग्रुप #4 तैयार</p>
                 </div>
               </div>
            </div>

            <div className="space-y-4">
               {[
                 { user: 'बाबू राव', service: 'ट्रैक्टर प्लुरल', time: '10:30 AM', status: 'समूहित', savings: '₹400' },
                 { user: 'सीता राम', service: 'पानी का टैंकर', time: '11:15 AM', status: 'लंबित', savings: '₹120' },
                 { user: 'ओम प्रकाश', service: 'मिस्त्री', time: '01:00 PM', status: 'पूर्ण', savings: '₹250' }
               ].map((job, idx) => (
                 <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white border border-gray-100 rounded-full" />
                      <div>
                        <p className="text-xs font-bold text-dark-green">{job.user}</p>
                        <p className="text-[10px] text-gray-400">{job.service}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-xs font-bold text-primary-green">{job.savings}</p>
                       <p className="text-[10px] text-gray-400">{job.status}</p>
                    </div>
                 </div>
               ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

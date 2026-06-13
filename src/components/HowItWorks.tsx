import { motion } from 'motion/react';
import { MousePointer2, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const steps = [
  {
    title: 'Request Service',
    desc: 'Choose from tractors, tankers, or mechanics via voice or text.',
    icon: MousePointer2,
    color: 'bg-green-100 text-green-600'
  },
  {
    title: 'AI Groups Requests',
    desc: 'Our engine identifies nearby farmers needing similar services.',
    icon: Users,
    color: 'bg-blue-100 text-blue-600'
  },
  {
    title: 'Optimized Delivery',
    desc: 'Provider follows an AI-guided route, saving fuel and time.',
    icon: CheckCircle2,
    color: 'bg-orange-100 text-orange-600'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-display font-bold text-dark-green mb-4">How It Works</h2>
          <p className="text-gray-500">Three simple steps to smarter rural living.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bento-card p-10 flex flex-col group hover:border-primary-green transition-all"
            >
              <div className={cn(step.color, "w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform")}>
                <step.icon size={28} />
              </div>
              <h3 className="text-2xl font-extrabold text-dark-green mb-4">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-10 flex-1">{step.desc}</p>
              <div className="flex items-center gap-2 text-primary-green font-black uppercase tracking-tighter text-sm">
                Get Started <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

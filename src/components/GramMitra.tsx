import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Sparkles, X, Send, Mic, Headphones } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function GramMitra() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Namaste! I am GramMitra. How can I help you today?' },
    { role: 'assistant', text: 'I see 3 tractors available in your village today. Booking together could save you ₹400.' }
  ]);

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-primary-green text-white rounded-full shadow-2xl shadow-primary-green/40 flex items-center justify-center group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageSquare size={28} />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-full bg-primary-green animate-ping opacity-20 pointer-events-none" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-28 right-8 z-[100] w-[380px] h-[550px] bg-white rounded-[2.5rem] overflow-hidden flex flex-col shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border border-white"
          >
            {/* Header */}
            <div className="p-8 bg-dark-green text-white">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-primary-green rounded-2xl flex items-center justify-center">
                    <Sparkles size={24} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary-green border-2 border-dark-green rounded-full shadow-lg" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg tracking-tight">GramMitra AI</h3>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary-green rounded-full animate-pulse" />
                    <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Optimizing Routes</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-beige/20">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "max-w-[85%] p-4 text-sm font-semibold",
                    msg.role === 'assistant' 
                      ? "bg-white rounded-[1.5rem] rounded-tl-none text-dark-green shadow-sm border border-black/5" 
                      : "bg-primary-green text-white rounded-[1.5rem] rounded-tr-none ml-auto shadow-lg shadow-primary-green/10"
                  )}
                >
                  {msg.text}
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-6 bg-white border-t border-black/5">
              <div className="flex items-center gap-3">
                <div className="flex-1 relative">
                   <input 
                    type="text" 
                    placeholder="Ask GramMitra..."
                    className="w-full pl-5 pr-12 py-4 bg-beige rounded-2xl border border-transparent focus:bg-white focus:border-primary-green outline-none transition-all text-sm font-bold text-dark-green placeholder:text-gray-400"
                   />
                   <Mic size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-green cursor-pointer" />
                </div>
                <button className="p-4 bg-dark-green text-white rounded-2xl shadow-xl hover:bg-primary-green transition-all active:scale-95">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

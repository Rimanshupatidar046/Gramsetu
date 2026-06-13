import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, CreditCard, Clock, FileText, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { SERVICES } from '../data/mockData';
import { cn } from '@/src/lib/utils';
import { useNotifications } from '../hooks/useNotifications';
import { useAuth } from '../contexts/AuthContext';

export default function BookingPage() {
  const navigate = useNavigate();
  const { serviceId } = useParams();
  const { user } = useAuth();
  const [agreed, setAgreed] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const { sendNotification } = useNotifications();
  
  const service = SERVICES.find(s => s.id === serviceId) || SERVICES[0];

  const handleBooking = async () => {
    if (!user) {
      alert("Please login to book services");
      return;
    }
    
    setIsBooking(true);

    try {
      // 1. Create order on the server
      const response = await fetch('/api/payments/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 300, // Advance payment amount
          currency: 'INR',
          receipt: `rcpt_${Date.now()}`
        })
      });

      const order = await response.json();

      if (!response.ok) {
        throw new Error(order.error || 'Failed to create order');
      }

      // 2. Open Razorpay Checkout
      const options = {
        key: ((import.meta as any).env?.VITE_RAZORPAY_KEY_ID) || '', // Public key (if provided)
        amount: order.amount,
        currency: order.currency,
        name: "GramSetu",
        description: `Advance for ${service.name}`,
        order_id: order.id,
        handler: async (response: any) => {
          // 3. Payment Successful
          await sendNotification({
            userId: user.uid,
            title: 'Payment Successful',
            message: `Advance payment of ₹300 for ${service.name} confirmed. Receipt: ${response.razorpay_payment_id}`,
            type: 'success'
          });

          // Simulate follow-up notifications
          setTimeout(async () => {
            await sendNotification({
              userId: user.uid,
              title: 'Network Optimized!',
              message: `Great news! We found 3 other farmers near your area. Fuel sharing active.`,
              type: 'success'
            });
          }, 3000);

          setTimeout(async () => {
            await sendNotification({
              userId: user.uid,
              title: 'Provider Assigned',
              message: `Ram Singh with his ${service.name} is on his way. Expected arrival: 45 mins.`,
              type: 'success'
            });
            setIsBooking(false);
            navigate('/'); 
          }, 6000);
        },
        prefill: {
          name: user.displayName || '',
          email: user.email || '',
        },
        theme: {
          color: "#1FA971",
        },
        modal: {
          ondismiss: () => setIsBooking(false)
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();

    } catch (error: any) {
      console.error("Payment error:", error);
      alert(error.message || "Payment initiation failed. Please try again.");
      setIsBooking(false);
    }
  };

  return (
    <div className="min-h-screen bg-beige pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-dark-green font-bold mb-8 hover:text-primary-green transition-colors"
        >
          <ArrowLeft size={20} /> Back to Services
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Reservation Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-8 bg-white rounded-[2.5rem] p-10 shadow-2xl border border-black/5"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${service.color}`}>
                <service.icon size={32} />
              </div>
              <div>
                <h1 className="text-3xl font-black text-dark-green">Confirm Booking</h1>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Requesting {service.name} Service</p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Terms & Conditions */}
              <div className="bg-beige/50 p-6 rounded-3xl border border-black/5">
                <h3 className="flex items-center gap-2 text-lg font-black text-dark-green mb-4">
                  <FileText className="text-primary-green" size={20} /> 
                  Terms & Conditions
                </h3>
                <ul className="space-y-3">
                  {[
                    'Shared fuel cost is split equally among grouped farmers.',
                    'Service provider will arrive within 2 hours of the scheduled time.',
                    'Wait times are optimized by GramMitra AI for maximum efficiency.',
                    'Cancellation must be done at least 1 hour before scheduled time.'
                  ].map((text, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-600 font-medium leading-relaxed">
                      <CheckCircle2 className="text-primary-green flex-shrink-0" size={16} />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Payment Info */}
              <div className="p-6 border-2 border-primary-green/20 rounded-3xl bg-green-50/50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-green rounded-2xl flex items-center justify-center text-white">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-dark-green">Booking Guarantee</h3>
                    <p className="text-sm text-gray-600 mt-1">To ensure provider commitment, a <span className="font-bold text-primary-green">50% Advance Payment</span> is required to confirm your booking.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 py-4 border-t border-gray-100">
                <input 
                  type="checkbox" 
                  id="agree" 
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-5 h-5 accent-primary-green rounded cursor-pointer"
                />
                <label htmlFor="agree" className="text-sm font-bold text-gray-500 cursor-pointer">
                  I agree to the 50% advance payment and service terms.
                </label>
              </div>

              <button 
                disabled={!agreed || isBooking}
                onClick={handleBooking}
                className={cn(
                  "w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3",
                  agreed && !isBooking 
                    ? "bg-dark-green text-white hover:bg-primary-green shadow-dark-green/20" 
                    : "bg-gray-100 text-gray-300 cursor-not-allowed shadow-none"
                )}
              >
                {isBooking ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full"
                    />
                    Processing...
                  </>
                ) : (
                  "Proceed to Payment (₹400.00)"
                )}
              </button>
            </div>
          </motion.div>

          {/* Side Info */}
          <div className="md:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-[2rem] p-8 border border-black/5 shadow-xl"
            >
              <div className="text-[10px] font-black text-gray-400 uppercase mb-4 tracking-widest text-center">Summary</div>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500 font-medium">Service Charge</span>
                  <span className="font-bold text-dark-green">₹750.00</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500 font-medium">AI Optimization</span>
                  <span className="font-bold text-primary-green">-₹150.00</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="font-bold text-dark-green">Total</span>
                  <span className="text-xl font-black text-dark-green">₹600.00</span>
                </div>
                <div className="p-3 bg-beige rounded-xl text-center">
                  <p className="text-[8px] font-bold text-gray-400 uppercase mb-1">Due Now (50%)</p>
                  <p className="text-lg font-black text-primary-green">₹300.00</p>
                </div>
              </div>
            </motion.div>

            <div className="p-6 bg-dark-green rounded-[2rem] text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <CreditCard size={18} />
                </div>
                <h4 className="font-bold text-sm">Secure Payment</h4>
              </div>
              <p className="text-xs opacity-60 leading-relaxed font-medium">
                Payments are processed through a secure village wallet system or UPI. Your money is held in escrow until the service is completed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

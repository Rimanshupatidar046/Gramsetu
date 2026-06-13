import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  ShoppingBag, 
  TrendingDown, 
  Sparkles, 
  Plus, 
  CheckCircle,
  Truck,
  Building,
  Target,
  ArrowRight,
  Info
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useNotifications } from '../hooks/useNotifications';

interface GroupOrder {
  id: string;
  name: string;
  type: 'fertilizer' | 'seeds' | 'machinery';
  product: string;
  village: string;
  pricePerBag: number;
  bulkDiscountPrice: number;
  currentPledged: number;
  targetPledged: number;
  participants: number;
  deliveryDays: number;
}

const INITIAL_GROUPS: GroupOrder[] = [
  {
    id: 'coop-1',
    name: 'Khamgaon Neem-Coated Urea Bulk Buy',
    type: 'fertilizer',
    product: 'IFFCO Neem Coated Super Urea',
    village: 'Khamgaon',
    pricePerBag: 550,
    bulkDiscountPrice: 380,
    currentPledged: 380,
    targetPledged: 500,
    participants: 12,
    deliveryDays: 3
  },
  {
    id: 'coop-2',
    name: 'Pipla High-Yield Cotton Seeds Cooperative',
    type: 'seeds',
    product: 'Hybrid Bt Cotton Seeds (Bag)',
    village: 'Pipla',
    pricePerBag: 850,
    bulkDiscountPrice: 650,
    currentPledged: 140,
    targetPledged: 200,
    participants: 7,
    deliveryDays: 5
  },
  {
    id: 'coop-3',
    name: 'Nidhal Organic NPK Fertilizers Group Order',
    type: 'fertilizer',
    product: 'Premium Organic NPK Fertilizer Mix',
    village: 'Nidhal',
    pricePerBag: 1200,
    bulkDiscountPrice: 900,
    currentPledged: 245,
    targetPledged: 300,
    participants: 14,
    deliveryDays: 4
  }
];

export default function FarmerCoopHub() {
  const { sendNotification } = useNotifications();
  const [groups, setGroups] = useState<GroupOrder[]>(INITIAL_GROUPS);
  
  // Pledge interactive state
  const [activePledgeId, setActivePledgeId] = useState<string | null>(null);
  const [pledgeQuantity, setPledgeQuantity] = useState<number>(10);
  
  // Custom Coop Group Form state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupProduct, setNewGroupProduct] = useState('');
  const [newGroupTarget, setNewGroupTarget] = useState<number>(300);
  const [newGroupPrice, setNewGroupPrice] = useState<number>(600);
  const [newGroupVillage, setNewGroupVillage] = useState('Khamgaon');
  const [newGroupType, setNewGroupType] = useState<'fertilizer' | 'seeds' | 'machinery'>('fertilizer');

  const handlePledgeCommit = (groupId: string) => {
    setGroups(prevGroups => 
      prevGroups.map(g => {
        if (g.id === groupId) {
          const updatedPledged = g.currentPledged + pledgeQuantity;
          const isTargetMet = updatedPledged >= g.targetPledged;
          
          if (isTargetMet) {
            sendNotification({
              userId: '1',
              title: 'Cooperative Target Met! 🎉',
              message: `Your pledge unlocked a bulk pricing discount! Saved ₹${Math.round(pledgeQuantity * (g.pricePerBag - g.bulkDiscountPrice))}.`,
              type: 'success'
            });
          } else {
            sendNotification({
              userId: '1',
              title: 'Pledge Confirmed 🤝',
              message: `Pledged ${pledgeQuantity} bags for "${g.name}". You saved on cooperative logistics!`,
              type: 'info'
            });
          }

          return {
            ...g,
            currentPledged: Math.min(updatedPledged, g.targetPledged),
            participants: g.participants + 1
          };
        }
        return g;
      })
    );
    setActivePledgeId(null);
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName || !newGroupProduct) return;

    const newGroup: GroupOrder = {
      id: `coop-${Date.now()}`,
      name: newGroupName,
      type: newGroupType,
      product: newGroupProduct,
      village: newGroupVillage,
      pricePerBag: newGroupPrice,
      bulkDiscountPrice: Math.round(newGroupPrice * 0.75), // 25% discount threshold
      currentPledged: pledgeQuantity,
      targetPledged: newGroupTarget,
      participants: 1,
      deliveryDays: 4
    };

    setGroups([newGroup, ...groups]);
    setShowCreateForm(false);
    
    // reset form fields
    setNewGroupName('');
    setNewGroupProduct('');

    sendNotification({
      userId: '1',
      title: 'Cooperative Group Published!',
      message: `Your new buying group for ${newGroupProduct} is now live in ${newGroupVillage}.`,
      type: 'success'
    });
  };

  return (
    <div className="min-h-screen bg-beige/30 pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.25em] text-primary-green">Cooperative Purchasing Ecosystem</span>
            <h1 className="text-4xl md:text-5xl font-display font-black text-dark-green tracking-tight mt-1">
              GramSetu Group Buying Hub
            </h1>
            <p className="text-sm font-medium text-gray-500 mt-2">
              Collaborate on seed & fertilizer orders with neighboring farms. Unify shipment quantities to cut heavy retail fees.
            </p>
          </div>
          
          <button
            onClick={() => setShowCreateForm(true)}
            className="px-6 py-3.5 bg-dark-green hover:bg-primary-green text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-dark-green/10 flex items-center gap-2 group transition-all"
          >
            <Plus size={16} /> Create Buying Group
          </button>
        </div>

        {/* Global Statistics Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Network Farmers Active', value: '42 Farms', desc: 'Across 3 villages', icon: Users, color: 'text-green-600 bg-green-50' },
            { label: 'Active Bulk Orders', value: `${groups.length}`, desc: 'Cooperative orders matching', icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
            { label: 'Cumulative Fleet Savings', value: '35%', desc: 'Saved on logistics', icon: TrendingDown, color: 'text-purple-600 bg-purple-50' },
            { label: 'Cooperative Delivery Run', value: 'Weekly Tuesdays', desc: 'Direct drop at local temple', icon: Truck, color: 'text-orange-600 bg-orange-50' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-black/5 shadow-md flex items-center gap-5">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0", stat.color)}>
                <stat.icon size={22} />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase text-gray-400 tracking-wider leading-none">{stat.label}</p>
                <h4 className="text-2xl font-black text-dark-green mt-1 tracking-tight leading-none">{stat.value}</h4>
                <p className="text-[10px] font-bold text-gray-400 mt-1">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Major Sections: Listing or New Group creation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Booking List */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-xl font-black text-dark-green tracking-tight px-1 uppercase text-xs tracking-widest text-gray-400">
              Active Cooperative Pools
            </h2>

            <div className="space-y-6">
              {groups.map((group) => {
                const percent = Math.min(Math.round((group.currentPledged / group.targetPledged) * 100), 100);
                const discountActive = percent >= 100;
                const activePrice = discountActive ? group.bulkDiscountPrice : group.pricePerBag;

                return (
                  <div key={group.id} className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary-green/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className={cn(
                            "px-2.5 py-1 rounded-xl text-[9px] font-black uppercase tracking-wider",
                            group.type === 'fertilizer' ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'
                          )}>
                            {group.type}
                          </span>
                          <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
                            <Building size={12} /> {group.village}
                          </span>
                        </div>
                        <h3 className="text-xl font-black text-dark-green tracking-tight mt-1.5 leading-snug">{group.name}</h3>
                        <p className="text-xs text-gray-400 font-bold mt-1">Material Brand: <span className="text-dark-green">{group.product}</span></p>
                      </div>

                      {/* Pricing block */}
                      <div className="text-right shrink-0">
                        <div className="flex items-center gap-2 justify-end">
                          <span className="text-xs text-gray-400 line-through font-bold">₹{group.pricePerBag}</span>
                          <span className="text-2xl font-black text-[#1fa971]">₹{group.bulkDiscountPrice}</span>
                        </div>
                        <p className="text-[9px] font-extrabold text-primary-green uppercase tracking-wider mt-0.5">Bulk Target price / bag</p>
                      </div>
                    </div>

                    {/* Progress Bar & Goals */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-dark-green">
                          <Target size={14} className="text-gray-400" />
                          <span>Pledged Order Status: <span className="font-extrabold text-[#1fa971]">{group.currentPledged}</span> / {group.targetPledged} Bags</span>
                        </div>
                        <span className="font-black text-dark-green bg-beige/50 px-2.5 py-1 rounded-lg border border-black/5">{percent}% Reached</span>
                      </div>
                      
                      <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden flex">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-1000",
                            discountActive ? "bg-primary-green" : "bg-gradient-to-r from-orange-400 to-primary-green"
                          )} 
                          style={{ width: `${percent}%` }}
                        />
                      </div>

                      <div className="flex justify-between text-[10px] font-bold text-gray-400">
                        <span>Pledge Minimum: 1 Bag</span>
                        <span className="flex items-center gap-1 text-[#1fa971]">
                          <Sparkles size={11} /> 100% Target unlocks ₹{group.pricePerBag - group.bulkDiscountPrice} instant discounts!
                        </span>
                      </div>
                    </div>

                    {/* Footer Interactions */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-gray-100">
                      <div className="flex items-center gap-4 text-xs font-bold text-gray-400">
                        <span className="flex items-center gap-1.5 select-none">
                          <Users size={14} /> <span className="font-extrabold text-dark-green">{group.participants} Farmers Joined</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5 select-none">
                          <Truck size={14} /> Delivered in {group.deliveryDays} days
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        {activePledgeId === group.id ? (
                          <div className="flex items-center gap-2 bg-beige/30 p-1 px-3 rounded-2xl border border-black/5 animate-fade-in">
                            <span className="text-[10px] font-black uppercase text-dark-green mr-1">Bags:</span>
                            <input 
                              type="number" 
                              min="5" 
                              max="100" 
                              step="5"
                              value={pledgeQuantity} 
                              onChange={(e) => setPledgeQuantity(parseInt(e.target.value) || 5)} 
                              className="w-16 bg-white border border-black/5 hover:border-primary-green rounded-xl py-1 px-2 text-center text-xs font-bold text-dark-green outline-none"
                            />
                            <button
                              onClick={() => handlePledgeCommit(group.id)}
                              className="p-2 px-4 bg-primary-green text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-dark-green cursor-pointer transition-colors"
                            >
                              Pledge
                            </button>
                            <button
                              onClick={() => setActivePledgeId(null)}
                              className="p-2 text-gray-400 hover:text-dark-green text-[10px] font-bold"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => { setActivePledgeId(group.id); setPledgeQuantity(15); }}
                            className="p-3 px-6 bg-beige hover:bg-dark-green hover:text-white rounded-2xl text-xs font-black uppercase tracking-widest text-dark-green transition-all shadow-sm flex items-center gap-1"
                          >
                            Pledge Demands <ArrowRight size={12} />
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick-Access Info Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Savings Calculator Widget */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-green/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#1fa971]/10 rounded-xl flex items-center justify-center text-primary-green">
                  <Info size={18} />
                </div>
                <h2 className="font-bold text-dark-green text-lg tracking-tight">Ecosystem Logistics</h2>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-beige/20 rounded-2xl border border-black/[0.02]">
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-[#1fa971] mb-1">Direct from Supplier Drop</h4>
                  <p className="text-xs text-gray-500 font-bold leading-normal">
                    By merging our storage targets directly, we eliminate the local middle-man. Truck deliveries unload at Khamgaon Gram Panchayat.
                  </p>
                </div>

                <div className="p-4 bg-beige/20 rounded-2xl border border-black/[0.02]">
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-blue-500 mb-1">Zero Cost Delivery</h4>
                  <p className="text-xs text-gray-500 font-bold leading-normal">
                    Since the transport vehicle runs a dedicated weekly circuit on Tuesdays, delivery charges are completely waived off for collective groups!
                  </p>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl text-xs font-bold text-orange-700 leading-normal flex items-start gap-3">
                  <span className="text-base">💡</span>
                  <div>
                    <p className="font-extrabold uppercase text-[9px] tracking-wider mb-1">Upcoming Sowing Deadline</p>
                    <p className="text-[11px] leading-tight text-orange-600/90">
                      Urea order closes on Monday evening to ensure delivery at weekly farmers markets. Join active groups today.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Create Buying Group Dialog Modal */}
      <AnimatePresence>
        {showCreateForm && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-6">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2.5rem] border border-black/5 shadow-2xl p-8 max-w-md w-full relative"
            >
              <h3 className="text-2xl font-black text-dark-green tracking-tight mb-2">Create Cooperative Group</h3>
              <p className="text-xs text-gray-400 font-bold mb-6">Initialize a shared bulk-buy with local farmers to unlock wholesale pricing.</p>

              <form onSubmit={handleCreateGroup} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Group Booking Title</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Khamgaon Wheat HD2967 Bulk Order" 
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    className="w-full bg-beige/30 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Product Specification</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Bharat Beej Wheat HD2967 Bags" 
                    value={newGroupProduct}
                    onChange={(e) => setNewGroupProduct(e.target.value)}
                    className="w-full bg-beige/30 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Est. Retail Price / Bag</label>
                    <input 
                      type="number" 
                      required
                      min="100"
                      value={newGroupPrice}
                      onChange={(e) => setNewGroupPrice(parseInt(e.target.value) || 0)}
                      className="w-full bg-beige/30 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Target Bag Quantity</label>
                    <input 
                      type="number" 
                      required
                      min="50"
                      value={newGroupTarget}
                      onChange={(e) => setNewGroupTarget(parseInt(e.target.value) || 50)}
                      className="w-full bg-beige/30 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Material Type</label>
                    <select 
                      value={newGroupType}
                      onChange={(e: any) => setNewGroupType(e.target.value)}
                      className="w-full bg-beige/30 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                    >
                      <option value="fertilizer">Fertilizers</option>
                      <option value="seeds">Seeds</option>
                      <option value="machinery">Machinery Parts</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Target Village Unit</label>
                    <select 
                      value={newGroupVillage}
                      onChange={(e) => setNewGroupVillage(e.target.value)}
                      className="w-full bg-beige/30 rounded-xl px-4 py-3 text-xs font-bold text-dark-green outline-none border border-black/5"
                    >
                      <option value="Khamgaon">Khamgaon</option>
                      <option value="Pipla">Pipla</option>
                      <option value="Nidhal">Nidhal</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 bg-primary-green hover:bg-dark-green text-white font-black text-[10px] uppercase tracking-widest rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Publish Coop Pool
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="px-6 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-500 font-extrabold text-[10px] uppercase tracking-widest rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

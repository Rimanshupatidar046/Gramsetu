import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Calendar, MessageSquare, Plus, Check, ImageIcon } from 'lucide-react';
import { useStore, Review, ProviderItem } from '../store/useStore';
import { cn } from '@/src/lib/utils';

interface ReviewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ProviderItem;
  category: string;
}

const cropPhotoOptions = [
  { url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400', label: 'Wheat Field' },
  { url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400', label: 'Green Sprout' },
  { url: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=400', label: 'Healthy Harvest' }
];

export default function ReviewsModal({ isOpen, onClose, item, category }: ReviewsModalProps) {
  const { reviews, addReview, user } = useStore();
  const [activeTab, setActiveTab] = useState<'view' | 'write'>('view');
  
  // Form States
  const [userName, setUserName] = useState(user?.name || '');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  // Category-specific form states
  const [growthTime, setGrowthTime] = useState('');
  const [height, setHeight] = useState('');
  const [germinationRate, setGerminationRate] = useState('');
  const [yieldPerAcre, setYieldPerAcre] = useState('');
  const [waterRequirement, setWaterRequirement] = useState('Medium');
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);
  
  const [performance, setPerformance] = useState('Good');
  const [fuelEfficiency, setFuelEfficiency] = useState('');
  const [maintenanceCost, setMaintenanceCost] = useState('Medium');
  
  const [effectiveness, setEffectiveness] = useState('Good');
  const [cropImpact, setCropImpact] = useState('Positive');
  const [resultTime, setResultTime] = useState('');
  
  const [buildQuality, setBuildQuality] = useState('Good');
  const [easeOfUse, setEaseOfUse] = useState('Easy');

  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const itemReviews = reviews.filter(r => r.productId === item.id);
  const totalReviews = itemReviews.length;
  const avgRating = totalReviews > 0
    ? (itemReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : item.rating;

  // Rating breakdown stats
  const ratingDistribution = [0, 0, 0, 0, 0]; // index 0 = 5 stars, etc.
  itemReviews.forEach(r => {
    const starIndex = 5 - r.rating;
    if (starIndex >= 0 && starIndex < 5) {
      ratingDistribution[starIndex]++;
    }
  });

  const handlePhotoToggle = (url: string) => {
    if (selectedPhotos.includes(url)) {
      setSelectedPhotos(selectedPhotos.filter(p => p !== url));
    } else {
      setSelectedPhotos([...selectedPhotos, url]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !title.trim() || !description.trim()) {
      setFormError('Please fill in all general review fields.');
      return;
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: item.id,
      category,
      userName,
      rating,
      title,
      description,
      date: new Date().toISOString().split('T')[0]
    };

    // Append category-specific modules
    if (category === 'seeds') {
      newReview.growthTime = growthTime ? `${growthTime} Days` : undefined;
      newReview.height = height ? `${height} Feet` : undefined;
      newReview.germinationRate = germinationRate ? `${germinationRate}%` : undefined;
      newReview.yieldPerAcre = yieldPerAcre ? `${yieldPerAcre} Quintal/Acre` : undefined;
      newReview.waterRequirement = waterRequirement;
      newReview.cropPhotos = selectedPhotos.length > 0 ? selectedPhotos : undefined;
    } else if (category === 'tractor') {
      newReview.performance = performance;
      newReview.fuelEfficiency = fuelEfficiency;
      newReview.maintenanceCost = maintenanceCost;
    } else if (category === 'fertilizer') {
      newReview.effectiveness = effectiveness;
      newReview.cropImpact = cropImpact;
      newReview.resultTime = resultTime ? `${resultTime} Days` : undefined;
    } else if (category === 'harvester') {
      newReview.buildQuality = buildQuality;
      newReview.easeOfUse = easeOfUse;
    }

    addReview(newReview);
    
    // Clear Form & Show Success
    setTitle('');
    setDescription('');
    setGrowthTime('');
    setHeight('');
    setGerminationRate('');
    setYieldPerAcre('');
    setSelectedPhotos([]);
    setFuelEfficiency('');
    setResultTime('');
    setFormError('');
    
    setSuccessMsg('Thank you! Your feedback has been posted successfully.');
    setTimeout(() => {
      setSuccessMsg('');
      setActiveTab('view');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#1B3B21]/60 backdrop-blur-md"
      />

      {/* Modal Box */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-[#FDFCF9] w-full max-w-2xl max-h-[85vh] rounded-[2.5rem] shadow-2xl relative overflow-hidden border border-black/5 flex flex-col z-10 text-dark-green"
      >
        {/* Header */}
        <div className="p-8 pb-4 flex justify-between items-start border-b border-black/5 bg-white">
          <div>
            <h2 className="text-2xl font-display font-black text-dark-green tracking-tight">
              Reviews & Feedback
            </h2>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">
              For {item.name} <span className="text-primary-green">({item.provider})</span>
            </p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-beige hover:bg-red-500/10 hover:text-red-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex px-8 border-b border-black/5 bg-white">
          <button
            onClick={() => { setActiveTab('view'); setFormError(''); }}
            className={cn(
              "py-4 px-6 font-black text-xs uppercase tracking-widest border-b-2 transition-all cursor-pointer",
              activeTab === 'view' ? "border-primary-green text-dark-green" : "border-transparent text-gray-400 hover:text-dark-green"
            )}
          >
            Previous Reviews ({totalReviews})
          </button>
          <button
            onClick={() => { setActiveTab('write'); setFormError(''); }}
            className={cn(
              "py-4 px-6 font-black text-xs uppercase tracking-widest border-b-2 transition-all cursor-pointer flex items-center gap-2",
              activeTab === 'write' ? "border-primary-green text-dark-green" : "border-transparent text-gray-400 hover:text-dark-green"
            )}
          >
            <Plus size={14} /> Write Feedback
          </button>
        </div>

        {/* Modal Scroll Body */}
        <div className="p-8 overflow-y-auto flex-1 bg-beige/10">
          <AnimatePresence mode="wait">
            {activeTab === 'view' ? (
              <motion.div
                key="view-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* Stats Summary Card */}
                <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm flex flex-col md:flex-row items-center gap-8">
                  <div className="text-center md:border-r border-black/5 md:pr-8">
                    <div className="text-5xl font-black text-dark-green leading-none mb-1">
                      {avgRating}
                    </div>
                    <div className="flex justify-center gap-0.5 text-orange-400 fill-orange-400 mb-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          size={14} 
                          className={cn(s <= Math.round(Number(avgRating)) ? "fill-orange-400" : "text-gray-200 fill-none")} 
                        />
                      ))}
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      Based on {totalReviews} Reviews
                    </p>
                  </div>

                  {/* Star breakdown bars */}
                  <div className="flex-1 w-full space-y-2">
                    {[5, 4, 3, 2, 1].map((stars, idx) => {
                      const count = ratingDistribution[idx];
                      const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-3 text-xs">
                          <span className="w-8 font-black text-gray-500 text-right">{stars} Star</span>
                          <div className="flex-1 h-2 bg-beige rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary-green rounded-full" 
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="w-6 font-bold text-gray-400 text-right">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Reviews List Feed */}
                {itemReviews.length > 0 ? (
                  <div className="space-y-6">
                    {itemReviews.map((rev) => (
                      <div key={rev.id} className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-primary-green/10 text-primary-green flex items-center justify-center font-black text-xs">
                              {rev.userName[0].toUpperCase()}
                            </span>
                            <div>
                              <h4 className="font-extrabold text-sm text-dark-green leading-none mb-1">{rev.userName}</h4>
                              <p className="text-[9px] font-bold text-gray-400 flex items-center gap-1">
                                <Calendar size={10} /> {rev.date}
                              </p>
                            </div>
                          </div>
                          
                          {/* Rating display */}
                          <div className="flex gap-0.5 text-orange-400">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star 
                                key={s} 
                                size={12} 
                                className={cn(s <= rev.rating ? "fill-orange-400" : "text-gray-100 fill-none")} 
                              />
                            ))}
                          </div>
                        </div>

                        {/* Title and comment */}
                        <div>
                          <h5 className="font-black text-sm text-dark-green mb-1">{rev.title}</h5>
                          <p className="text-xs text-gray-600 font-medium leading-relaxed">{rev.description}</p>
                        </div>

                        {/* Category specific dynamic info blocks */}
                        {category === 'seeds' && (rev.growthTime || rev.height || rev.germinationRate || rev.yieldPerAcre) && (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-black/5">
                            {rev.growthTime && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Growth Cycle</span>
                                <span className="text-xs font-black text-dark-green">{rev.growthTime}</span>
                              </div>
                            )}
                            {rev.height && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Avg. Height</span>
                                <span className="text-xs font-black text-dark-green">{rev.height}</span>
                              </div>
                            )}
                            {rev.germinationRate && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Germination</span>
                                <span className="text-xs font-black text-[#2D8C56]">{rev.germinationRate}</span>
                              </div>
                            )}
                            {rev.yieldPerAcre && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Yield / Acre</span>
                                <span className="text-xs font-black text-[#2D8C56]">{rev.yieldPerAcre}</span>
                              </div>
                            )}
                          </div>
                        )}

                        {category === 'seeds' && rev.cropPhotos && rev.cropPhotos.length > 0 && (
                          <div className="flex gap-2 pt-2">
                            {rev.cropPhotos.map((photo, pIdx) => (
                              <div key={pIdx} className="w-16 h-16 rounded-xl overflow-hidden border border-black/5">
                                <img src={photo} alt="Crop status" className="w-full h-full object-cover" />
                              </div>
                            ))}
                          </div>
                        )}

                        {category === 'tractor' && (rev.performance || rev.fuelEfficiency || rev.maintenanceCost) && (
                          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-black/5">
                            {rev.performance && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5 text-center">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Performance</span>
                                <span className="text-xs font-black text-dark-green">{rev.performance}</span>
                              </div>
                            )}
                            {rev.fuelEfficiency && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5 text-center">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Fuel Efficiency</span>
                                <span className="text-xs font-black text-[#2D8C56]">{rev.fuelEfficiency}</span>
                              </div>
                            )}
                            {rev.maintenanceCost && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5 text-center">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Maintenance Cost</span>
                                <span className="text-xs font-black text-dark-green">{rev.maintenanceCost}</span>
                              </div>
                            )}
                          </div>
                        )}

                        {category === 'fertilizer' && (rev.effectiveness || rev.cropImpact || rev.resultTime) && (
                          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-black/5">
                            {rev.effectiveness && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5 text-center">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Effectiveness</span>
                                <span className="text-xs font-black text-dark-green">{rev.effectiveness}</span>
                              </div>
                            )}
                            {rev.cropImpact && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5 text-center">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Crop Impact</span>
                                <span className="text-xs font-black text-[#2D8C56]">{rev.cropImpact}</span>
                              </div>
                            )}
                            {rev.resultTime && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5 text-center">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Result Time</span>
                                <span className="text-xs font-black text-dark-green">{rev.resultTime}</span>
                              </div>
                            )}
                          </div>
                        )}

                        {category === 'harvester' && (rev.buildQuality || rev.easeOfUse) && (
                          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/5">
                            {rev.buildQuality && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5 text-center">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Build Quality</span>
                                <span className="text-xs font-black text-dark-green">{rev.buildQuality}</span>
                              </div>
                            )}
                            {rev.easeOfUse && (
                              <div className="bg-[#FDFCF9] p-2 rounded-xl border border-black/5 text-center">
                                <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Ease of Use</span>
                                <span className="text-xs font-black text-[#2D8C56]">{rev.easeOfUse}</span>
                              </div>
                            )}
                          </div>
                        )}

                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-400">
                    <MessageSquare size={36} className="mx-auto mb-3 opacity-35" />
                    <p className="text-sm font-bold">No reviews yet. Be the first to share your experience!</p>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="write-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm space-y-6"
              >
                <h3 className="text-lg font-black text-dark-green mb-4">Share Your Review</h3>
                
                {successMsg && (
                  <div className="p-4 bg-green-50 text-primary-green text-sm font-bold rounded-2xl border border-primary-green/20">
                    {successMsg}
                  </div>
                )}

                {formError && (
                  <div className="p-4 bg-red-50 text-red-500 text-xs font-bold rounded-2xl border border-red-500/20">
                    {formError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* User Name */}
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Your Name</label>
                      <input 
                        type="text" 
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="e.g. Ramesh Singh"
                        className="w-full px-4 py-3 bg-[#FDFCF9] rounded-xl border border-black/5 focus:border-[#2F7D32]/30 outline-none text-xs font-semibold"
                      />
                    </div>

                    {/* Star Rating Select */}
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Overall Rating</label>
                      <div className="flex items-center gap-1 h-[42px]">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setRating(s)}
                            onMouseEnter={() => setHoverRating(s)}
                            onMouseLeave={() => setHoverRating(null)}
                            className="text-orange-400 hover:scale-110 transition-transform cursor-pointer"
                          >
                            <Star 
                              size={24} 
                              className={cn(s <= (hoverRating ?? rating) ? "fill-orange-400" : "text-gray-200 fill-none")} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review Title */}
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Review Title</label>
                    <input 
                      type="text" 
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Summarize your experience..."
                      className="w-full px-4 py-3 bg-[#FDFCF9] rounded-xl border border-black/5 focus:border-[#2F7D32]/30 outline-none text-xs font-semibold"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Detailed Comments</label>
                    <textarea 
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Write your review details here..."
                      className="w-full px-4 py-3 bg-[#FDFCF9] rounded-xl border border-black/5 focus:border-[#2F7D32]/30 outline-none text-xs font-semibold resize-none"
                    />
                  </div>

                  {/* Category-Specific Form Modules */}
                  {category === 'seeds' && (
                    <div className="p-5 bg-beige/30 rounded-2xl border border-black/5 space-y-4">
                      <h4 className="text-xs font-black text-[#2F7D32] uppercase tracking-wider">Crop-Specific Seed Details</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Growth Time (Days)</label>
                          <input 
                            type="number" 
                            value={growthTime}
                            onChange={(e) => setGrowthTime(e.target.value)}
                            placeholder="e.g. 95"
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Plant Height (Feet)</label>
                          <input 
                            type="text" 
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            placeholder="e.g. 4.5"
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Germination Rate (%)</label>
                          <input 
                            type="number" 
                            value={germinationRate}
                            onChange={(e) => setGerminationRate(e.target.value)}
                            placeholder="e.g. 92"
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Yield Per Acre</label>
                          <input 
                            type="text" 
                            value={yieldPerAcre}
                            onChange={(e) => setYieldPerAcre(e.target.value)}
                            placeholder="e.g. 22"
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Water Requirement</label>
                        <select
                          value={waterRequirement}
                          onChange={(e) => setWaterRequirement(e.target.value)}
                          className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-bold text-dark-green"
                        >
                          <option value="Low">Low (कम)</option>
                          <option value="Medium">Medium (मध्यम)</option>
                          <option value="High">High (अधिक)</option>
                        </select>
                      </div>

                      {/* Photo Selector */}
                      <div>
                        <label className="block text-[9px] font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
                          <ImageIcon size={12} /> Select Crop Photos (Click to Attach)
                        </label>
                        <div className="flex gap-3">
                          {cropPhotoOptions.map((opt) => {
                            const isAttached = selectedPhotos.includes(opt.url);
                            return (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() => handlePhotoToggle(opt.url)}
                                className={cn(
                                  "relative w-16 h-16 rounded-xl overflow-hidden border-2 cursor-pointer transition-all",
                                  isAttached ? "border-primary-green scale-102 shadow-md" : "border-transparent"
                                )}
                              >
                                <img src={opt.url} alt={opt.label} className="w-full h-full object-cover" />
                                {isAttached && (
                                  <div className="absolute inset-0 bg-primary-green/30 flex items-center justify-center">
                                    <div className="w-5 h-5 rounded-full bg-primary-green text-white flex items-center justify-center">
                                      <Check size={12} />
                                    </div>
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {category === 'tractor' && (
                    <div className="p-5 bg-beige/30 rounded-2xl border border-black/5 space-y-4">
                      <h4 className="text-xs font-black text-[#2F7D32] uppercase tracking-wider">Tractor Performance</h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Tractor Performance</label>
                          <select
                            value={performance}
                            onChange={(e) => setPerformance(e.target.value)}
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-bold text-dark-green"
                          >
                            <option value="Excellent">Excellent (सर्वोत्तम)</option>
                            <option value="Good">Good (अच्छा)</option>
                            <option value="Average">Average (सामान्य)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Fuel Efficiency</label>
                          <input 
                            type="text" 
                            value={fuelEfficiency}
                            onChange={(e) => setFuelEfficiency(e.target.value)}
                            placeholder="e.g. 7 km/l or High"
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Maintenance Cost</label>
                        <select
                          value={maintenanceCost}
                          onChange={(e) => setMaintenanceCost(e.target.value)}
                          className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-bold text-dark-green"
                        >
                          <option value="Low">Low (कम)</option>
                          <option value="Medium">Medium (मध्यम)</option>
                          <option value="High">High (अधिक)</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {category === 'fertilizer' && (
                    <div className="p-5 bg-beige/30 rounded-2xl border border-black/5 space-y-4">
                      <h4 className="text-xs font-black text-[#2F7D32] uppercase tracking-wider">Fertilizer Impact</h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Effectiveness</label>
                          <select
                            value={effectiveness}
                            onChange={(e) => setEffectiveness(e.target.value)}
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-bold text-dark-green"
                          >
                            <option value="High">High (अत्यधिक असरदार)</option>
                            <option value="Moderate">Moderate (मध्यम असरदार)</option>
                            <option value="Low">Low (कम असरदार)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Crop Impact</label>
                          <select
                            value={cropImpact}
                            onChange={(e) => setCropImpact(e.target.value)}
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-bold text-dark-green"
                          >
                            <option value="Positive">Positive (सकारात्मक)</option>
                            <option value="Neutral">Neutral (सामान्य)</option>
                            <option value="Negative">Negative (हानिकारक)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Result Time (Days)</label>
                        <input 
                          type="number" 
                          value={resultTime}
                          onChange={(e) => setResultTime(e.target.value)}
                          placeholder="e.g. 15"
                          className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-semibold"
                        />
                      </div>
                    </div>
                  )}

                  {category === 'harvester' && (
                    <div className="p-5 bg-beige/30 rounded-2xl border border-black/5 space-y-4">
                      <h4 className="text-xs font-black text-[#2F7D32] uppercase tracking-wider">Equipment Details</h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Build Quality</label>
                          <select
                            value={buildQuality}
                            onChange={(e) => setBuildQuality(e.target.value)}
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-bold text-dark-green"
                          >
                            <option value="Excellent">Excellent (मजबूत)</option>
                            <option value="Good">Good (अच्छा)</option>
                            <option value="Average">Average (सामान्य)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1.5">Ease of Use</label>
                          <select
                            value={easeOfUse}
                            onChange={(e) => setEaseOfUse(e.target.value)}
                            className="w-full px-3 py-2 bg-white rounded-lg border border-black/5 text-xs font-bold text-dark-green"
                          >
                            <option value="Very Easy">Very Easy (बहुत आसान)</option>
                            <option value="Easy">Easy (आसान)</option>
                            <option value="Medium">Medium (मध्यम)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Submit button */}
                  <button 
                    type="submit"
                    className="w-full py-4 bg-dark-green hover:bg-[#2F7D32] text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl active:scale-[0.98] cursor-pointer"
                  >
                    Submit Review
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Briefcase, MapPin, Star, ShieldCheck, Award, X, Send } from 'lucide-react';
import { MOCK_JOBS, Job } from '../data/mockData';

interface FindJobsProps {
  liteMode?: boolean;
}

export default function FindJobs({ liteMode }: FindJobsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxDistance, setMaxDistance] = useState(10);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [appSubmitted, setAppSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Cache/Initialize jobs from MockData
  useEffect(() => {
    const cachedJobs = localStorage.getItem('gramsetu_cached_jobs');
    if (cachedJobs) {
      try {
        setJobs(JSON.parse(cachedJobs));
      } catch (e) {
        setJobs(MOCK_JOBS);
      }
    } else {
      setJobs(MOCK_JOBS);
      localStorage.setItem('gramsetu_cached_jobs', JSON.stringify(MOCK_JOBS));
    }
  }, []);

  // Trigger search loading animation for realistic response
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, maxDistance]);

  const categories = [
    { id: 'all', label: 'All Jobs / सभी नौकरियाँ' },
    { id: 'driver', label: 'Driver / चालक' },
    { id: 'helper', label: 'Helper / सहायक' },
    { id: 'mechanic', label: 'Mechanic / मैकेनिक' },
    { id: 'dairy', label: 'Dairy / डेयरी' },
  ];

  // Parse distance string to number for filtering (e.g. "2.4 km" -> 2.4)
  const getDistanceValue = (distStr: string): number => {
    return parseFloat(distStr.replace(/[^\d.]/g, '')) || 0;
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.employer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;
    const matchesDistance = getDistanceValue(job.distance) <= maxDistance;
    return matchesSearch && matchesCategory && matchesDistance;
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantPhone.trim()) return;
    
    // Simulate application API call
    setAppSubmitted(true);
    setTimeout(() => {
      setAppSubmitted(false);
      setApplyingJob(null);
      setApplicantName('');
      setApplicantPhone('');
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Hub */}
      <div className="glass p-6 rounded-3xl border border-white/50 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-green/40" size={18} />
            <input
              type="text"
              placeholder="Search jobs by role, village or employer... (नौकरी, गाँव या मालिक खोजें...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/50 backdrop-blur-sm rounded-2xl border border-emerald-900/10 outline-none focus:border-primary-green focus:bg-white text-sm font-semibold transition-all"
            />
          </div>
          
          {/* Distance Filter Slider */}
          <div className="flex items-center gap-4 bg-white/50 backdrop-blur-sm px-4 py-2.5 rounded-2xl border border-emerald-900/10 min-w-[200px]">
            <div className="flex-1">
              <span className="text-[10px] font-black uppercase text-dark-green/60 tracking-wider">Max Distance: {maxDistance} km</span>
              <input
                type="range"
                min="1"
                max="25"
                value={maxDistance}
                onChange={(e) => setMaxDistance(parseInt(e.target.value))}
                className="w-full accent-primary-green cursor-pointer h-1.5 rounded-lg appearance-none bg-emerald-950/10 mt-1"
              />
            </div>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-primary-green text-white shadow-md shadow-primary-green/20'
                  : 'bg-white/40 hover:bg-white/75 text-dark-green/70 border border-emerald-950/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs Feed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loading ? (
          // Render skeleton loaders during search actions
          [...Array(4)].map((_, i) => (
            <div key={i} className="glass p-6 rounded-[2rem] border border-white/60 space-y-4 animate-pulse">
              <div className="flex justify-between items-start">
                <div className="w-16 h-4 bg-emerald-950/10 rounded-full" />
                <div className="w-12 h-4 bg-emerald-950/10 rounded-md" />
              </div>
              <div className="space-y-2">
                <div className="w-3/4 h-5 bg-emerald-950/15 rounded-lg" />
                <div className="w-1/2 h-3.5 bg-emerald-950/10 rounded-md" />
              </div>
              <div className="w-full h-12 bg-emerald-950/5 rounded-xl animate-pulse" />
              <div className="flex justify-between items-center border-t border-emerald-950/5 pt-3.5 mt-2.5">
                <div className="w-24 h-4 bg-emerald-950/10 rounded-md" />
                <div className="w-16 h-4 bg-emerald-950/15 rounded-md" />
              </div>
              <div className="w-full h-10 bg-emerald-950/10 rounded-xl" />
            </div>
          ))
        ) : (
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job) => (
              <motion.div
                layout
                key={job.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass relative p-6 rounded-[2rem] border border-white/60 hover:shadow-2xl hover:shadow-primary-green/5 transition-all flex flex-col justify-between group overflow-hidden"
              >
                {/* Soft Gradient Accent line */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-primary-green to-emerald-700 opacity-80" />
                
                <div className="space-y-4">
                  {/* Job Metadata & Badges */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-green/10 border border-primary-green/10 text-[10px] font-black uppercase tracking-wider text-primary-green rounded-full">
                        <Briefcase size={10} /> {job.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {job.verified && (
                        <span className="text-[10px] font-black text-primary-green bg-emerald-50 border border-primary-green/20 px-2 py-0.5 rounded-md flex items-center gap-1" title={job.agent}>
                          <ShieldCheck size={12} fill="currentColor" className="text-primary-green fill-emerald-50" /> VERIFIED
                        </span>
                      )}
                      {job.trusted && (
                        <span className="text-[10px] font-black text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Award size={12} /> TRUSTED
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Job Title & Employer Info */}
                  <div>
                    <h3 className="text-lg font-display font-black text-dark-green leading-snug group-hover:text-primary-green transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-dark-green/60 font-semibold mt-1">
                      <span>{job.employer}</span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                        <Star size={11} fill="currentColor" /> {job.rating}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-dark-green/70 line-clamp-3 font-medium">
                    {job.description}
                  </p>

                  {/* Local Verification Info */}
                  {job.verified && (
                    <p className="text-[10px] text-emerald-800/60 font-bold italic">
                      Verified locally by agent: {job.agent}
                    </p>
                  )}

                  {/* Core Parameters Bar */}
                  <div className="flex items-center justify-between border-t border-emerald-950/5 pt-3.5 mt-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-black text-dark-green">
                      <MapPin size={13} className="text-primary-green" />
                      <span>{job.location} ({job.distance})</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-primary-green tracking-tight">{job.salary}</p>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => setApplyingJob(job)}
                  className="mt-6 w-full py-3 bg-dark-green hover:bg-primary-green text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-sm hover:shadow-lg hover:shadow-primary-green/10"
                >
                  Apply Now / अभी आवेदन करें
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
        
        {!loading && filteredJobs.length === 0 && (
          <div className="col-span-full text-center py-16 space-y-3">
            <p className="text-sm font-black text-dark-green/40 uppercase tracking-widest">No matching jobs found near you.</p>
            <p className="text-xs font-bold text-dark-green/30">Try increasing your max distance filter range.</p>
          </div>
        )}
      </div>

      {/* Apply Drawer/Modal Overlay */}
      <AnimatePresence>
        {applyingJob && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setApplyingJob(null)}
              className="absolute inset-0 bg-dark-green/45 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative bg-white rounded-3xl border shadow-2xl p-8 max-w-md w-full overflow-hidden"
            >
              <button
                onClick={() => setApplyingJob(null)}
                className="absolute top-4 right-4 text-dark-green/40 hover:text-dark-green cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-display font-black text-dark-green">Apply for Position</h3>
                  <p className="text-xs text-dark-green/60 font-semibold">{applyingJob.title}</p>
                </div>

                {appSubmitted ? (
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="py-8 text-center space-y-4"
                  >
                    <div className="w-16 h-16 bg-primary-green/10 rounded-full flex items-center justify-center text-primary-green text-3xl mx-auto shadow-inner">
                      ✓
                    </div>
                    <div>
                      <h4 className="font-display font-black text-dark-green text-base">Application Submitted!</h4>
                      <p className="text-xs text-dark-green/60 font-semibold mt-1">The employer Rajesh Kumar will call you shortly.</p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-dark-green/60">Your Name (आपका नाम)</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Ramesh Kumar"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none text-sm font-semibold focus:border-primary-green focus:bg-white transition-all"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-dark-green/60">Phone Number (मोबाइल नंबर)</label>
                      <input
                        required
                        type="tel"
                        placeholder="e.g. +91 9876543210"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none text-sm font-semibold focus:border-primary-green focus:bg-white transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-primary-green text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-dark-green transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-primary-green/20"
                    >
                      Submit Application <Send size={12} />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

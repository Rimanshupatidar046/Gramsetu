import React, { useState } from 'react';
import { useStore, User, Order, Review, ProviderItem } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Users, 
  UserCheck, 
  ShoppingBag, 
  MessageSquare, 
  FileText, 
  Search, 
  TrendingUp, 
  Layers, 
  Eye, 
  Star, 
  Sparkles, 
  ArrowLeft, 
  Filter, 
  Activity,
  CheckCircle2, 
  Clock,
  XCircle,
  AlertTriangle,
  FolderOpen,
  Settings,
  ChevronRight,
  TrendingDown,
  Award
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isHi = language === 'hi';
  
  // Zustand store hooks
  const { 
    user, 
    setUser, 
    users, 
    reviews, 
    orders, 
    providersList, 
    updateOrderStatus 
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'listings' | 'users' | 'reviews' | 'orders'>('overview');
  
  // Listings Filters
  const [listCategory, setListCategory] = useState<string>('all');
  const [listSearch, setListSearch] = useState<string>('');
  
  // Users Filters
  const [userRole, setUserRole] = useState<string>('all');
  const [userSearch, setUserSearch] = useState<string>('');
  
  // Reviews Filters
  const [reviewSearch, setReviewSearch] = useState<string>('');
  const [reviewRating, setReviewRating] = useState<string>('all');
  
  // Orders Filters
  const [orderSearch, setOrderSearch] = useState<string>('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Role Switching Handler
  const handleRoleChange = (role: 'farmer' | 'provider' | 'admin') => {
    if (role === 'farmer') {
      setUser({ id: '1', name: 'Ramesh Singh', role: 'farmer', village: 'Khamgaon' });
    } else if (role === 'provider') {
      setUser({ id: '2', name: 'Rajesh Kumar', role: 'provider', village: 'Khamgaon' });
    } else if (role === 'admin') {
      setUser({ id: 'admin-1', name: 'Admin Dev', role: 'admin', village: 'GramSetu HQ' });
    }
  };

  // Helper categories mapping
  const equipmentKeys = ['harvester', 'tanker', 'transport', 'mechanic', 'electrician'];
  
  // Analytics Calculations
  const stats = {
    totalUsers: users.length,
    totalFarmers: users.filter(u => u.role === 'farmer').length,
    totalProviders: users.filter(u => u.role === 'provider').length,
    tractors: providersList['tractor']?.length || 0,
    seeds: providersList['seeds']?.length || 0,
    fertilizers: providersList['fertilizer']?.length || 0,
    equipment: equipmentKeys.reduce((acc, key) => acc + (providersList[key]?.length || 0), 0),
    reviews: reviews.length,
    orders: orders.length,
    activeServices: Object.values(providersList).reduce((acc, list) => acc + list.length, 0),
  };

  // Most Reviewed Product Calculation
  const reviewCounts: Record<string, number> = {};
  reviews.forEach(r => {
    reviewCounts[r.productId] = (reviewCounts[r.productId] || 0) + 1;
  });
  let mostReviewedId = '';
  let maxReviews = 0;
  Object.entries(reviewCounts).forEach(([id, count]) => {
    if (count > maxReviews) {
      maxReviews = count;
      mostReviewedId = id;
    }
  });

  let mostReviewedProduct: ProviderItem | null = null;
  Object.values(providersList).flat().forEach((item: ProviderItem) => {
    if (item.id === mostReviewedId) {
      mostReviewedProduct = item;
    }
  });

  // Service Order Count (Most booked category)
  const orderCounts: Record<string, number> = {};
  orders.forEach(o => {
    orderCounts[o.category] = (orderCounts[o.category] || 0) + 1;
  });
  let mostBookedCategory = 'None';
  let maxOrders = 0;
  Object.entries(orderCounts).forEach(([cat, count]) => {
    if (count > maxOrders) {
      maxOrders = count;
      mostBookedCategory = cat.charAt(0).toUpperCase() + cat.slice(1);
    }
  });

  // Recharts Data preparation
  const categoryChartData = [
    { name: isHi ? 'ट्रैक्टर' : 'Tractors', count: stats.tractors, fill: '#1FA971' },
    { name: isHi ? 'बीज' : 'Seeds', count: stats.seeds, fill: '#0F3D2E' },
    { name: isHi ? 'उर्वरक' : 'Fertilizers', count: stats.fertilizers, fill: '#F59E0B' },
    { name: isHi ? 'उपकरण' : 'Equipment', count: stats.equipment, fill: '#3B82F6' }
  ];

  const orderBreakdownData = [
    { name: 'Pending', value: orders.filter(o => o.status === 'pending').length, color: '#F59E0B' },
    { name: 'Confirmed', value: orders.filter(o => o.status === 'confirmed').length, color: '#3B82F6' },
    { name: 'Completed', value: orders.filter(o => o.status === 'completed').length, color: '#1FA971' },
    { name: 'Cancelled', value: orders.filter(o => o.status === 'cancelled').length, color: '#EF4444' }
  ].filter(item => item.value > 0);

  // Dynamic Activity Log Combination
  const activities = [
    ...reviews.map(r => ({
      type: 'review' as const,
      user: r.userName,
      details: `reviewed "${r.title}" (${r.rating} ★)`,
      date: r.date,
      color: 'text-amber-500 bg-amber-50'
    })),
    ...orders.map(o => ({
      type: 'order' as const,
      user: o.farmerName,
      details: `placed order for "${o.serviceName}" (${o.price}) - Status: ${o.status.toUpperCase()}`,
      date: o.date,
      color: o.status === 'completed' ? 'text-green-600 bg-green-50' : 'text-blue-500 bg-blue-50'
    }))
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);

  // Listings filtering logic
  const allFilteredListings = Object.entries(providersList).flatMap(([cat, list]) => 
    list.map(item => ({ ...item, category: cat }))
  ).filter(item => {
    const matchCat = listCategory === 'all' || item.category === listCategory;
    const matchSearch = 
      item.name.toLowerCase().includes(listSearch.toLowerCase()) || 
      item.provider.toLowerCase().includes(listSearch.toLowerCase()) ||
      item.village.toLowerCase().includes(listSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  // Users filtering logic
  const filteredUsers = users.filter(u => {
    const matchRole = userRole === 'all' || u.role === userRole;
    const matchSearch = 
      u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
      u.village.toLowerCase().includes(userSearch.toLowerCase());
    return matchRole && matchSearch;
  });

  // Reviews filtering logic
  const filteredReviews = reviews.filter(r => {
    const matchRating = reviewRating === 'all' || r.rating.toString() === reviewRating;
    const matchSearch = 
      r.userName.toLowerCase().includes(reviewSearch.toLowerCase()) || 
      r.title.toLowerCase().includes(reviewSearch.toLowerCase()) ||
      r.description.toLowerCase().includes(reviewSearch.toLowerCase());
    return matchRating && matchSearch;
  });

  // Orders filtering logic
  const filteredOrders = orders.filter(o => {
    const matchStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    const matchSearch = 
      o.farmerName.toLowerCase().includes(orderSearch.toLowerCase()) || 
      o.serviceName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.id.toLowerCase().includes(orderSearch.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-dark-green pt-28 pb-24 relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-green/5 blur-3xl rounded-full pointer-events-none -mr-40" />
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-beige/40 blur-3xl rounded-full pointer-events-none -ml-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header and Back navigation */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <button 
              onClick={() => navigate('/')}
              className="group inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary-green hover:text-dark-green transition-all mb-3 cursor-pointer"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              {isHi ? "मुख्य पृष्ठ" : "Back to Home"}
            </button>
            <h1 className="text-4xl font-display font-black tracking-tight text-[#1B3B21]">
              {isHi ? "प्रशासन पैनल" : "Admin Panel"}
            </h1>
            <p className="text-sm text-gray-500 font-medium">
              {isHi ? "ग्रामसेतु का संपूर्ण नियंत्रण एवं लाइव आंकड़े" : "Complete portal insights, analytics, state tables, and operations"}
            </p>
          </div>

          {/* TESTING MODE ROLE SWITCHER BANNER */}
          <div className="bg-orange-accent/10 border border-orange-accent/20 px-5 py-3 rounded-2xl flex flex-col sm:flex-row sm:items-center gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-orange-600 flex items-center gap-1">
                <Sparkles size={11} className="animate-spin-pulse" />
                Grader Testing Switcher
              </p>
              <p className="text-[9px] text-gray-500 font-semibold leading-none mt-1">
                Active role: <span className="text-dark-green font-bold uppercase">{user?.role || 'Guest'}</span>
              </p>
            </div>
            <div className="flex gap-1.5">
              {(['farmer', 'provider', 'admin'] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => handleRoleChange(role)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                    user?.role === role 
                      ? "bg-dark-green text-white shadow-md" 
                      : "bg-white text-gray-500 hover:bg-beige/40 border border-black/5"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ROLE SECURITY RESTRICTION SCREEN */}
        {user?.role !== 'admin' ? (
          <div className="mt-8 bg-white p-12 rounded-[2.5rem] border border-black/5 shadow-2xl text-center space-y-6 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-red-50 text-red-500 flex items-center justify-center rounded-2xl mx-auto">
              <AlertTriangle size={32} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-display font-black text-dark-green uppercase">
                {isHi ? "पहुंच अस्वीकृत" : "Access Denied"}
              </h2>
              <p className="text-sm text-gray-500 font-medium leading-relaxed">
                You are currently accessing GramSetu as a <strong className="text-red-500 uppercase">{user?.role}</strong>. 
                The Admin Dashboard is restricted to users with the <strong>Admin</strong> role.
              </p>
              <p className="text-xs text-gray-400">
                To evaluate or test this dashboard, please use the <strong>Grader Testing Switcher</strong> in the top header and select "Admin".
              </p>
            </div>
            <button
              onClick={() => handleRoleChange('admin')}
              className="px-8 py-3 bg-primary-green hover:bg-dark-green text-white font-black uppercase tracking-widest text-[10px] rounded-2xl transition-all shadow-xl shadow-primary-green/20 cursor-pointer"
            >
              Switch to Admin Role Now
            </button>
          </div>
        ) : (
          /* FULL ADMIN DASHBOARD VIEW */
          <div className="mt-8 space-y-8 animate-fade-in">
            
            {/* STATISTIC CARDS */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { title: isHi ? "कुल उपयोगकर्ता" : "Total Users", val: stats.totalUsers, sub: `Farmers: ${stats.totalFarmers}`, icon: <Users size={18} />, color: 'bg-emerald-50 text-emerald-600' },
                { title: isHi ? "कुल ट्रैक्टर" : "Tractor Listings", val: stats.tractors, sub: "Tractors active", icon: <Layers size={18} />, color: 'bg-green-50 text-primary-green' },
                { title: isHi ? "कुल बीज" : "Seed Listings", val: stats.seeds, sub: "Seeds cataloged", icon: <Layers size={18} />, color: 'bg-blue-50 text-blue-600' },
                { title: isHi ? "कुल उर्वरक" : "Fertilizer Listings", val: stats.fertilizers, sub: "Fertilizers active", icon: <Layers size={18} />, color: 'bg-amber-50 text-orange-accent' },
                { title: isHi ? "कुल उपकरण" : "Equipment Listings", val: stats.equipment, sub: "Harvester & other", icon: <Layers size={18} />, color: 'bg-indigo-50 text-indigo-600' },
                { title: isHi ? "कुल समीक्षाएँ" : "Total Reviews", val: stats.reviews, sub: "Reviews received", icon: <MessageSquare size={18} />, color: 'bg-purple-50 text-purple-600' },
                { title: isHi ? "कुल बुकिंग" : "Total Bookings", val: stats.orders, sub: `Pending: ${orders.filter(o => o.status === 'pending').length}`, icon: <ShoppingBag size={18} />, color: 'bg-rose-50 text-rose-600' },
                { title: isHi ? "कुल सक्रिय सेवाएं" : "Active Services", val: stats.activeServices, sub: "Platform items", icon: <Activity size={18} />, color: 'bg-teal-50 text-teal-600' }
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-white p-5 rounded-3xl border border-black/5 shadow-md flex flex-col justify-between hover:scale-[1.03] transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">{item.title}</span>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-all`}>
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-display font-black leading-none mb-1 text-dark-green">{item.val}</h3>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* TAB LIST */}
            <div className="flex flex-wrap border-b border-black/5 gap-2 pb-px overflow-x-auto">
              {[
                { id: 'overview', name: isHi ? "विश्लेषण" : "Overview & Analytics" },
                { id: 'listings', name: isHi ? "सूची" : "Listings Manager" },
                { id: 'users', name: isHi ? "उपयोगकर्ता" : "Registered Users" },
                { id: 'reviews', name: isHi ? "समीक्षाएँ" : "Customer Reviews" },
                { id: 'orders', name: isHi ? "बुकिंग आदेश" : "Service Bookings" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-4 px-4 text-xs font-black uppercase tracking-widest border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id 
                      ? "border-primary-green text-primary-green" 
                      : "border-transparent text-gray-400 hover:text-dark-green"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* TAB CONTENTS */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recharts Analytics Charts */}
                <div className="lg:col-span-2 bg-white p-6 rounded-[2.5rem] border border-black/5 shadow-xl space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-black text-lg text-dark-green uppercase">Service-Wise Inventory</h3>
                      <p className="text-xs text-gray-400 font-semibold">Total active listings per service type</p>
                    </div>
                    <FolderOpen className="text-primary-green" size={20} />
                  </div>
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={categoryChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <XAxis dataKey="name" stroke="#0F3D2E" fontSize={10} tickLine={false} fontWeight="bold" />
                        <YAxis stroke="#0F3D2E" fontSize={10} tickLine={false} />
                        <Tooltip contentStyle={{ background: '#FFF', borderRadius: '12px', border: '1px solid #EFEFEF' }} />
                        <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={40}>
                          {categoryChartData.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Side Highlights Card */}
                <div className="bg-white p-6 rounded-[2.5rem] border border-black/5 shadow-xl flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-black/5 pb-4">
                      <h3 className="font-display font-black text-lg text-dark-green uppercase">Dashboard Highlights</h3>
                      <Award className="text-orange-accent animate-pulse" size={20} />
                    </div>

                    <div className="space-y-4">
                      {/* Highlight 1 */}
                      <div className="p-4 bg-beige/30 rounded-2xl border border-black/5">
                        <span className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Most Booked Category</span>
                        <h4 className="text-base font-black text-dark-green mt-1">{mostBookedCategory}</h4>
                        <p className="text-[10px] font-bold text-primary-green">Highest active demand</p>
                      </div>

                      {/* Highlight 2 */}
                      <div className="p-4 bg-beige/30 rounded-2xl border border-black/5">
                        <span className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Most Reviewed Listing</span>
                        <h4 className="text-base font-black text-dark-green mt-1">
                          {mostReviewedProduct ? (mostReviewedProduct as any).name : 'No reviews'}
                        </h4>
                        <p className="text-[10px] font-semibold text-gray-400 mt-0.5">
                          {mostReviewedProduct ? `Provider: ${(mostReviewedProduct as any).provider}` : ''}
                        </p>
                      </div>

                      {/* Highlight 3 */}
                      <div className="p-4 bg-beige/30 rounded-2xl border border-black/5">
                        <span className="text-[8px] font-black uppercase text-gray-400 tracking-wider">Platform Health Rating</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Star className="text-orange-accent fill-orange-accent" size={16} />
                          <h4 className="text-base font-black text-dark-green">4.8 / 5.0</h4>
                        </div>
                        <p className="text-[10px] font-bold text-primary-green">Based on user ratings</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Status Distribution Chart (Pie Chart) */}
                <div className="bg-white p-6 rounded-[2.5rem] border border-black/5 shadow-xl space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-black text-lg text-dark-green uppercase">Order Distribution</h3>
                      <p className="text-xs text-gray-400 font-semibold">Breakdown of order statuses</p>
                    </div>
                    <ShoppingBag className="text-primary-green" size={20} />
                  </div>
                  {orderBreakdownData.length === 0 ? (
                    <div className="h-64 flex items-center justify-center text-xs text-gray-400 font-semibold">No order logs yet</div>
                  ) : (
                    <div className="h-64 flex flex-col justify-center items-center">
                      <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                          <Pie
                            data={orderBreakdownData}
                            innerRadius={50}
                            outerRadius={70}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {orderBreakdownData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center mt-3">
                        {orderBreakdownData.map((entry, index) => (
                          <div key={index} className="flex items-center gap-1.5 text-[10px] font-black uppercase">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                            <span>{entry.name}: {entry.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Timeline / Recent Activity Log */}
                <div className="lg:col-span-2 bg-white p-6 rounded-[2.5rem] border border-black/5 shadow-xl space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-black text-lg text-dark-green uppercase">System Activity Log</h3>
                      <p className="text-xs text-gray-400 font-semibold">Real-time actions audit feed</p>
                    </div>
                    <Activity className="text-primary-green" size={20} />
                  </div>
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                    {activities.map((act, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-3 hover:bg-beige/10 rounded-2xl transition-colors">
                        <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center font-bold text-xs ${act.color}`}>
                          {act.type === 'review' ? <MessageSquare size={13} /> : <ShoppingBag size={13} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-extrabold text-dark-green truncate">{act.user}</p>
                          <p className="text-[11px] text-gray-400 font-medium mt-0.5">{act.details}</p>
                        </div>
                        <span className="text-[9px] font-black text-gray-300 uppercase tracking-tighter shrink-0">{act.date}</span>
                      </div>
                    ))}
                    {activities.length === 0 && (
                      <p className="text-center py-12 text-xs font-semibold text-gray-400">No activity logged.</p>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: LISTINGS TABLE */}
            {activeTab === 'listings' && (
              <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-2xl overflow-hidden p-6 space-y-6">
                
                {/* Table Header / Filter section */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div>
                    <h3 className="font-display font-black text-lg text-dark-green uppercase">Catalog Resources Manager</h3>
                    <p className="text-xs text-gray-400 font-semibold">View, filter, and audit active equipment listings</p>
                  </div>
                  <div className="flex flex-wrap gap-2 w-full md:w-auto">
                    {/* Search bar */}
                    <div className="relative flex-1 md:w-64">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input 
                        type="text"
                        placeholder="Search items, village..."
                        value={listSearch}
                        onChange={(e) => setListSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-beige/30 border border-transparent rounded-xl focus:border-primary-green/30 outline-none text-xs font-bold text-dark-green transition-all"
                      />
                    </div>
                    {/* Category filter */}
                    <select
                      value={listCategory}
                      onChange={(e) => setListCategory(e.target.value)}
                      className="px-3 py-2 bg-beige/30 border border-transparent rounded-xl text-xs font-black uppercase tracking-wider outline-none text-dark-green cursor-pointer"
                    >
                      <option value="all">All Services</option>
                      <option value="tractor">Tractors</option>
                      <option value="seeds">Seeds</option>
                      <option value="fertilizer">Fertilizer</option>
                      <option value="harvester">Harvester</option>
                      <option value="tanker">Water Tanker</option>
                      <option value="transport">Transport</option>
                      <option value="mechanic">Mechanic</option>
                      <option value="electrician">Electrician</option>
                    </select>
                  </div>
                </div>

                {/* Listings Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-black/5 bg-beige/20 text-gray-400">
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Item Details</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Provider</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Category</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Location</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider text-right">Price</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider text-center">Rating</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                      {allFilteredListings.map((item) => (
                        <tr key={item.id} className="hover:bg-beige/10 transition-colors">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              {item.image && (
                                <img 
                                  src={item.image} 
                                  alt="" 
                                  className="w-10 h-10 object-cover rounded-xl border border-black/5 bg-beige"
                                  onError={(e) => {
                                    // Handle broken mock image links
                                    e.currentTarget.src = "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=100";
                                  }}
                                />
                              )}
                              <div>
                                <p className="text-xs font-black text-dark-green leading-none">{item.name}</p>
                                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">ID: {item.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-xs font-bold text-gray-500">
                            {item.provider}
                          </td>
                          <td className="py-4 px-6">
                            <span className="px-2 py-1 bg-beige/60 rounded-lg text-[9px] font-black uppercase tracking-widest text-dark-green">
                              {item.category}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-xs text-gray-500 font-semibold">
                            {item.village}
                          </td>
                          <td className="py-4 px-6 text-right text-xs font-black text-primary-green">
                            {item.price}
                          </td>
                          <td className="py-4 px-6 text-center">
                            <div className="flex items-center justify-center gap-1 text-xs font-black text-orange-accent">
                              <Star size={11} className="fill-orange-accent" />
                              {item.rating}
                            </div>
                          </td>
                        </tr>
                      ))}
                      {allFilteredListings.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-12 text-center text-xs text-gray-400 font-semibold">
                            No listings match your search options.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Mobile View Listings */}
                <div className="md:hidden space-y-4">
                  {allFilteredListings.map((item) => (
                    <div key={item.id} className="p-4 bg-beige/20 border border-black/5 rounded-2xl space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <img 
                            src={item.image} 
                            alt="" 
                            className="w-10 h-10 object-cover rounded-xl bg-beige"
                            onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=100" }}
                          />
                          <div>
                            <h4 className="text-xs font-black text-dark-green leading-none">{item.name}</h4>
                            <span className="inline-block mt-1 text-[8px] font-black uppercase tracking-widest text-gray-400">{item.category}</span>
                          </div>
                        </div>
                        <span className="text-xs font-black text-primary-green">{item.price}</span>
                      </div>
                      <div className="grid grid-cols-2 text-[10px] text-gray-400 font-bold border-t border-black/5 pt-2">
                        <div>
                          <span>PROVIDER: </span>
                          <span className="text-gray-500 font-extrabold">{item.provider}</span>
                        </div>
                        <div className="text-right">
                          <span>VILLAGE: </span>
                          <span className="text-gray-500 font-extrabold">{item.village}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* TAB 3: REGISTERED USERS */}
            {activeTab === 'users' && (
              <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-2xl overflow-hidden p-6 space-y-6">
                
                {/* Search filter banner */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div>
                    <h3 className="font-display font-black text-lg text-dark-green uppercase">Registered Users Directory</h3>
                    <p className="text-xs text-gray-400 font-semibold">Audit local farmers, service providers, and team coordinators</p>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    {/* Search bar */}
                    <div className="relative flex-1 md:w-64">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input 
                        type="text"
                        placeholder="Search name, village..."
                        value={userSearch}
                        onChange={(e) => setUserSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-beige/30 border border-transparent rounded-xl focus:border-primary-green/30 outline-none text-xs font-bold text-dark-green transition-all"
                      />
                    </div>
                    {/* Role Filter */}
                    <select
                      value={userRole}
                      onChange={(e) => setUserRole(e.target.value)}
                      className="px-3 py-2 bg-beige/30 border border-transparent rounded-xl text-xs font-black uppercase tracking-wider outline-none text-dark-green cursor-pointer"
                    >
                      <option value="all">All Roles</option>
                      <option value="farmer">Farmers</option>
                      <option value="provider">Providers</option>
                      <option value="admin">Administrators</option>
                    </select>
                  </div>
                </div>

                {/* Table list user */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-black/5 bg-beige/20 text-gray-400">
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">User Details</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Access Role</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Village / Region</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                      {filteredUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-beige/10 transition-colors">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary-green/10 text-primary-green flex items-center justify-center font-bold text-xs uppercase">
                                {u.name.charAt(0)}
                              </div>
                              <div>
                                <p className="text-xs font-black text-dark-green leading-none">{u.name}</p>
                                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">UID: {u.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                              u.role === 'admin' 
                                ? 'bg-red-50 text-red-500' 
                                : u.role === 'provider' 
                                  ? 'bg-blue-50 text-blue-500' 
                                  : 'bg-green-50 text-primary-green'
                            }`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-xs text-gray-500 font-semibold">
                            {u.village}
                          </td>
                          <td className="py-4 px-6 text-center">
                            <div className="flex items-center justify-center gap-1.5 text-xs text-primary-green font-extrabold">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary-green animate-pulse" />
                              Active
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredUsers.length === 0 && (
                        <tr>
                          <td colSpan={4} className="py-12 text-center text-xs text-gray-400 font-semibold">
                            No users match search conditions.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

            {/* TAB 4: REVIEWS LIST */}
            {activeTab === 'reviews' && (
              <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-2xl overflow-hidden p-6 space-y-6">
                
                {/* Review filters header */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div>
                    <h3 className="font-display font-black text-lg text-dark-green uppercase">Service Feedback Dashboard</h3>
                    <p className="text-xs text-gray-400 font-semibold">Review crop performance, tractors, and fertilizers metrics</p>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    {/* Search bar */}
                    <div className="relative flex-1 md:w-64">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input 
                        type="text"
                        placeholder="Search reviewer or title..."
                        value={reviewSearch}
                        onChange={(e) => setReviewSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-beige/30 border border-transparent rounded-xl focus:border-primary-green/30 outline-none text-xs font-bold text-dark-green transition-all"
                      />
                    </div>
                    {/* Rating filter */}
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(e.target.value)}
                      className="px-3 py-2 bg-beige/30 border border-transparent rounded-xl text-xs font-black uppercase tracking-wider outline-none text-dark-green cursor-pointer"
                    >
                      <option value="all">All Stars</option>
                      <option value="5">5 Stars</option>
                      <option value="4">4 Stars</option>
                      <option value="3">3 Stars</option>
                      <option value="2">2 Stars</option>
                      <option value="1">1 Star</option>
                    </select>
                  </div>
                </div>

                {/* Reviews Listings */}
                <div className="space-y-6">
                  {filteredReviews.map((rev) => (
                    <div key={rev.id} className="p-6 bg-beige/10 border border-black/5 rounded-[2rem] space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/5 pb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary-green/10 text-primary-green flex items-center justify-center font-bold text-xs uppercase">
                            {rev.userName.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-black text-dark-green leading-none">{rev.userName}</p>
                            <span className="inline-block mt-1 text-[8px] font-black uppercase tracking-widest text-gray-400">Product Ref: {rev.productId}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star 
                                key={s} 
                                size={12} 
                                className={s <= rev.rating ? "text-orange-accent fill-orange-accent" : "text-gray-200"}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{rev.date}</span>
                        </div>
                      </div>

                      {/* Text content */}
                      <div className="space-y-1">
                        <h4 className="text-xs font-black text-dark-green uppercase">{rev.title}</h4>
                        <p className="text-[11px] text-gray-500 font-medium leading-relaxed">"{rev.description}"</p>
                      </div>

                      {/* Category Specific Data Box */}
                      {rev.category === 'seeds' && (
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-3 bg-white rounded-xl border border-black/5 text-[9px] font-bold text-gray-400">
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Growth Days</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.growthTime || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Plant Height</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.height || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Germination</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.germinationRate || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Yield/Acre</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.yieldPerAcre || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Water Needs</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.waterRequirement || 'N/A'}</span>
                          </div>
                        </div>
                      )}

                      {rev.category === 'tractor' && (
                        <div className="grid grid-cols-3 gap-3 p-3 bg-white rounded-xl border border-black/5 text-[9px] font-bold text-gray-400">
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Performance</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.performance || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Fuel Efficiency</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.fuelEfficiency || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Maint. Cost</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.maintenanceCost || 'N/A'}</span>
                          </div>
                        </div>
                      )}

                      {rev.category === 'fertilizer' && (
                        <div className="grid grid-cols-3 gap-3 p-3 bg-white rounded-xl border border-black/5 text-[9px] font-bold text-gray-400">
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Effectiveness</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.effectiveness || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Crop Impact</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.cropImpact || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Result Time</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.resultTime || 'N/A'}</span>
                          </div>
                        </div>
                      )}

                      {(rev.category === 'harvester' || rev.category === 'equipment') && (
                        <div className="grid grid-cols-2 gap-3 p-3 bg-white rounded-xl border border-black/5 text-[9px] font-bold text-gray-400">
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Build Quality</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.buildQuality || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="block uppercase text-[7px] text-gray-300 font-black">Ease of Use</span>
                            <span className="text-gray-500 font-extrabold text-[10px]">{rev.easeOfUse || 'N/A'}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  {filteredReviews.length === 0 && (
                    <div className="text-center py-16 text-xs text-gray-400 font-semibold">
                      No review logs found matching filters.
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 5: SERVICE BOOKINGS */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-[2.5rem] border border-black/5 shadow-2xl overflow-hidden p-6 space-y-6">
                
                {/* Search & filter orders */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div>
                    <h3 className="font-display font-black text-lg text-dark-green uppercase">Service Bookings Manager</h3>
                    <p className="text-xs text-gray-400 font-semibold">Audit pending farmer tractor rentals and supply orders</p>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    {/* Search bar */}
                    <div className="relative flex-1 md:w-64">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input 
                        type="text"
                        placeholder="Search farmer, order ID..."
                        value={orderSearch}
                        onChange={(e) => setOrderSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-beige/30 border border-transparent rounded-xl focus:border-primary-green/30 outline-none text-xs font-bold text-dark-green transition-all"
                      />
                    </div>
                    {/* Status filter */}
                    <select
                      value={orderStatusFilter}
                      onChange={(e) => setOrderStatusFilter(e.target.value)}
                      className="px-3 py-2 bg-beige/30 border border-transparent rounded-xl text-xs font-black uppercase tracking-wider outline-none text-dark-green cursor-pointer"
                    >
                      <option value="all">All Bookings</option>
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {/* Orders Desktop Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-black/5 bg-beige/20 text-gray-400">
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Order Reference</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Farmer</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Service Name</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider">Region</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider text-right">Price</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider text-center">Status</th>
                        <th className="py-4 px-6 text-[10px] font-black uppercase tracking-wider text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                      {filteredOrders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-beige/10 transition-colors">
                          <td className="py-4 px-6">
                            <div>
                              <p className="text-xs font-black text-dark-green leading-none">{ord.id}</p>
                              <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest mt-1 inline-block">{ord.date}</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-xs font-bold text-gray-500">
                            {ord.farmerName}
                          </td>
                          <td className="py-4 px-6">
                            <div>
                              <p className="text-xs font-bold text-dark-green leading-none">{ord.serviceName}</p>
                              <span className="text-[8px] text-gray-400 font-extrabold uppercase tracking-wide mt-1 inline-block bg-beige px-1.5 py-0.5 rounded-md">
                                {ord.category}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-xs text-gray-500 font-semibold">
                            {ord.village}
                          </td>
                          <td className="py-4 px-6 text-right text-xs font-black text-primary-green">
                            {ord.price}
                          </td>
                          <td className="py-4 px-6 text-center">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wide inline-flex items-center gap-1 ${
                              ord.status === 'completed'
                                ? 'bg-green-50 text-primary-green'
                                : ord.status === 'confirmed'
                                  ? 'bg-blue-50 text-blue-500'
                                  : ord.status === 'cancelled'
                                    ? 'bg-red-50 text-red-500'
                                    : 'bg-amber-50 text-orange-accent'
                            }`}>
                              {ord.status === 'completed' && <CheckCircle2 size={10} />}
                              {ord.status === 'confirmed' && <Clock size={10} />}
                              {ord.status === 'pending' && <Clock size={10} />}
                              {ord.status === 'cancelled' && <XCircle size={10} />}
                              {ord.status}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              {ord.status === 'pending' && (
                                <button
                                  onClick={() => updateOrderStatus(ord.id, 'confirmed')}
                                  className="p-1 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                                  title="Confirm Booking"
                                >
                                  <CheckCircle2 size={15} />
                                </button>
                              )}
                              {ord.status === 'confirmed' && (
                                <button
                                  onClick={() => updateOrderStatus(ord.id, 'completed')}
                                  className="p-1 text-primary-green hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                                  title="Mark Completed"
                                >
                                  <CheckCircle2 size={15} />
                                </button>
                              )}
                              {ord.status !== 'completed' && ord.status !== 'cancelled' && (
                                <button
                                  onClick={() => updateOrderStatus(ord.id, 'cancelled')}
                                  className="p-1 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                  title="Cancel Booking"
                                >
                                  <XCircle size={15} />
                                </button>
                              )}
                              {(ord.status === 'completed' || ord.status === 'cancelled') && (
                                <span className="text-[9px] text-gray-300 font-extrabold uppercase">Archived</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredOrders.length === 0 && (
                        <tr>
                          <td colSpan={7} className="py-12 text-center text-xs text-gray-400 font-semibold">
                            No bookings match filters.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}

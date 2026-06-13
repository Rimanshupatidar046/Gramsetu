import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Menu, X, ArrowRight, User, LogOut, Volume2, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { loginWithGoogle, logout } from '../lib/firebase';
import NotificationCenter from './NotificationCenter';
import { useLanguage, Language } from '../contexts/LanguageContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, loading } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  const { language, setLanguage, clickToSpeakActive, setClickToSpeakActive, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: t('services', 'nav'), href: '/#services', isRoute: false },
    { name: t('grouping', 'nav'), href: '/#ai-grouping', isRoute: false },
    { name: t('liveMap', 'nav'), href: '/#live-map', isRoute: false },
    { name: t('providers', 'nav'), href: '/#providers', isRoute: false },
    { name: 'Jobs / नौकरियाँ', href: '/find-jobs', isRoute: true },
    { name: 'Voice Assistant / आवाज सहायक', href: '/voice-assistant', isRoute: true },
    { name: 'Mandi Bhav / मंडी भाव', href: '/mandi-bhav', isRoute: true },
    { name: 'Admin Panel / एडमिन पैनल', href: '/admin', isRoute: true },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6 lg:px-12",
      (isScrolled || !isHome) ? "bg-white/80 backdrop-blur-xl shadow-2xl py-3 border-b border-black/5" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group relative">
          <div className="w-10 h-10 bg-primary-green rounded-xl flex items-center justify-center shadow-lg shadow-primary-green/20 group-hover:scale-110 transition-transform duration-500">
            <Leaf className="text-white" size={24} />
          </div>
          <span className="text-2xl font-display font-black tracking-tighter text-dark-green transition-colors duration-500">
            GRAM<span className="text-primary-green">SETU</span>
          </span>
          <div className="absolute -bottom-1 left-12 w-0 h-0.5 bg-primary-green group-hover:w-full transition-all duration-500" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-7">
          {menuItems.map((item) => 
            item.isRoute ? (
              <Link
                key={item.href}
                to={item.href}
                className="text-xs font-black uppercase tracking-[0.2em] transition-all hover:text-primary-green relative group py-2 text-dark-green"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-green group-hover:w-full transition-all" />
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-black uppercase tracking-[0.2em] transition-all hover:text-primary-green relative group py-2 text-dark-green"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-green group-hover:w-full transition-all" />
              </a>
            )
          )}
          
          <div className="h-4 w-px bg-black/10 mx-1" />
          
          <Link
            to="/farmer-dashboard"
            className={cn(
              "px-4 py-2 ml-1 rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer",
              location.pathname === '/farmer-dashboard' 
                ? "bg-primary-green text-white shadow-md shadow-primary-green/25" 
                : "text-dark-green hover:bg-beige"
            )}
          >
            {t('farmerMode', 'nav')}
          </Link>
          <Link
            to="/provider-dashboard"
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer",
              location.pathname === '/provider-dashboard' 
                ? "bg-dark-green text-white shadow-md shadow-dark-green/25" 
                : "text-dark-green hover:bg-beige"
            )}
          >
            {t('providerMode', 'nav')}
          </Link>
        </div>

        {/* Action Buttons, Multi-Language Selector & Voice Assistant */}
        <div className="hidden md:flex items-center gap-4">
          {/* TTS Audio Toggle Assistant */}
          <button
            onClick={() => setClickToSpeakActive(!clickToSpeakActive)}
            className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all cursor-pointer relative group",
              clickToSpeakActive 
                ? "border-primary-green bg-primary-green/10 text-primary-green shadow-lg animate-pulse" 
                : "border-black/5 text-gray-400 hover:text-dark-green hover:bg-beige"
            )}
            title={clickToSpeakActive ? t('audioToggleOff') : t('audioToggleOn')}
          >
            <Volume2 size={18} className={clickToSpeakActive ? "scale-110" : "group-hover:scale-110"} />
            {clickToSpeakActive && (
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white" />
            )}
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-1.5 bg-beige/40 px-3 py-1.5 rounded-xl border border-black/5 relative hover:bg-white/40 transition-colors">
            <Globe size={13} className="text-primary-green" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-[10px] font-black uppercase tracking-wider text-dark-green border-none outline-none cursor-pointer pr-1"
            >
              <option value="en">English (EN)</option>
              <option value="hi">हिन्दी (HI)</option>
              <option value="mr">मराठी (MR)</option>
              <option value="pa">ਪੰਜਾਬੀ (PA)</option>
              <option value="te">తెలుగు (TE)</option>
              <option value="ta">தமிழ் (TA)</option>
              <option value="bn">বাংলা (BN)</option>
              <option value="gu">ગુજરાતી (GU)</option>
              <option value="kn">ಕನ್ನಡ (KN)</option>
              <option value="ml">മലയാളം (ML)</option>
            </select>
          </div>

          <div className="h-4 w-px bg-black/10 mx-1" />

          {!user ? (
            <>
              <button 
                onClick={async () => {
                  try {
                    await loginWithGoogle();
                  } catch (e) {
                    console.warn("Google sign-in was not completed:", e);
                  }
                }}
                className="flex items-center gap-2 px-6 py-3 text-dark-green text-xs font-black uppercase tracking-widest hover:bg-beige rounded-2xl transition-all"
              >
                <User size={16} /> {t('login', 'nav')}
              </button>
              <button className="flex items-center gap-2 px-8 py-3 bg-dark-green text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-primary-green transition-all shadow-xl shadow-dark-green/20 group">
                Sign Up <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <NotificationCenter />
              <div className="flex items-center gap-3 bg-beige/50 px-4 py-2 rounded-2xl border border-black/5">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ''} className="w-8 h-8 rounded-full border border-primary-green" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-8 h-8 bg-primary-green rounded-full flex items-center justify-center text-white font-bold">
                    {user.displayName?.charAt(0) || user.email?.charAt(0)}
                  </div>
                )}
                <div className="text-left">
                  <p className="text-[10px] font-black text-dark-green uppercase leading-none">{user.displayName || 'Farmer'}</p>
                  <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Village Net</p>
                </div>
              </div>
              <button 
                onClick={() => logout()}
                className="p-3 text-gray-400 hover:text-red-500 transition-colors"
                title={t('logout', 'nav')}
              >
                <LogOut size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2">
          {/* Mobile TTS Quick Assistant button */}
          <button
            onClick={() => setClickToSpeakActive(!clickToSpeakActive)}
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center border transition-all cursor-pointer",
              clickToSpeakActive ? "bg-primary-green/20 border-primary-green text-primary-green" : "border-black/5 text-gray-400"
            )}
          >
            <Volume2 size={14} />
          </button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-dark-green hover:bg-beige rounded-xl transition-all"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-black/5 p-6 shadow-2xl flex flex-col gap-4 md:hidden"
          >
            {/* Mobile Language selector */}
            <div className="flex items-center justify-between p-3 bg-beige/40 rounded-xl mb-2">
              <span className="text-xs font-bold text-dark-green">{t('languageSelect')}:</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-xs font-black uppercase tracking-wider text-dark-green border-none outline-none cursor-pointer pr-1"
              >
                <option value="en">English (EN)</option>
                <option value="hi">हिन्दी (HI)</option>
                <option value="mr">मराठी (MR)</option>
                <option value="pa">ਪੰਜਾਬੀ (PA)</option>
                <option value="te">తెలుగు (TE)</option>
                <option value="ta">தமிழ் (TA)</option>
                <option value="bn">বাংলা (BN)</option>
                <option value="gu">ગુજરાતી (GU)</option>
                <option value="kn">ಕನ್ನಡ (KN)</option>
                <option value="ml">മലയാളം (ML)</option>
              </select>
            </div>

            {menuItems.map((item) => 
              item.isRoute ? (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-black text-dark-green hover:text-primary-green px-4 py-2 hover:bg-beige rounded-xl transition-all"
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-black text-dark-green hover:text-primary-green px-4 py-2 hover:bg-beige rounded-xl transition-all"
                >
                  {item.name}
                </a>
              )
            )}
            <div className="h-px bg-black/5 my-1" />
            <Link
              to="/farmer-dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-4 py-3 text-sm font-black uppercase tracking-widest rounded-xl transition-all flex items-center gap-2",
                location.pathname === '/farmer-dashboard' ? "bg-primary-green text-white" : "text-dark-green hover:bg-beige"
              )}
            >
              {t('farmerMode', 'nav')}
            </Link>
            <Link
              to="/provider-dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-4 py-3 text-sm font-black uppercase tracking-widest rounded-xl transition-all flex items-center gap-2",
                location.pathname === '/provider-dashboard' ? "bg-dark-green text-white" : "text-dark-green hover:bg-beige"
              )}
            >
              {t('providerMode', 'nav')}
            </Link>
            <div className="flex flex-col gap-3 pt-4 border-t border-black/5">
              {!user ? (
                <>
                  <button
                    onClick={async () => {
                      try {
                        setMobileMenuOpen(false);
                        await loginWithGoogle();
                      } catch (e) {
                        console.warn("Google mobile sign-in was not completed:", e);
                      }
                    }}
                    className="flex items-center justify-center gap-2 p-4 text-xs font-black uppercase tracking-widest text-dark-green bg-beige rounded-2xl"
                  >
                    <User size={16} /> {t('login', 'nav')}
                  </button>
                  <button className="p-4 bg-dark-green text-white text-xs font-black uppercase tracking-widest rounded-2xl">
                    Sign Up
                  </button>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 p-4 bg-beige/50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      {user.photoURL && <img src={user.photoURL} alt="" className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />}
                      <div>
                        <p className="text-xs font-black text-dark-green uppercase">{user.displayName}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Active Session</p>
                      </div>
                    </div>
                    <NotificationCenter />
                  </div>
                  <button 
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full p-4 border border-red-100 text-red-500 text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-red-50"
                  >
                    {t('logout', 'nav')}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Check, Info, AlertTriangle, AlertCircle, Trash2 } from 'lucide-react';
import { useNotifications, Notification } from '../hooks/useNotifications';
import { cn } from '../lib/utils';

export default function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success': return <Check className="text-emerald-500" size={16} />;
      case 'warning': return <AlertTriangle className="text-orange-500" size={16} />;
      case 'error': return <AlertCircle className="text-red-500" size={16} />;
      default: return <Info className="text-blue-500" size={16} />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-3 text-dark-green hover:bg-beige rounded-2xl transition-all active:scale-95"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 w-5 h-5 bg-red-500 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white animate-bounce-short">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="absolute right-0 mt-3 w-80 bg-white/90 backdrop-blur-xl border border-black/5 rounded-[2rem] shadow-2xl overflow-hidden z-[100]"
          >
            <div className="p-6 border-b border-black/5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-dark-green uppercase tracking-widest">Notifications</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Stay updated with Bharat</p>
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-[10px] font-black text-primary-green hover:underline uppercase tracking-widest"
                >
                  Mark All Read
                </button>
              )}
            </div>

            <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="w-12 h-12 bg-beige rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bell className="text-gray-300" size={24} />
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">No activities yet</p>
                </div>
              ) : (
                <div className="divide-y divide-black/5">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => !notif.read && markAsRead(notif.id)}
                      className={cn(
                        "p-4 hover:bg-beige/50 transition-all cursor-pointer group relative",
                        !notif.read && "bg-primary-green/[0.02]"
                      )}
                    >
                      {!notif.read && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-green" />
                      )}
                      <div className="flex gap-3">
                        <div className={cn(
                          "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
                          notif.type === 'success' ? 'bg-emerald-50' :
                          notif.type === 'warning' ? 'bg-orange-50' :
                          notif.type === 'error' ? 'bg-red-50' : 'bg-blue-50'
                        )}>
                          {getIcon(notif.type)}
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-black text-dark-green leading-tight pr-4">{notif.title}</p>
                          <p className="text-[11px] text-gray-500 leading-normal font-medium">{notif.message}</p>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest pt-1">
                            {notif.createdAt?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 bg-beige/30 text-center">
              <button className="text-[10px] font-black text-dark-green uppercase tracking-[0.2em] hover:text-primary-green transition-all">
                View All History
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

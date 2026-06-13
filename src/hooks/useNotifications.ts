import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  updateDoc, 
  doc, 
  addDoc, 
  Timestamp,
  writeBatch
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Timestamp;
}

export const useNotifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  // Load local notifications from localStorage as fallback
  const getLocalNotifications = (): Notification[] => {
    const stored = localStorage.getItem('gramsetu_local_notifications');
    if (!stored) return [];
    try {
      const parsed = JSON.parse(stored);
      return parsed.map((n: any) => ({
        ...n,
        createdAt: {
          toDate: () => new Date(n.createdAtString || Date.now())
        }
      })) as Notification[];
    } catch {
      return [];
    }
  };

  const saveLocalNotification = (notif: Omit<Notification, 'id' | 'createdAt' | 'read'>) => {
    const rawCreatedAt = new Date();
    const newNotif = {
      id: `local-${Date.now()}-${Math.random().toString(36).substring(4)}`,
      userId: user?.uid || 'anonymous',
      title: notif.title,
      message: notif.message,
      type: notif.type,
      read: false,
      createdAtString: rawCreatedAt.toISOString()
    };

    try {
      const stored = localStorage.getItem('gramsetu_local_notifications');
      const list = stored ? JSON.parse(stored) : [];
      list.unshift(newNotif);
      localStorage.setItem('gramsetu_local_notifications', JSON.stringify(list.slice(0, 50))); // Keep last 50
    } catch (e) {
      console.error("Failed to write to localStorage:", e);
    }

    if (!user) {
      const updated = getLocalNotifications();
      setNotifications(updated);
      setUnreadCount(updated.filter(n => !n.read).length);
    }
  };

  useEffect(() => {
    if (!user) {
      const localList = getLocalNotifications();
      setNotifications(localList);
      setUnreadCount(localList.filter(n => !n.read).length);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const remoteData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Notification[];
      
      const localData = getLocalNotifications().filter(n => n.userId === user.uid);
      const combined = [...remoteData];
      
      // Merge unique local notifications that might not be on firestore to ensure seamless feedback
      localData.forEach(localNotif => {
        if (!combined.some(r => r.id === localNotif.id || (r.title === localNotif.title && r.message === localNotif.message))) {
          combined.push(localNotif);
        }
      });
      
      setNotifications(combined);
      setUnreadCount(combined.filter(n => !n.read).length);
      setLoading(false);
    }, (error) => {
      console.warn("Firestore subscription failed (likely rule restriction). Falling back to local storage.", error);
      const localList = getLocalNotifications();
      setNotifications(localList);
      setUnreadCount(localList.filter(n => !n.read).length);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const markAsRead = async (notificationId: string) => {
    if (user && !notificationId.startsWith('local-')) {
      try {
        await updateDoc(doc(db, 'notifications', notificationId), {
          read: true
        });
      } catch (error) {
        console.error("Error marking Firestore notification as read:", error);
      }
    }

    // Always update local storage mirror
    try {
      const stored = localStorage.getItem('gramsetu_local_notifications');
      if (stored) {
        const list = JSON.parse(stored);
        const updatedList = list.map((n: any) => n.id === notificationId ? { ...n, read: true } : n);
        localStorage.setItem('gramsetu_local_notifications', JSON.stringify(updatedList));
        if (!user) {
          const updated = getLocalNotifications();
          setNotifications(updated);
          setUnreadCount(updated.filter(n => !n.read).length);
        }
      }
    } catch {}
  };

  const markAllAsRead = async () => {
    if (user) {
      try {
        const batch = writeBatch(db);
        notifications.filter(n => !n.read && !n.id.startsWith('local-')).forEach(n => {
          batch.update(doc(db, 'notifications', n.id), { read: true });
        });
        await batch.commit();
      } catch (error) {
        console.error("Error batch-marking notifications as read in Firestore:", error);
      }
    }

    try {
      const stored = localStorage.getItem('gramsetu_local_notifications');
      if (stored) {
        const list = JSON.parse(stored);
        const updatedList = list.map((n: any) => ({ ...n, read: true }));
        localStorage.setItem('gramsetu_local_notifications', JSON.stringify(updatedList));
        if (!user) {
          const updated = getLocalNotifications();
          setNotifications(updated);
          setUnreadCount(updated.filter(n => !n.read).length);
        }
      }
    } catch {}
  };

  const sendNotification = async (notif: Omit<Notification, 'id' | 'createdAt' | 'read'>) => {
    // Generate locally first to guarantee user sees it immediately
    saveLocalNotification(notif);

    if (user) {
      try {
        await addDoc(collection(db, 'notifications'), {
          ...notif,
          userId: user.uid, // ALWAYS write to the currently signed-in user's UID to conform with access rules!
          read: false,
          createdAt: Timestamp.now()
        });
      } catch (error) {
        console.error("Error writing notification to Firestore:", error);
      }
    }
  };

  return {
    notifications,
    loading,
    unreadCount,
    markAsRead,
    markAllAsRead,
    sendNotification
  };
};

import { create } from 'zustand';
import { PROVIDERS } from '../data/mockData';

export interface User {
  id: string;
  name: string;
  role: 'farmer' | 'provider' | 'admin';
  village: string;
}

export interface ServiceRequest {
  id: string;
  type: string;
  village: string;
  status: 'pending' | 'grouped' | 'completed';
  timestamp: number;
}

export interface ProviderItem {
  id: string;
  name: string;
  provider: string;
  rating: number;
  price: string;
  village: string;
  distance: string;
  image: string;
  hp?: string;
  efficiency?: string;
}

export interface Review {
  id: string;
  productId: string; // references provider item id (e.g. 't1', 's4')
  category: string; // 'tractor' | 'seeds' | 'fertilizer' | 'harvester'
  userName: string;
  rating: number; // 1-5
  title: string;
  description: string;
  date: string;
  
  // Seed specific fields
  growthTime?: string;
  height?: string;
  germinationRate?: string;
  yieldPerAcre?: string;
  waterRequirement?: string;
  cropPhotos?: string[];
  
  // Tractor specific fields
  performance?: string;
  fuelEfficiency?: string;
  maintenanceCost?: string;
  
  // Fertilizer specific fields
  effectiveness?: string;
  cropImpact?: string;
  resultTime?: string;
  
  // Equipment specific fields
  buildQuality?: string;
  easeOfUse?: string;
}

export interface Order {
  id: string;
  serviceId: string; // matches provider item id (e.g. 't1', 's4')
  serviceName: string;
  category: string;
  farmerName: string;
  village: string;
  price: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  date: string;
}

interface AppState {
  user: User | null;
  requests: ServiceRequest[];
  isSearching: boolean;
  providersList: Record<string, ProviderItem[]>;
  reviews: Review[];
  orders: Order[];
  users: User[];
  setUser: (user: User | null) => void;
  addRequest: (request: ServiceRequest) => void;
  removeRequest: (id: string) => void;
  setSearching: (val: boolean) => void;
  optimizeGrouping: () => void;
  addReview: (review: Review) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  addProviderItem: (category: string, item: ProviderItem) => void;
}

export const useStore = create<AppState>((set) => ({
  user: { id: '1', name: 'Ramesh Singh', role: 'farmer', village: 'Khamgaon' },
  requests: [
    { id: 'init-1', type: 'tractor', village: 'Khamgaon', status: 'pending', timestamp: Date.now() - 3600000 },
    { id: 'init-2', type: 'harvester', village: 'Pipla', status: 'pending', timestamp: Date.now() - 7200000 },
    { id: 'init-3', type: 'tanker', village: 'Nidhal', status: 'pending', timestamp: Date.now() - 10800000 },
    { id: 'init-4', type: 'fertilizer', village: 'Nagpur Rural', status: 'pending', timestamp: Date.now() - 14400000 },
    { id: 'init-5', type: 'mechanic', village: 'Khamgaon', status: 'pending', timestamp: Date.now() - 18000000 }
  ],
  isSearching: false,
  providersList: JSON.parse(JSON.stringify(PROVIDERS)), // deep clone initial mock list
  reviews: [
    {
      id: 'rev-1',
      productId: 't1',
      category: 'tractor',
      userName: 'Rajesh Kumar',
      rating: 5,
      title: 'Amazing Power & Torque',
      description: 'Superb tractor for tilling hard soils. The fuel efficiency is great for a 60HP engine.',
      date: '2026-06-10',
      performance: 'Excellent',
      fuelEfficiency: 'High',
      maintenanceCost: 'Low'
    },
    {
      id: 'rev-2',
      productId: 's4',
      category: 'seeds',
      userName: 'Ramesh Singh',
      rating: 5,
      title: 'Excellent Yield & Fast Growth',
      description: 'Very good seed quality. Germination was excellent and yield was higher than expected.',
      date: '2026-06-08',
      growthTime: '95 Days',
      height: '4.5 Feet',
      germinationRate: '92%',
      yieldPerAcre: '22 Quintal/Acre',
      waterRequirement: 'Medium',
      cropPhotos: ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400']
    },
    {
      id: 'rev-3',
      productId: 'h6',
      category: 'harvester',
      userName: 'Baldev Dhillon',
      rating: 4,
      title: 'Good build quality but heavy',
      description: 'The combine harvester is built like a tank. It gets the job done quickly, but requires high fuel.',
      date: '2026-06-05',
      buildQuality: 'Good',
      easeOfUse: 'Medium'
    },
    {
      id: 'rev-4',
      productId: 's5',
      category: 'seeds',
      userName: 'Suresh Patil',
      rating: 4,
      title: 'Healthy crop germination',
      description: 'Excellent germination. Needs proper watering schedule but the corn yields are wonderful.',
      date: '2026-06-03',
      growthTime: '90 Days',
      height: '6.0 Feet',
      germinationRate: '95%',
      yieldPerAcre: '25 Quintal/Acre',
      waterRequirement: 'High'
    }
  ],
  orders: [
    {
      id: 'ORD-101',
      serviceId: 't1',
      serviceName: 'Mahindra Novo 605',
      category: 'tractor',
      farmerName: 'Ramesh Singh',
      village: 'Khamgaon',
      price: '₹800/hr',
      status: 'confirmed',
      date: '2026-06-12'
    },
    {
      id: 'ORD-102',
      serviceId: 's4',
      serviceName: 'Sartaj Chickpea G98',
      category: 'seeds',
      farmerName: 'Suresh Patil',
      village: 'Pipla',
      price: '₹980/bag',
      status: 'completed',
      date: '2026-06-11'
    },
    {
      id: 'ORD-103',
      serviceId: 'h6',
      serviceName: 'Vishal Grain Harvester',
      category: 'harvester',
      farmerName: 'Amit Singh',
      village: 'Khamgaon',
      price: '₹2500/acre',
      status: 'pending',
      date: '2026-06-13'
    },
    {
      id: 'ORD-104',
      serviceId: 't2',
      serviceName: 'John Deere 5310',
      category: 'tractor',
      farmerName: 'Baldev Dhillon',
      village: 'Nidhal',
      price: '₹950/hr',
      status: 'completed',
      date: '2026-06-09'
    }
  ],
  users: [
    { id: '1', name: 'Ramesh Singh', role: 'farmer', village: 'Khamgaon' },
    { id: '2', name: 'Rajesh Kumar', role: 'provider', village: 'Khamgaon' },
    { id: '3', name: 'Suresh Patil', role: 'provider', village: 'Pipla' },
    { id: '4', name: 'Amit Singh', role: 'provider', village: 'Khamgaon' },
    { id: '5', name: 'Baldev Dhillon', role: 'provider', village: 'Nidhal' },
    { id: '6', name: 'Kulwant Singh', role: 'provider', village: 'Nagpur Rural' },
    { id: '7', name: 'Narendra Sharma', role: 'provider', village: 'Khamgaon' },
    { id: '8', name: 'Vidarbha Seed Center', role: 'provider', village: 'Nidhal' },
    { id: '9', name: 'Mhatre Seeds', role: 'provider', village: 'Nagpur Rural' }
  ],
  setUser: (user) => set({ user }),
  addRequest: (request) => set((state) => ({ requests: [request, ...state.requests] })),
  removeRequest: (id) => set((state) => ({ requests: state.requests.filter(r => r.id !== id) })),
  setSearching: (val) => set({ isSearching: val }),
  optimizeGrouping: () => set((state) => ({
    requests: state.requests.map(r => r.status === 'pending' ? { ...r, status: 'grouped' } : r)
  })),
  addReview: (review) => set((state) => {
    const newReviews = [review, ...state.reviews];
    
    // Recalculate average rating for this item
    const itemReviews = newReviews.filter(r => r.productId === review.productId);
    const avgRating = parseFloat(
      (itemReviews.reduce((sum, r) => sum + r.rating, 0) / itemReviews.length).toFixed(1)
    );
    
    // Update rating in listing list
    const updatedList = { ...state.providersList };
    const cat = review.category;
    if (updatedList[cat]) {
      updatedList[cat] = updatedList[cat].map(item => 
        item.id === review.productId ? { ...item, rating: avgRating } : item
      );
    }
    
    return {
      reviews: newReviews,
      providersList: updatedList
    };
  }),
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  updateOrderStatus: (id, status) => set((state) => ({
    orders: state.orders.map(o => o.id === id ? { ...o, status } : o)
  })),
  addProviderItem: (category, item) => set((state) => {
    const updatedList = { ...state.providersList };
    if (!updatedList[category]) {
      updatedList[category] = [];
    }
    updatedList[category] = [item, ...updatedList[category]];
    return { providersList: updatedList };
  })
}));


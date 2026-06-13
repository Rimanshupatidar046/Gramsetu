import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  role: 'farmer' | 'provider' | 'admin';
  village: string;
}

interface ServiceRequest {
  id: string;
  type: string;
  village: string;
  status: 'pending' | 'grouped' | 'completed';
  timestamp: number;
}

interface AppState {
  user: User | null;
  requests: ServiceRequest[];
  isSearching: boolean;
  setUser: (user: User | null) => void;
  addRequest: (request: ServiceRequest) => void;
  removeRequest: (id: string) => void;
  setSearching: (val: boolean) => void;
  optimizeGrouping: () => void;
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
  setUser: (user) => set({ user }),
  addRequest: (request) => set((state) => ({ requests: [request, ...state.requests] })),
  removeRequest: (id) => set((state) => ({ requests: state.requests.filter(r => r.id !== id) })),
  setSearching: (val) => set({ isSearching: val }),
  optimizeGrouping: () => set((state) => ({
    requests: state.requests.map(r => r.status === 'pending' ? { ...r, status: 'grouped' } : r)
  }))
}));

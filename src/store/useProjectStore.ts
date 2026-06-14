import { create } from 'zustand';
import { Chantier, StockItem } from '../types';
import { mockChantiers } from '../mocks/chantiers';
import { mockStocks } from '../mocks/ressources';

interface ProjectState {
  chantiers: Chantier[];
  stocks: StockItem[];
  addChantier: (chantier: Chantier) => void;
  updateStatus: (id: string, status: Chantier['status']) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  chantiers: mockChantiers,
  stocks: mockStocks,
  addChantier: (chantier) => set((state) => ({ chantiers: [...state.chantiers, chantier] })),
  updateStatus: (id, status) => set((state) => ({
    chantiers: state.chantiers.map(c => c.id === id ? { ...c, status } : c)
  }))
}));

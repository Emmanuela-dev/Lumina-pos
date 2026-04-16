import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Sale } from '../types';

interface SalesState {
  sales: Sale[];
  addSale: (sale: Sale) => void;
  clearSales: () => void;
}

export const useSalesStore = create<SalesState>()(
  persist(
    (set) => ({
      sales: [],
      addSale: (sale) => set((state) => ({ sales: [sale, ...state.sales] })),
      clearSales: () => set({ sales: [] }),
    }),
    {
      name: 'pos-sales-history',
    }
  )
);

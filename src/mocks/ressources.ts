import { StockItem } from '../types';

export const mockStocks: StockItem[] = [
  {
    id: 's1',
    category: 'Construction',
    label: 'Ciment CPJ 45',
    quantity: 2500,
    unit: 'Sacs (50kg)',
    minThreshold: 500,
    lastUpdated: '2026-06-12T10:00:00Z'
  },
  {
    id: 's2',
    category: 'Carburant',
    label: 'Gasoil',
    quantity: 12000,
    unit: 'Litres',
    minThreshold: 2000,
    lastUpdated: '2026-06-13T16:30:00Z'
  },
  {
    id: 's3',
    category: 'Matériaux',
    label: 'Granulats 15/25',
    quantity: 850,
    unit: 'm3',
    minThreshold: 100,
    lastUpdated: '2026-06-14T08:00:00Z'
  },
  {
    id: 's4',
    category: 'Liant',
    label: 'Bitume Pur 60/70',
    quantity: 45,
    unit: 'Tonnes',
    minThreshold: 10,
    lastUpdated: '2026-06-10T11:20:00Z'
  },
  {
    id: 's5',
    category: 'Engins',
    label: 'Bulle Pousseur D8',
    quantity: 12,
    unit: 'Unités',
    minThreshold: 2,
    lastUpdated: '2026-06-14T09:00:00Z'
  }
];

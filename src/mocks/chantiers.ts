import { Chantier } from '../types';

export const mockChantiers: Chantier[] = [
  {
    id: '1',
    title: 'Bitumage de la voie d\'accès à Saaba',
    description: 'Renforcement et bitumage de la voie reliant le quartier Saaba au centre-ville.',
    status: 'EN_COURS',
    progress: 65,
    location: {
      lat: 12.3833,
      lng: -1.4500,
      region: 'Centre',
      address: 'Route de Saaba, Ouagadougou'
    },
    startDate: '2025-01-15',
    endDate: '2025-12-20',
    manager: 'Cpt. Ibrahim Traoré',
    type: 'ROUTE',
    images: {
      before: 'https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?q=80&w=1000',
      during: ['https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1000'],
      after: ''
    },
    resources: [
      { id: 'r1', label: 'Ciment', quantity: 500, unit: 'tonnes' },
      { id: 'r2', label: 'Bitume', quantity: 200, unit: 'm3' }
    ],
    kpis: {
      budget: 1500000000,
      expended: 950000000,
      workers: 120
    }
  },
  {
    id: '2',
    title: 'Pavage des rues de Sya',
    description: 'Programme de pavage du centre historique de Bobo-Dioulasso pour améliorer la circulation urbaine.',
    status: 'ACHEVE',
    progress: 100,
    location: {
      lat: 11.1833,
      lng: -4.2833,
      region: 'Hauts-Bassins',
      address: 'Quartier Sya, Bobo-Dioulasso'
    },
    startDate: '2024-06-01',
    endDate: '2025-02-15',
    manager: 'Lt. Alassane Koné',
    type: 'PAVAGE',
    images: {
      before: 'https://images.unsplash.com/photo-1590483734724-383b9f44920b?q=80&w=1000',
      after: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1000'
    },
    resources: [
      { id: 'r3', label: 'Pavés', quantity: 15000, unit: 'unités' },
      { id: 'r4', label: 'Sable', quantity: 800, unit: 'm3' }
    ],
    kpis: {
      budget: 450000000,
      expended: 445000000,
      workers: 85
    }
  },
  {
    id: '3',
    title: 'Pont Mobile sur le Mouhoun',
    description: 'Construction d\'un ouvrage d\'art stratégique pour désenclaver les zones de production agricole.',
    status: 'PROGRAMME',
    progress: 0,
    location: {
      lat: 12.0667,
      lng: -3.4833,
      region: 'Boucle du Mouhoun',
      address: 'Dédougou'
    },
    startDate: '2025-07-01',
    endDate: '2026-06-30',
    manager: 'Lt. Colonel David Sanou',
    type: 'PONT',
    images: {},
    resources: [
      { id: 'r5', label: 'Acier', quantity: 300, unit: 'tonnes' }
    ],
    kpis: {
      budget: 2800000000,
      expended: 0,
      workers: 0
    }
  },
  {
    id: '4',
    title: 'Boucle du Boulkiemdé',
    description: 'Bitumage de la route circulaire desservant les communes rurales autour de Koudougou.',
    status: 'EN_COURS',
    progress: 30,
    location: {
      lat: 12.2500,
      lng: -2.3667,
      region: 'Centre-Ouest',
      address: 'Périphérie Koudougou'
    },
    startDate: '2025-03-10',
    endDate: '2026-04-15',
    manager: 'Maj. Moussa Sawadogo',
    type: 'ROUTE',
    images: {
      before: 'https://images.unsplash.com/photo-1590483734724-383b9f44920b?q=80&w=1000'
    },
    resources: [],
    kpis: {
      budget: 3200000000,
      expended: 800000000,
      workers: 210
    }
  },
  {
    id: '5',
    title: 'Aménagement de la Place de la Nation à Fada',
    description: 'Pavage et embellissement de l\'espace public central pour les cérémonies régionales.',
    status: 'ALERTE',
    progress: 45,
    location: {
      lat: 12.0667,
      lng: 0.3667,
      region: 'Est',
      address: 'Centre-ville Fada N\'Gourma'
    },
    startDate: '2025-01-20',
    endDate: '2025-08-30',
    manager: 'Lt. Fatim Ouattara',
    type: 'PAVAGE',
    images: {},
    resources: [],
    kpis: {
      budget: 300000000,
      expended: 220000000,
      workers: 45
    }
  }
];

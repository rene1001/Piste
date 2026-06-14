import { Contribution } from '../types';

export const mockContributions: Contribution[] = [
  {
    id: 'c1',
    donorName: 'Cercle des Amis de Ouaga',
    type: 'NUMERAIRE',
    amount: 5000000,
    date: '2026-05-12',
    status: 'VALIDE'
  },
  {
    id: 'c2',
    donorName: 'Ets. Sawadogo & Fils',
    type: 'NATURE',
    resourceType: 'Ciment',
    quantity: 100,
    date: '2026-06-01',
    status: 'VALIDE'
  },
  {
    id: 'c3',
    donorName: 'Anonyme',
    type: 'NUMERAIRE',
    amount: 250000,
    date: '2026-06-10',
    status: 'VALIDE'
  },
  {
    id: 'c4',
    donorName: 'Groupement des Jeunes de Bobo',
    type: 'NATURE',
    resourceType: 'Main d\'œuvre (Journées)',
    quantity: 50,
    date: '2026-06-14',
    status: 'EN_ATTENTE'
  }
];

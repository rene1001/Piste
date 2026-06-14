/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProjectStatus = 'PROGRAMME' | 'EN_COURS' | 'ACHEVE' | 'ALERTE';

export interface Location {
  lat: number;
  lng: number;
  address?: string;
  region: string;
}

export interface ResourceNeed {
  id: string;
  label: string;
  quantity: number;
  unit: string;
}

export interface Chantier {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  location: Location;
  startDate: string;
  endDate: string;
  manager: string;
  type: 'ROUTE' | 'PONT' | 'PAVAGE' | 'AUTRE';
  images: {
    before?: string;
    during?: string[];
    after?: string;
  };
  resources: ResourceNeed[];
  kpis: {
    budget: number;
    expended: number;
    workers: number;
  };
}

export interface StockItem {
  id: string;
  category: string;
  label: string;
  quantity: number;
  unit: string;
  minThreshold: number;
  lastUpdated: string;
}

export interface Contribution {
  id: string;
  donorName: string;
  type: 'NUMERAIRE' | 'NATURE';
  amount?: number;
  resourceType?: string;
  quantity?: number;
  date: string;
  status: 'VALIDE' | 'EN_ATTENTE';
}

export interface ContributorGroup {
  id: string;
  name: string;
  type: 'ECOLE' | 'ASSOCIATION' | 'ADMINISTRATION' | 'AUTRE';
  membersCount: number;
  joinedDate: string;
  region: string;
  engagementScore: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'RESPONSABLE' | 'AGENT' | 'LECTEUR';
  avatar?: string;
}

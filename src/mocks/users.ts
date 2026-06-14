import { User } from '../types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Lt. Col. Zongo',
    email: 'zongo@piste.bf',
    role: 'ADMIN',
    avatar: 'https://ui-avatars.com/api/?name=Zongo&background=2D6A4F&color=fff'
  },
  {
    id: 'u2',
    name: 'Cpt. Konaté',
    email: 'konate@piste.bf',
    role: 'RESPONSABLE',
    avatar: 'https://ui-avatars.com/api/?name=Konate&background=F4A261&color=fff'
  },
  {
    id: 'u3',
    name: 'Sgt. Bamogo',
    email: 'bamogo@piste.bf',
    role: 'AGENT',
    avatar: 'https://ui-avatars.com/api/?name=Bamogo&background=E63946&color=fff'
  }
];

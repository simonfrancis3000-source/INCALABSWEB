import { Promotion, Store, Transaction, User } from '../types';

export const user: User = {
  id: 'user-001',
  name: 'Marisol',
  pointsBalance: 1280,
};

export const stores: Store[] = [
  {
    id: 'store-001',
    name: 'La Esquina Market',
    distance: '0.2 mi',
    location: 'Oak & 7th',
    address: '701 Oak Street',
  },
  {
    id: 'store-002',
    name: 'Panadería Luz',
    distance: '0.4 mi',
    location: 'Maple Avenue',
    address: '44 Maple Avenue',
  },
  {
    id: 'store-003',
    name: 'Rivera Family Pharmacy',
    distance: '0.7 mi',
    location: 'Main Street',
    address: '118 Main Street',
  },
];

export const transactions: Transaction[] = [
  { storeId: 'store-001', amount: 23.5, pointsEarned: 48 },
  { storeId: 'store-002', amount: 12.0, pointsEarned: 25 },
];

export const promotions: Promotion[] = [
  {
    id: 'promo-001',
    title: 'Double future points on fresh produce',
    description: 'Earn 2x points this week when you buy fruits and vegetables at participating markets.',
    storeId: 'store-001',
    active: true,
    validUntil: 'May 31',
  },
  {
    id: 'promo-002',
    title: 'Bakery morning boost',
    description: 'Add 35 bonus points for your family future with any morning bakery purchase.',
    storeId: 'store-002',
    active: true,
    validUntil: 'Jun 7',
  },
  {
    id: 'promo-003',
    title: 'Neighborhood care campaign',
    description: 'Local wellness distributors are adding bonus points on everyday essentials.',
    active: true,
    validUntil: 'Jun 15',
  },
];

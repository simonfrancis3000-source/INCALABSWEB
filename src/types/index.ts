export type TabKey = 'home' | 'scan' | 'stores' | 'promotions' | 'profile';

export type User = {
  id: string;
  name: string;
  pointsBalance: number;
};

export type Store = {
  id: string;
  name: string;
  distance: string;
  location: string;
  address?: string;
};

export type Transaction = {
  storeId: string;
  amount: number;
  pointsEarned: number;
};

export type Promotion = {
  id: string;
  title: string;
  description: string;
  storeId?: string;
  active: boolean;
  validUntil: string;
};

// ===================================
// 1. user.state.ts (MODÈLE DE DONNÉES)
// ===================================

export interface Address {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface OrderSummary {
  id: string;
  date: string;
  total: number;
  status: 'en_cours' | 'expediee' | 'livree';
  itemCount: number;
}

export interface UserPreferences {
  newsletter: boolean;
  defaultMinRating?: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  fullName?: string;
  defaultAddress?: Address;
  preferences: UserPreferences;
}

export interface UserState {
  user: User | null;
  orders: OrderSummary[];
  loading: boolean;
  error: string | null;
}
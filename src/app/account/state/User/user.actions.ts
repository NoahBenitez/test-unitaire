import { createAction, props } from '@ngrx/store';
import { User, UserPreferences, OrderSummary } from './user.state';

// ========================================
// ACTIONS PROFIL UTILISATEUR
// ========================================

export const loadUserProfile = createAction(
  '[User] Load Profile'
);

export const loadUserProfileSuccess = createAction(
  '[User] Load Profile Success',
  props<{ user: User }>()
);

export const loadUserProfileFailure = createAction(
  '[User] Load Profile Failure',
  props<{ error: string }>()
);

// ========================================
// ACTIONS PRÉFÉRENCES
// ========================================

export const updateUserPreferences = createAction(
  '[User] Update Preferences',
  props<{ preferences: Partial<UserPreferences> }>()
);

// ========================================
// ACTIONS COMMANDES
// ========================================

// ========================================
// ACTIONS COMMANDES
// ========================================

export const loadUserOrders = createAction(
  '[User] Load Orders'
);

export const loadUserOrdersSuccess = createAction(
  '[User] Load Orders Success',
  props<{ orders: OrderSummary[] }>()
);

export const loadUserOrdersFailure = createAction(
  '[User] Load Orders Failure',
  props<{ error: string }>()
);
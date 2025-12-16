import { createReducer, on } from '@ngrx/store';
import { UserState } from './user.state';  // ✅ AJOUTEZ CETTE LIGNE
import * as UserActions from './user.actions';

export const initialState: UserState = {
  user: null,
  orders: [],
  loading: false,
  error: null
};

export const userReducer = createReducer(
  initialState,
  on(UserActions.loadUserProfile, (state) => ({ 
    ...state, 
    loading: true 
  })),
  on(UserActions.loadUserProfileSuccess, (state, { user }) => ({
    ...state,
    user,
    loading: false,
    error: null
  })),
  on(UserActions.loadUserProfileFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(UserActions.loadUserOrders, (state) => ({
    ...state,
    loading: true
  })),
  on(UserActions.loadUserOrdersSuccess, (state, { orders }) => ({
    ...state,
    orders,
    loading: false,
    error: null
  })),
  on(UserActions.loadUserOrdersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(UserActions.updateUserPreferences, (state, { preferences }) => ({
    ...state,
    user: state.user ? {
      ...state.user,
      preferences: {
        ...state.user.preferences,
        ...preferences
      }
    } : null
  }))
);
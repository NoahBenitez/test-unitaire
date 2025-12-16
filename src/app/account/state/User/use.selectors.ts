import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserState } from './user.state';  // ✅ AJOUTEZ CETTE LIGNE

export const selectUserState = createFeatureSelector<UserState>('user');

export const selectUser = createSelector(
  selectUserState,
  (state) => state.user
);

export const selectUserOrders = createSelector(
  selectUserState,
  (state) => state.orders
);

export const selectUserLoading = createSelector(
  selectUserState,
  (state) => state.loading
);

export const selectUserError = createSelector(
  selectUserState,
  (state) => state.error
);

export const selectOrdersByStatus = (status: string) =>
  createSelector(
    selectUserOrders,
    (orders) => orders.filter((order) => order.status === status)
  );

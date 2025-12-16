// src/app/account/state/User/user.effects.ts
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, tap } from 'rxjs/operators';
import * as UserActions from './user.actions';

@Injectable()
export class UserEffects {
  
  // Effect pour charger le profil utilisateur
  loadUserProfile$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadUserProfile),
      switchMap(() =>
        fetch('/api/me')
          .then(response => {
            if (!response.ok) {
              throw new Error('Failed to load user profile');
            }
            return response.json();
          })
          .then(user => {
            console.log('✅ Profil utilisateur chargé:', user);
            return UserActions.loadUserProfileSuccess({ user });
          })
          .catch(error => {
            console.error('❌ Erreur chargement profil:', error);
            return UserActions.loadUserProfileFailure({ 
              error: error.message || 'Erreur inconnue' 
            });
          })
      )
    )
  );

  // Effect pour charger les commandes
  loadUserOrders$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadUserOrders),
      switchMap(() =>
        fetch('/api/me/orders')
          .then(response => {
            if (!response.ok) {
              throw new Error('Failed to load orders');
            }
            return response.json();
          })
          .then(orders => {
            console.log('✅ Commandes chargées:', orders);
            return UserActions.loadUserOrdersSuccess({ orders });
          })
          .catch(error => {
            console.error('❌ Erreur chargement commandes:', error);
            return UserActions.loadUserOrdersFailure({ 
              error: error.message || 'Erreur inconnue' 
            });
          })
      )
    )
  );

  // Effect pour mettre à jour les préférences
  updatePreferences$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.updateUserPreferences),
      switchMap(({ preferences }) =>
        fetch('/api/me', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ preferences })
        })
          .then(response => {
            if (!response.ok) {
              throw new Error('Failed to update preferences');
            }
            return response.json();
          })
          .then(() => {
            console.log('✅ Préférences mises à jour');
            // Recharger le profil après la mise à jour
            return UserActions.loadUserProfile();
          })
          .catch(error => {
            console.error('❌ Erreur mise à jour préférences:', error);
            return UserActions.loadUserProfileFailure({ 
              error: error.message || 'Erreur inconnue' 
            });
          })
      )
    )
  );

  constructor(private actions$: Actions) {}
}
// src/app/account/pages/profile-page/profile-page.component.ts
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../../state/User/user.state';
import { selectUser, selectUserLoading, selectUserError } from '../../state/User/use.selectors';
import { loadUserProfile, updateUserPreferences } from '../../state/User/user.actions';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfilePageComponent implements OnInit {
  user$: Observable<User | null>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  constructor(private store: Store) {
    // Sélection des observables NgRx
    this.user$ = this.store.select(selectUser);
    this.loading$ = this.store.select(selectUserLoading);
    this.error$ = this.store.select(selectUserError);
  }

  ngOnInit(): void {
    // Charger le profil utilisateur dès l'initialisation
    this.store.dispatch(loadUserProfile());
  }

  /**
   * Met à jour la préférence newsletter de l'utilisateur
   * @param checked état du checkbox
   */
  onNewsletterChange(checked: boolean): void {
    this.store.dispatch(
      updateUserPreferences({
        preferences: { newsletter: checked }
      })
    );
  }

  /**
   * Met à jour la note minimale par défaut de l'utilisateur
   * @param value valeur choisie
   */
  onMinRatingChange(value: number): void {
    if (value < 0 || value > 5) {
      console.warn('⚠️ La note minimale doit être comprise entre 0 et 5');
      return;
    }

    this.store.dispatch(
      updateUserPreferences({
        preferences: { defaultMinRating: value }
      })
    );
  }
}

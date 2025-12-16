import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { AccountRoutingModule } from './account-routing.module';
import { userReducer } from './state/User/user.reducer';
import { UserEffects } from './state/User/user.effects';

import { ProfilePageComponent } from './pages/profile-page/profile-page.component';

@NgModule({
  imports: [
    CommonModule,
    AccountRoutingModule,
    StoreModule.forFeature('user', userReducer),
    EffectsModule.forFeature([UserEffects]),
    ProfilePageComponent
  ]
})
export class AccountModule {}

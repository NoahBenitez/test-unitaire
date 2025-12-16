import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login-page/login-page.component')
        .then(m => m.LoginPageComponent)
  },

  {
    path: 'shop',
    loadComponent: () =>
      import('./shop/state/cart/shop-page.component')
        .then(m => m.ShopPageComponent)
  },

  {
    path: 'shop/product/:id',
    loadComponent: () =>
      import('./shop/state/cart/product-details-page.component')
        .then(m => m.ProductDetailsPageComponent)
  },

  {
    path: 'shop/cart',
    loadComponent: () =>
      import('./shop/state/cart/cart-page.component')
        .then(m => m.CartPageComponent)
  },

  {
    path: 'shop/checkout',
    loadComponent: () =>
      import('./shop/state/cart/checkout.component')
        .then(m => m.CheckoutComponent)
  },

  {
    path: 'account',
    loadChildren: () =>
      import('./account/account.module').then(m => m.AccountModule)
  },

  { path: '**', redirectTo: 'login', pathMatch: 'full' }
];

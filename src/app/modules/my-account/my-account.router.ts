import { Routes } from '@angular/router';
import { returnsSeoRouteData } from '../support/support-route-data';

export const myAccountRouter: Routes = [
  {
    path: '',
    redirectTo: 'profile',
    pathMatch: 'full',
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./components/personal-profile/personal-profile.component').then(
        (module) => module.PersonalProfileComponent,
      ),
  },
  {
    path: 'orders',
    loadComponent: () =>
      import('./components/order/order.component').then(
        (module) => module.OrderComponent,
      ),
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./components/wishlist/wishlist.component').then(
        (module) => module.WishlistComponent,
      ),
  },
  {
    path: 'addresses',
    loadComponent: () =>
      import('./components/save-address/save-address.component').then(
        (module) => module.SaveAddressComponent,
      ),
  },
  {
    path: 'payment-methods',
    loadComponent: () =>
      import('./components/payment/payment.component').then(
        (module) => module.PaymentComponent,
      ),
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./components/my-shoping-cart/my-shoping-cart.component').then(
        (module) => module.MyShopingCartComponent,
      ),
  },
  {
    path: 'track-orders',
    loadComponent: () =>
      import('./components/track-order/track-order.component').then(
        (module) => module.TrackOrderComponent,
      ),
  },
  {
    path: 'returns',
    data: returnsSeoRouteData,
    loadComponent: () =>
      import('./components/return-refunds/return-refunds.component').then(
        (module) => module.ReturnRefundsComponent,
      ),
  },
  {
    path: 'coupons',
    loadComponent: () =>
      import('./components/coupons-promos/coupons-promos.component').then(
        (module) => module.CouponsPromosComponent,
      ),
  },
  {
    path: 'notifications',
    loadComponent: () =>
      import('./components/notification/notification.component').then(
        (module) => module.NotificationComponent,
      ),
  },
  {
    path: 'support',
    loadComponent: () =>
      import('./components/customer-care/customer-care.component').then(
        (module) => module.CustomerCareComponent,
      ),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./components/settings/settings.component').then(
        (module) => module.SettingsComponent,
      ),
  },
  { path: 'save-address', redirectTo: 'addresses', pathMatch: 'full' },
  { path: 'payments', redirectTo: 'payment-methods', pathMatch: 'full' },
  { path: 'tracking', redirectTo: 'track-orders', pathMatch: 'full' },
  { path: 'orders/tracking', redirectTo: 'track-orders', pathMatch: 'full' },
];

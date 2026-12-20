import { Routes } from '@angular/router';
import { ProductPageComponent } from './features/storefront/product-page/product-page.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { AdminLayoutComponent } from './shared/layout/admin-layout/admin-layout.component';
import { UserLayoutComponent } from './shared/layout/user-layout/user-layout.component';
import { DashboardComponent } from './features/admin/dashboard/dashboard.component';
import { ProductOutletComponent } from './features/admin/product-management/product-outlet/product-outlet.component';
import { MyAccountComponent } from './modules/my-account/my-account.component';

export const routes: Routes = [
  {
    path: 'login',
    loadChildren: () => import('./auth/auth.router').then((x) => x.authRoutes),
  },
  {
    path: 'seller-Account',
    component: AdminLayoutComponent,
    // canActivateChild: [authGuardChildGuard],
    // data: { authRole: 'admin' },
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
        // https://codepen.io/leonam-silva-de-souza/pen/zxrKyOv
        // canActivate: [authGuardGuard],
        // data: { authRole: 'seller' },
        // loadComponent: () =>
        //   import('./features/admin/dashboard/dashboard.component').then(  c => c.DashboardComponent),
      },
      {
        path: 'products',
        component: ProductOutletComponent,
        // canActivate: [authGuardGuard],
        // data: { authRole: 'seller' },
        // loadComponent: () =>
        //   import('./features/admin/product-management/product-outlet/product-outlet.component').then(
        //     (component) => component.ProductOutletComponent,
        //   ),
      }
    ]
  },
  {
    path: '',
    component: UserLayoutComponent,
      children: [
        {
          path: '',
          redirectTo: 'product',
          pathMatch: 'full',
        },
      {
        path: 'product',
        component:ProductPageComponent,
        data: { staticInfo: 'Some Config Data' } // Static route data
      },
      {
        path: 'Product',
        redirectTo: 'product',
        pathMatch: 'full',
      },
      {
        path: 'newsFeed',
        loadChildren: () =>
          import('./modules/newsFeed/newsFeed.routes').then((module) => module.newsRoutes),
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./modules/contact-us/main-contact-us-section/main-contact-us-section.component')
            .then((module) => module.MainContactUsSectionComponent),
      },
      {
        path: 'contactUs',
        redirectTo: 'contact',
        pathMatch: 'full',
      },
      {
        path: 'help',
        loadComponent: () =>
          import('./modules/support/support-info/support-info.component').then(
            (module) => module.SupportInfoComponent,
          ),
        data: {
          supportInfo: {
            title: 'Help Center',
            description:
              'Find quick answers and practical guidance for shopping, delivery, account, and payment questions.',
            eyebrow: 'Customer help',
            icon: 'fa-solid fa-circle-question',
            items: [
              {
                title: 'Orders and delivery',
                description:
                  'Track packages, review delivery updates, and get help with an order that is running late.',
                icon: 'fa-solid fa-truck-fast',
              },
              {
                title: 'Returns and refunds',
                description:
                  'Start a return, check return progress, and understand when a refund will reach your account.',
                icon: 'fa-solid fa-arrow-rotate-left',
              },
              {
                title: 'Account and payments',
                description:
                  'Manage profile details, saved addresses, payment methods, and account security.',
                icon: 'fa-solid fa-user-shield',
              },
              {
                title: 'Contact support',
                description:
                  'Use our contact page when you need personal help from the eMyshop support team.',
                icon: 'fa-solid fa-headset',
              },
            ],
          },
        },
      },
      {
        path: 'faqs',
        loadComponent: () =>
          import('./modules/support/support-info/support-info.component').then(
            (module) => module.SupportInfoComponent,
          ),
        data: {
          supportInfo: {
            title: 'Frequently Asked Questions',
            description:
              'Browse answers to the questions customers ask most often.',
            eyebrow: 'Quick answers',
            icon: 'fa-solid fa-comments',
            items: [
              {
                title: 'Where is my order?',
                description:
                  'Open My Orders or Order Tracking to see the latest carrier update and estimated delivery date.',
                icon: 'fa-solid fa-location-dot',
              },
              {
                title: 'How do returns work?',
                description:
                  'Start a return from your account within the eligible return window, then follow the provided instructions.',
                icon: 'fa-solid fa-box-open',
              },
              {
                title: 'When will my refund arrive?',
                description:
                  'Refunds are usually issued after the returned item is received and inspected. Timing depends on your payment provider.',
                icon: 'fa-solid fa-money-bill-transfer',
              },
              {
                title: 'How is my information protected?',
                description:
                  'eMyshop uses secure account and payment practices to protect your personal and checkout information.',
                icon: 'fa-solid fa-shield-halved',
              },
            ],
          },
        },
      },
      {
        path: 'shipping',
        loadComponent: () =>
          import('./modules/support/support-info/support-info.component').then(
            (module) => module.SupportInfoComponent,
          ),
        data: {
          supportInfo: {
            title: 'Shipping Information',
            description:
              'Review delivery options, order processing, and what to expect when your package is on the way.',
            eyebrow: 'Delivery details',
            icon: 'fa-solid fa-truck',
            items: [
              {
                title: 'Order processing',
                description:
                  'Orders are prepared after payment confirmation. Processing time can vary by seller and product.',
                icon: 'fa-solid fa-box',
              },
              {
                title: 'Delivery estimates',
                description:
                  'Estimated delivery dates appear during checkout and in your order details. Carrier delays may affect these dates.',
                icon: 'fa-solid fa-calendar-check',
              },
              {
                title: 'Tracking updates',
                description:
                  'Use Order Tracking to follow your package as it moves through the carrier network.',
                icon: 'fa-solid fa-route',
              },
              {
                title: 'Address changes',
                description:
                  'Contact support promptly if a delivery address needs to be corrected before the order ships.',
                icon: 'fa-solid fa-map-location-dot',
              },
            ],
          },
        },
      },
      {
        path: 'privacy',
        loadComponent: () =>
          import('./modules/support/support-info/support-info.component').then(
            (module) => module.SupportInfoComponent,
          ),
        data: {
          supportInfo: {
            title: 'Privacy & Security',
            description:
              'Learn how eMyshop handles account information, checkout details, and secure access.',
            eyebrow: 'Your information',
            icon: 'fa-solid fa-lock',
            items: [
              {
                title: 'Information we collect',
                description:
                  'We use account, order, and checkout details to provide services, fulfill orders, and improve the shopping experience.',
                icon: 'fa-solid fa-file-lines',
              },
              {
                title: 'Secure account access',
                description:
                  'Protect your account with a strong password and keep sign-in details private.',
                icon: 'fa-solid fa-key',
              },
              {
                title: 'Payment security',
                description:
                  'Payment details are handled through secure checkout processes and are not stored in the footer or support pages.',
                icon: 'fa-solid fa-credit-card',
              },
              {
                title: 'Privacy choices',
                description:
                  'Contact support if you need help reviewing or updating the personal information connected to your account.',
                icon: 'fa-solid fa-user-check',
              },
            ],
          },
        },
      },
      {
        path: 'returns',
        loadComponent: () =>
          import('./modules/my-account/components/return-refunds/return-refunds.component')
            .then((module) => module.ReturnRefundsComponent),
      },
      {
          path:'account',
          component:MyAccountComponent,
          loadChildren:()=>import('./modules/my-account/my-account.router').then(x=>x.myAccountRouter)
          // children for small nested routes.
          // loadChildren for feature modules such as my-account, admin, reports, and settings.
          // loadComponent for lazy-loading individual standalone components.
        }
    ]
  },
  {
    path:'store',
    loadChildren:()=>import('./modules/create-store/create-store.routes').then(x=>x.createStoreRoutes)
  },
  {
    path: '**',
    component: PageNotFoundComponent,
  },
];

import { Routes } from '@angular/router';
import { ProductPageComponent } from './features/storefront/product-page/product-page.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { AdminLayoutComponent } from './shared/layout/admin-layout/admin-layout.component';
import { UserLayoutComponent } from './shared/layout/user-layout/user-layout.component';
import { DashboardComponent } from './features/admin/dashboard/dashboard.component';
import { ProductOutletComponent } from './features/admin/product-management/product-outlet/product-outlet.component';
import { MyAccountComponent } from './modules/my-account/my-account.component';
import {
  cancellationPolicyRouteData,
  contactSeoRouteData,
  cookiePolicyRouteData,
  disclaimerPolicyRouteData,
  faqSupportRouteData,
  helpSupportRouteData,
  privacyPolicyRouteData,
  privacySecurityPolicyRouteData,
  refundPolicyRouteData,
  returnsSeoRouteData,
  sellerPolicyRouteData,
  shippingSupportRouteData,
  termsPolicyRouteData,
} from './modules/support/support-route-data';

export const routes = [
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
      },
      {
        path: 'shop-configuration',
        loadComponent: () =>
          import('./features/admin/shop-configuration/shop-configuration.component')
            .then((c) => c.ShopConfigurationComponent),
        children: [
          {
            path: '',
            redirectTo: 'category-details',
            pathMatch: 'full',
          },
          {
            path: 'category-details',
            loadComponent: () =>
              import('./features/admin/shop-configuration/shop-configuration-section.component')
                .then((c) => c.ShopConfigurationSectionComponent),
            data: { section: 'category-details' },
          },
          {
            path: 'images-documents',
            loadComponent: () =>
              import('./features/admin/shop-configuration/shop-configuration-section.component')
                .then((c) => c.ShopConfigurationSectionComponent),
            data: { section: 'images-documents' },
          },
          {
            path: 'business-operations',
            loadComponent: () =>
              import('./features/admin/shop-configuration/shop-configuration-section.component')
                .then((c) => c.ShopConfigurationSectionComponent),
            data: { section: 'business-operations' },
          },
          {
            path: 'delivery-service-areas',
            loadComponent: () =>
              import('./features/admin/shop-configuration/shop-configuration-section.component')
                .then((c) => c.ShopConfigurationSectionComponent),
            data: { section: 'delivery-service-areas' },
          },
          {
            path: 'payment-settings',
            loadComponent: () =>
              import('./features/admin/shop-configuration/shop-configuration-section.component')
                .then((c) => c.ShopConfigurationSectionComponent),
            data: { section: 'payment-settings' },
          },
        ],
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
        data: contactSeoRouteData,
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
        data: helpSupportRouteData,
      },
      {
        path: 'faqs',
        loadComponent: () =>
          import('./modules/support/support-info/support-info.component').then(
            (module) => module.SupportInfoComponent,
          ),
        data: faqSupportRouteData,
      },
      {
        path: 'shipping',
        loadComponent: () =>
          import('./modules/support/support-info/support-info.component').then(
            (module) => module.SupportInfoComponent,
          ),
        data: shippingSupportRouteData,
      },
      {
        path: 'privacy',
        loadComponent: () =>
          import('./modules/support/policy-page/policy-page.component').then(
            (module) => module.PolicyPageComponent,
          ),
        data: privacySecurityPolicyRouteData,
      },
      {
        path: 'returns',
        loadComponent: () =>
          import('./modules/my-account/components/return-refunds/return-refunds.component')
            .then((module) => module.ReturnRefundsComponent),
        data: returnsSeoRouteData,
      },
      {
        path: 'privacy-policy',
        loadComponent: () =>
          import('./modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: privacyPolicyRouteData,
      },
      {
        path: 'terms',
        loadComponent: () =>
          import('./modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: termsPolicyRouteData,
      },
      {
        path: 'refund-policy',
        loadComponent: () =>
          import('./modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: refundPolicyRouteData,
      },
      {
        path: 'cookie-policy',
        loadComponent: () =>
          import('./modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: cookiePolicyRouteData,
      },
      {
        path: 'seller-policy',
        loadComponent: () =>
          import('./modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: sellerPolicyRouteData,
      },
      {
        path: 'cancellation-policy',
        loadComponent: () =>
          import('./modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: cancellationPolicyRouteData,
      },
      {
        path: 'disclaimer',
        loadComponent: () =>
          import('./modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: disclaimerPolicyRouteData,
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
] satisfies Routes;

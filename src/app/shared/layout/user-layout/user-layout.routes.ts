import { Routes } from '@angular/router';
import { ProductPageComponent } from '../../../features/storefront/product-page/product-page.component';
import { MyAccountComponent } from '../../../modules/my-account/my-account.component';
import { UserLayoutComponent } from './user-layout.component';
import { cancellationPolicyRouteData, contactSeoRouteData, cookiePolicyRouteData, disclaimerPolicyRouteData, faqSupportRouteData, helpSupportRouteData, privacyPolicyRouteData, privacySecurityPolicyRouteData, refundPolicyRouteData, returnsSeoRouteData, sellerPolicyRouteData, shippingSupportRouteData, termsPolicyRouteData } from '../../../modules/support/support-route-data';
import { DiscoverMoreComponent } from '../../../features/storefront/discover-more/discover-more.component';

export  const UserLayoutRoutes: Routes = [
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
        path: 'Product',
        redirectTo: 'product',
        pathMatch: 'full',
      },
            {
        path: 'product',
        component:ProductPageComponent,
        data: { staticInfo: 'Some Config Data' }
      },
      {
        path: 'discover-more',
        component:DiscoverMoreComponent,
        data: { staticInfo: 'Some Config Data' }
      },
      {
        path: 'trending',
        loadComponent: () =>
          import('../../../features/storefront/trending/trending.component').then((module) => module.TrendingComponent),
      },
            {
        path: 'explore-nearby',
        loadComponent: () =>
          import('../../../features/storefront/explore-nearby/explore-nearby.component').then((module) => module.ExploreNearbyComponent),
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('../../../modules/contact-us/main-contact-us-section/main-contact-us-section.component')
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
          import('../../../modules/support/support-info/support-info.component').then(
            (module) => module.SupportInfoComponent,
          ),
        data: helpSupportRouteData,
      },
      {
        path: 'faqs',
        loadComponent: () =>
          import('../../../modules/support/support-info/support-info.component').then(
            (module) => module.SupportInfoComponent,
          ),
        data: faqSupportRouteData,
      },
      {
        path: 'shipping',
        loadComponent: () =>
          import('../../../modules/support/support-info/support-info.component').then(
            (module) => module.SupportInfoComponent,
          ),
        data: shippingSupportRouteData,
      },
      {
        path: 'privacy',
        loadComponent: () =>
          import('../../../modules/support/policy-page/policy-page.component').then(
            (module) => module.PolicyPageComponent,
          ),
        data: privacySecurityPolicyRouteData,
      },
      {
        path: 'returns',
        loadComponent: () =>
          import('../../../modules/my-account/components/return-refunds/return-refunds.component')
            .then((module) => module.ReturnRefundsComponent),
        data: returnsSeoRouteData,
      },
      {
        path: 'privacy-policy',
        loadComponent: () =>
          import('../../../modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: privacyPolicyRouteData,
      },
      {
        path: 'terms',
        loadComponent: () =>
          import('../../../modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: termsPolicyRouteData,
      },
      {
        path: 'refund-policy',
        loadComponent: () =>
          import('../../../modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: refundPolicyRouteData,
      },
      {
        path: 'cookie-policy',
        loadComponent: () =>
          import('../../../modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: cookiePolicyRouteData,
      },
      {
        path: 'seller-policy',
        loadComponent: () =>
          import('../../../modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: sellerPolicyRouteData,
      },
      {
        path: 'cancellation-policy',
        loadComponent: () =>
          import('../../../modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: cancellationPolicyRouteData,
      },
      {
        path: 'disclaimer',
        loadComponent: () =>
          import('../../../modules/support/policy-page/policy-page.component')
            .then((module) => module.PolicyPageComponent),
        data: disclaimerPolicyRouteData,
      },
      {
          path:'account',
          component:MyAccountComponent,
          loadChildren:()=>import('../../../modules/my-account/my-account.router').then(x=>x.myAccountRouter)
          // children for small nested routes.
          // loadChildren for feature modules such as my-account, admin, reports, and settings.
          // loadComponent for lazy-loading individual standalone components.
        }
    ]
  }
]

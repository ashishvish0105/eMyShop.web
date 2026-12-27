import { Routes } from '@angular/router';
import { ProductPageComponent } from '../../features/storefront/product-page/product-page.component';
import { MyAccountComponent } from '../../modules/my-account/my-account.component';
import { contactSeoRouteData, helpSupportRouteData, faqSupportRouteData, shippingSupportRouteData, privacySecurityPolicyRouteData, returnsSeoRouteData, privacyPolicyRouteData, termsPolicyRouteData, refundPolicyRouteData, cookiePolicyRouteData, sellerPolicyRouteData, cancellationPolicyRouteData, disclaimerPolicyRouteData } from '../../modules/support/support-route-data';
import { UserLayoutComponent } from './user-layout/user-layout.component';
import { DashboardComponent } from '../../features/admin/dashboard/dashboard.component';
import { ProductOutletComponent } from '../../features/admin/product-management/product-outlet/product-outlet.component';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';

export  const LayoutRoutes: Routes = [
  {
    path: 'seller-Account',
    loadChildren:()=>import('./admin-layout/admin-layout.routes').then(x=>x.AdminLayoutRoutes)
  },
  {
    path: '',
    loadChildren:()=>import('./user-layout/user-layout.routes').then(x=>x.UserLayoutRoutes)
  },
  {
    path:'store',
    loadChildren:()=>import('../../modules/create-store/create-store.routes').then(x=>x.createStoreRoutes)
  },
]

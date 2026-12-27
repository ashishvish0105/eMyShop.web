import { Routes } from '@angular/router';

import { DashboardComponent } from '../../../features/admin/dashboard/dashboard.component';
import { ProductOutletComponent } from '../../../features/admin/product-management/product-outlet/product-outlet.component';
import { AdminLayoutComponent } from '.././admin-layout/admin-layout.component';

export  const AdminLayoutRoutes: Routes = [
    {
      path: '',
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
          //   import('../../../features/admin/dashboard/dashboard.component').then(  c => c.DashboardComponent),
        },
        {
          path: 'products',
          component: ProductOutletComponent,
          // canActivate: [authGuardGuard],
          // data: { authRole: 'seller' },
          // loadComponent: () =>
          //   import('../../../features/admin/product-management/product-outlet/product-outlet.component').then(
          //     (component) => component.ProductOutletComponent,
          //   ),
        },
        {
          path: 'shop-configuration',
          loadComponent: () =>
            import('../../../features/admin/shop-configuration/shop-configuration.component')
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
                import('../../../features/admin/shop-configuration/shop-configuration-section.component')
                  .then((c) => c.ShopConfigurationSectionComponent),
              data: { section: 'category-details' },
            },
            {
              path: 'images-documents',
              loadComponent: () =>
                import('../../../features/admin/shop-configuration/shop-configuration-section.component')
                  .then((c) => c.ShopConfigurationSectionComponent),
              data: { section: 'images-documents' },
            },
            {
              path: 'business-operations',
              loadComponent: () =>
                import('../../../features/admin/shop-configuration/shop-configuration-section.component')
                  .then((c) => c.ShopConfigurationSectionComponent),
              data: { section: 'business-operations' },
            },
            {
              path: 'delivery-service-areas',
              loadComponent: () =>
                import('../../../features/admin/shop-configuration/shop-configuration-section.component')
                  .then((c) => c.ShopConfigurationSectionComponent),
              data: { section: 'delivery-service-areas' },
            },
            {
              path: 'payment-settings',
              loadComponent: () =>
                import('../../../features/admin/shop-configuration/shop-configuration-section.component')
                  .then((c) => c.ShopConfigurationSectionComponent),
              data: { section: 'payment-settings' },
            },
          ],
        }
      ]
    }
]

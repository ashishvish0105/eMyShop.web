import { Routes } from '@angular/router';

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

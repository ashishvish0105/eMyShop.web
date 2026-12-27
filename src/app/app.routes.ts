import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';

export const routes = [
  {
    path: 'login',
    loadChildren: () => import('./auth/auth.router').then((x) => x.authRoutes),
  },
  {
    path: '',
    loadChildren: () => import('./shared/layout/layout.routes').then((x) => x.LayoutRoutes),
  },
  {
    path: '**',
    component: PageNotFoundComponent,
  },
] satisfies Routes;

import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then(m => m.Dashboard)
  },

  {
    path: 'tracking',
    loadComponent: () =>
      import('./pages/tracking/tracking').then(m => m.Tracking)
  },

  {
    path: 'customer/:token',
    loadComponent: () =>
      import('./pages/customer/customer').then(m => m.Customer)
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
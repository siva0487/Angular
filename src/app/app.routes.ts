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
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout')
        .then(c => c.MainLayout),

    children: [

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard')
            .then(c => c.Dashboard)
      },

      {
        path: 'tracking',
        loadComponent: () =>
          import('./pages/tracking/tracking')
            .then(c => c.TrackingComponent)
      }

    ]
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
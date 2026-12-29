import { Routes } from '@angular/router';

import { MainLayoutComponent } from './layout/main-layout/main-layout';

import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

import { CustomerLayoutComponent } from './layout/customer-layout/customer-layout';
import { customerGuard } from './core/guards/customer.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register').then((m) => m.RegisterComponent),
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard, adminGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then((m) => m.DashboardComponent),
      },
      {
        path: 'products',
        loadComponent: () => import('./features/products/products').then((m) => m.Products),
      },
      {
        path: 'categories',
        loadComponent: () => import('./features/categories/categories').then((m) => m.Categories),
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/orders/orders').then((m) => m.Orders),
      },
    ],
  },
  {
    path: 'shop',
    component: CustomerLayoutComponent,
    canActivate: [authGuard, customerGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/customer-home/customer-home').then((m) => m.CustomerHome),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];

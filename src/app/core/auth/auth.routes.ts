import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./component/login/login').then((m) => m.Login),
  },
  {
    path: 'signup',
    loadComponent: () => import('./component/signup/signup').then((m) => m.Signup),
  },
];

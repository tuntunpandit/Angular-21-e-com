import { Routes } from '@angular/router';

export const consumerRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'products',
    loadComponent: () => import('./products/products').then((m) => m.Products),
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./product-details/product-details').then((m) => m.ProductDetails),
  },
  {
    path: 'cart',
    loadComponent: () => import('./cart/cart').then((m) => m.Cart),
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile').then((m) => m.Profile),
  },
  {
    path: 'wishlist',
    loadComponent: () => import('./wishlist/wishlist').then((m) => m.Wishlist),
  },
  {
    path: 'order-history',
    loadComponent: () => import('./order-history/order-history').then((m) => m.OrderHistory),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];

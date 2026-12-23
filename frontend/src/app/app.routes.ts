import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

/** Every feature is lazy-loaded — the initial bundle stays small. */
export const routes: Routes = [
  {
    path: '',
    title: 'GlowPick — Beauty Picks Worth Buying',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'products',
    title: 'Products — GlowPick',
    loadComponent: () => import('./features/products/product-list/product-list').then((m) => m.ProductList),
  },
  {
    path: 'products/:slug',
    title: 'Product — GlowPick',
    loadComponent: () => import('./features/products/product-detail/product-detail').then((m) => m.ProductDetail),
  },
  {
    path: 'categories',
    title: 'Categories — GlowPick',
    loadComponent: () => import('./features/categories/category-list/category-list').then((m) => m.CategoryList),
  },
  {
    path: 'blog',
    title: 'Beauty Blog — GlowPick',
    loadComponent: () => import('./features/blog/blog-list/blog-list').then((m) => m.BlogList),
  },
  {
    path: 'blog/:slug',
    title: 'Article — GlowPick',
    loadComponent: () => import('./features/blog/blog-detail/blog-detail').then((m) => m.BlogDetail),
  },
  {
    path: 'about',
    title: 'About — GlowPick',
    loadComponent: () => import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'contact',
    title: 'Contact — GlowPick',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'privacy',
    title: 'Privacy Policy — GlowPick',
    data: { page: 'privacy' },
    loadComponent: () => import('./features/legal/legal').then((m) => m.Legal),
  },
  {
    path: 'terms',
    title: 'Terms of Use — GlowPick',
    data: { page: 'terms' },
    loadComponent: () => import('./features/legal/legal').then((m) => m.Legal),
  },
  {
    path: 'affiliate-disclosure',
    title: 'Affiliate Disclosure — GlowPick',
    data: { page: 'affiliate-disclosure' },
    loadComponent: () => import('./features/legal/legal').then((m) => m.Legal),
  },
  {
    path: 'admin/login',
    title: 'Admin login — GlowPick',
    loadComponent: () => import('./features/admin/login/admin-login').then((m) => m.AdminLogin),
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    title: 'Admin — GlowPick',
    data: { view: 'dashboard' },
    loadComponent: () => import('./features/admin/dashboard/admin-dashboard').then((m) => m.AdminDashboard),
  },
  {
    path: 'admin/products',
    canActivate: [authGuard],
    title: 'Products — GlowPick Admin',
    data: { view: 'products' },
    loadComponent: () => import('./features/admin/dashboard/admin-dashboard').then((m) => m.AdminDashboard),
  },
  {
    path: 'admin/categories',
    canActivate: [authGuard],
    title: 'Categories — GlowPick Admin',
    data: { view: 'categories' },
    loadComponent: () => import('./features/admin/admin-views/admin-views').then((m) => m.AdminViews),
  },
  {
    path: 'admin/affiliate-links',
    canActivate: [authGuard],
    title: 'Affiliate links — GlowPick Admin',
    data: { view: 'affiliate' },
    loadComponent: () => import('./features/admin/admin-views/admin-views').then((m) => m.AdminViews),
  },
  {
    path: 'admin/deals',
    canActivate: [authGuard],
    title: 'Deals — GlowPick Admin',
    data: { view: 'deals' },
    loadComponent: () => import('./features/admin/admin-views/admin-views').then((m) => m.AdminViews),
  },
  {
    path: 'admin/products/new',
    canActivate: [authGuard],
    title: 'New product — GlowPick Admin',
    loadComponent: () => import('./features/admin/product-form/admin-product-form').then((m) => m.AdminProductForm),
  },
  {
    path: 'admin/products/:id/edit',
    canActivate: [authGuard],
    title: 'Edit product — GlowPick Admin',
    loadComponent: () => import('./features/admin/product-form/admin-product-form').then((m) => m.AdminProductForm),
  },
  {
    path: 'admin/posts',
    canActivate: [authGuard],
    title: 'Admin articles — GlowPick',
    loadComponent: () => import('./features/admin/post-list/admin-post-list').then((m) => m.AdminPostList),
  },
  {
    path: 'admin/posts/new',
    canActivate: [authGuard],
    title: 'New article — GlowPick Admin',
    loadComponent: () => import('./features/admin/post-form/admin-post-form').then((m) => m.AdminPostForm),
  },
  {
    path: 'admin/posts/:id/edit',
    canActivate: [authGuard],
    title: 'Edit article — GlowPick Admin',
    loadComponent: () => import('./features/admin/post-form/admin-post-form').then((m) => m.AdminPostForm),
  },
  {
    path: '**',
    title: 'Page not found — GlowPick',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];

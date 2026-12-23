import { CurrencyPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { categoryName, Product } from '../../../core/models/product.model';
import { isDemoAffiliateUrl } from '../../../core/services/affiliate-link.service';
import { ProductService } from '../../../core/services/product.service';
import { AdminShell } from '../admin-shell/admin-shell';

/** /admin = dashboard overview, /admin/products = full product list (route data). */
@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink, CurrencyPipe, AdminShell],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboard implements OnInit {
  readonly view = input<'dashboard' | 'products'>('products');

  private readonly productsApi = inject(ProductService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly message = signal('');
  protected readonly error = signal('');
  protected readonly categoryName = categoryName;

  protected readonly stats = computed(() => ({
    total: this.products().length,
    featured: this.products().filter((p) => p.featured).length,
    live: this.products().filter((p) => p.isActive).length,
    deals: this.products().filter((p) => p.compareAtPrice && p.compareAtPrice > p.price).length,
    demoLinks: this.products().filter((p) => isDemoAffiliateUrl(p.affiliateUrl)).length,
  }));

  protected readonly visibleProducts = computed(() =>
    this.view() === 'dashboard' ? this.products().slice(0, 5) : this.products(),
  );

  ngOnInit(): void { this.load(); }

  protected remove(product: Product): void {
    if (!confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    this.productsApi.delete(product._id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.products.update((items) => items.filter((p) => p._id !== product._id));
        this.message.set(`"${product.name}" deleted.`);
        this.error.set('');
      },
      error: () => this.error.set('Delete failed. Is the backend running and are you still logged in?'),
    });
  }

  private load(): void {
    this.loading.set(true);
    this.productsApi.list({ limit: 100 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => { this.products.set(res.data); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }
}

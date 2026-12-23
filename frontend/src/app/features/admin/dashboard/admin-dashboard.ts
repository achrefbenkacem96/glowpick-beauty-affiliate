import { CurrencyPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { categoryName, Product } from '../../../core/models/product.model';
import { AuthService } from '../../../core/services/auth.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboard implements OnInit {
  private readonly productsApi = inject(ProductService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly message = signal('');
  protected readonly error = signal('');
  protected readonly user = this.auth.user;
  protected readonly categoryName = categoryName;

  protected readonly stats = computed(() => ({
    total: this.products().length,
    featured: this.products().filter((p) => p.featured).length,
    active: this.products().filter((p) => p.isActive).length,
  }));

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

  protected logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/admin/login');
  }

  private load(): void {
    this.loading.set(true);
    this.productsApi.list({ limit: 100 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => { this.products.set(res.data); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }
}

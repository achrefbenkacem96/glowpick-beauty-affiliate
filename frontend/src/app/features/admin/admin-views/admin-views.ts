import { CurrencyPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Category, categoryName, categorySlug, Product } from '../../../core/models/product.model';
import { isDemoAffiliateUrl } from '../../../core/services/affiliate-link.service';
import { CategoryService } from '../../../core/services/category.service';
import { ProductService } from '../../../core/services/product.service';
import { AdminShell } from '../admin-shell/admin-shell';

export type AdminViewKind = 'categories' | 'affiliate' | 'deals';

/** Simple real views for Categories / Affiliate links / Deals (route data). */
@Component({
  selector: 'app-admin-views',
  imports: [RouterLink, CurrencyPipe, AdminShell],
  templateUrl: './admin-views.html',
  styleUrl: './admin-views.scss',
})
export class AdminViews implements OnInit {
  readonly view = input<AdminViewKind>('categories');

  private readonly productsApi = inject(ProductService);
  private readonly categoriesApi = inject(CategoryService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly products = signal<Product[]>([]);
  protected readonly categories = signal<Category[]>([]);
  protected readonly loading = signal(true);
  protected readonly categoryName = categoryName;
  protected readonly isDemo = isDemoAffiliateUrl;

  protected readonly title = computed(() =>
    ({ categories: 'Categories', affiliate: 'Affiliate links', deals: 'Deals' })[this.view()],
  );

  protected readonly categoryRows = computed(() =>
    this.categories().map((category) => {
      const items = this.products().filter((p) => categorySlug(p) === category.slug);
      return { category, total: items.length, live: items.filter((p) => p.isActive).length };
    }),
  );

  protected readonly deals = computed(() =>
    this.products()
      .filter((p) => p.compareAtPrice && p.compareAtPrice > p.price)
      .sort((a, b) => this.discount(b) - this.discount(a)),
  );

  protected readonly demoCount = computed(
    () => this.products().filter((p) => isDemoAffiliateUrl(p.affiliateUrl)).length,
  );

  ngOnInit(): void {
    forkJoin({
      products: this.productsApi.list({ limit: 100 }),
      categories: this.categoriesApi.list(),
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ products, categories }) => {
        this.products.set(products.data);
        this.categories.set(categories);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  protected discount(product: Product): number {
    if (!product.compareAtPrice || product.compareAtPrice <= product.price) return 0;
    return Math.round((1 - product.price / product.compareAtPrice) * 100);
  }
}

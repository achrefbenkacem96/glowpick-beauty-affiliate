import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Category, Product, ProductQuery } from '../../../core/models/product.model';
import { CategoryService } from '../../../core/services/category.service';
import { ProductService } from '../../../core/services/product.service';
import { SeoService } from '../../../core/services/seo.service';
import { ProductCard } from '../../../shared/components/product-card/product-card';
import { SectionHeading } from '../../../shared/components/section-heading/section-heading';

type Sort = NonNullable<ProductQuery['sort']>;

@Component({
  selector: 'app-product-list',
  imports: [FormsModule, ProductCard, SectionHeading],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList implements OnInit {
  private readonly productsApi = inject(ProductService);
  private readonly categoriesApi = inject(CategoryService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly seo = inject(SeoService);

  protected readonly products = signal<Product[]>([]);
  protected readonly categories = signal<Category[]>([]);
  protected readonly total = signal(0);
  protected readonly loading = signal(true);

  protected search = '';
  protected category = '';
  protected sort: Sort = 'newest';

  ngOnInit(): void {
    this.seo.update({
      title: 'Shop Beauty Products — Skincare, Makeup, Hair & Fragrance | GlowPick',
      description: 'Browse editor-tested beauty products with ratings and the best prices: skincare, makeup, hair care, fragrance, body care and beauty tools.',
      path: '/products',
      keywords: 'buy beauty products, skincare, makeup, hair care, fragrance, best prices',
    });
    this.categoriesApi.list().pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((cats) => this.categories.set(cats));

    // Filters live in the URL (?category=skincare&search=serum) so links are shareable.
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.category = params.get('category') ?? '';
      this.search = params.get('search') ?? '';
      this.sort = (params.get('sort') as Sort) || 'newest';
      this.load();
    });
  }

  protected applyFilters(): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        category: this.category || null,
        search: this.search.trim() || null,
        sort: this.sort === 'newest' ? null : this.sort,
      },
    });
  }

  protected selectCategory(slug: string): void {
    this.category = slug;
    this.applyFilters();
  }

  protected clear(): void {
    this.search = ''; this.category = ''; this.sort = 'newest';
    this.applyFilters();
  }

  private load(): void {
    this.loading.set(true);
    this.productsApi.list({
      search: this.search || undefined,
      category: this.category || undefined,
      sort: this.sort,
      limit: 48,
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => { this.products.set(res.data); this.total.set(res.pagination.total); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }
}

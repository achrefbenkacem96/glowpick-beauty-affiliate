import { CurrencyPipe } from '@angular/common';
import { Component, computed, DestroyRef, effect, HostListener, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { categoryName, categorySlug, Product } from '../../../core/models/product.model';
import { environment } from '../../../../environments/environment';
import { ProductService } from '../../../core/services/product.service';
import { SeoService } from '../../../core/services/seo.service';
import { ProductCard } from '../../../shared/components/product-card/product-card';
import { BuyButton } from '../../../shared/components/buy-button/buy-button';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, CurrencyPipe, ProductCard, BuyButton],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail {
  /** Bound from the :slug route param (withComponentInputBinding). */
  readonly slug = input.required<string>();

  private readonly productsApi = inject(ProductService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly seo = inject(SeoService);

  protected readonly product = signal<Product | null>(null);
  protected readonly related = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly notFound = signal(false);
  protected readonly lightbox = signal(false);

  protected readonly category = computed(() => {
    const p = this.product();
    return p ? categoryName(p) : '';
  });
  protected readonly categorySlugValue = computed(() => {
    const p = this.product();
    return p ? categorySlug(p) : '';
  });
  protected readonly discount = computed(() => {
    const p = this.product();
    if (!p?.compareAtPrice || p.compareAtPrice <= p.price) return null;
    return Math.round((1 - p.price / p.compareAtPrice) * 100);
  });
  protected readonly stars = computed(() => {
    const full = Math.round(this.product()?.rating ?? 0);
    return '★★★★★'.slice(0, full) + '☆☆☆☆☆'.slice(0, 5 - full);
  });

  constructor() {
    effect(() => this.load(this.slug()));
  }

  @HostListener('document:keydown.escape')
  protected closeLightbox(): void { this.lightbox.set(false); }

  private load(slug: string): void {
    this.loading.set(true);
    this.notFound.set(false);
    this.productsApi.getBySlug(slug).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (product) => {
        this.product.set(product);
        this.loading.set(false);
        this.applySeo(product);
        this.loadRelated(product);
      },
      error: () => { this.loading.set(false); this.notFound.set(true); },
    });
  }

  /** Same-category picks first; fall back to top-rated so the section never vanishes. */
  private loadRelated(product: Product): void {
    const slug = categorySlug(product);
    const pick = (items: Product[]) => items.filter((p) => p._id !== product._id).slice(0, 4);
    const query = slug ? { category: slug, limit: 5 } : { sort: 'rating' as const, limit: 5 };
    this.productsApi.list(query).pipe(takeUntilDestroyed(this.destroyRef)).subscribe((res) => {
      const related = pick(res.data);
      if (related.length || !slug) { this.related.set(related); return; }
      this.productsApi.list({ sort: 'rating', limit: 5 })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((fallback) => this.related.set(pick(fallback.data)));
    });
  }

  protected scrollToReviews(event: Event): void {
    event.preventDefault();
    document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private applySeo(product: Product): void {
    const configured = environment.siteUrl.replace(/\/$/, '');
    const origin = configured.includes('localhost') && typeof location !== 'undefined' && !location.hostname.includes('localhost')
      ? location.origin
      : configured;
    this.seo.update({
      title: `${product.name} — Review, Price & Where to Buy | GlowPick`,
      description: product.shortDescription,
      path: `/products/${product.slug}`,
      image: product.imageUrl,
      type: 'product',
      keywords: [product.name, product.brand, categoryName(product), ...(product.tags ?? [])].join(', '),
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.shortDescription,
          image: [product.imageUrl],
          brand: { '@type': 'Brand', name: product.brand },
          category: categoryName(product),
          ...(product.reviewCount > 0
            ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.reviewCount } }
            : {}),
          offers: {
            '@type': 'Offer',
            url: `${origin}/products/${product.slug}`,
            priceCurrency: product.currency,
            price: product.price,
            availability: 'https://schema.org/InStock',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
            { '@type': 'ListItem', position: 3, name: product.name, item: `${origin}/products/${product.slug}` },
          ],
        },
      ],
    });
  }
}

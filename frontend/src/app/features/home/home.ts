import { CurrencyPipe } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BlogPost } from '../../core/models/blog-post.model';
import { Category, Product } from '../../core/models/product.model';
import { BlogService } from '../../core/services/blog.service';
import { SeoService } from '../../core/services/seo.service';
import { CategoryService } from '../../core/services/category.service';
import { ProductService } from '../../core/services/product.service';
import { PostCard } from '../../shared/components/post-card/post-card';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';

@Component({
  selector: 'app-home',
  imports: [RouterLink, FormsModule, CurrencyPipe, ProductCard, PostCard, SectionHeading],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private readonly productsApi = inject(ProductService);
  private readonly categoriesApi = inject(CategoryService);
  private readonly blogApi = inject(BlogService);
  private readonly seo = inject(SeoService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly featured = signal<Product[]>([]);
  protected readonly categories = signal<Category[]>([]);
  protected readonly latestPosts = signal<BlogPost[]>([]);
  protected readonly loading = signal(true);
  protected newsletterEmail = '';
  protected readonly subscribed = signal(false);

  ngOnInit(): void {
    this.seo.update({
      title: 'GlowPick — Beauty Picks Worth Buying: Skincare, Makeup & More',
      description: 'Editor-tested skincare, makeup, hair care and fragrance picks with honest reviews, ratings and the best affiliate prices. Plus beauty guides on the Glow Blog.',
      path: '/',
      keywords: 'beauty products, best skincare, makeup reviews, beauty affiliate, glowpick',
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1200&auto=format&fit=crop',
      jsonLd: [
        {
          '@context': 'https://schema.org', '@type': 'WebSite', name: 'GlowPick',
          description: 'Editor-tested beauty picks with honest reviews and the best prices.',
        },
        {
          '@context': 'https://schema.org', '@type': 'Organization', name: 'GlowPick',
          description: 'Beauty affiliate website with editor-tested product picks and guides.',
        },
      ],
    });
    this.productsApi.list({ featured: true, limit: 8 }).pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (res) => { this.featured.set(res.data); this.loading.set(false); },
                   error: () => this.loading.set(false) });
    this.categoriesApi.list().pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((cats) => this.categories.set(cats));
    this.blogApi.list({ limit: 3 }).pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((res) => this.latestPosts.set(res.data));
  }

  protected subscribe(): void {
    if (this.newsletterEmail.includes('@')) this.subscribed.set(true);
  }
}

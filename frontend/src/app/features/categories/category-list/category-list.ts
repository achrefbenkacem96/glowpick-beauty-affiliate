import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Category } from '../../../core/models/product.model';
import { CategoryService } from '../../../core/services/category.service';
import { SeoService } from '../../../core/services/seo.service';
import { SectionHeading } from '../../../shared/components/section-heading/section-heading';

@Component({
  selector: 'app-category-list',
  imports: [RouterLink, SectionHeading],
  templateUrl: './category-list.html',
  styleUrl: './category-list.scss',
})
export class CategoryList implements OnInit {
  private readonly categoriesApi = inject(CategoryService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly seo = inject(SeoService);
  protected readonly categories = signal<Category[]>([]);
  protected readonly loading = signal(true);

  ngOnInit(): void {
    this.seo.update({
      title: 'Beauty Categories — Skincare, Makeup, Hair, Fragrance | GlowPick',
      description: 'Shop beauty by category: skincare, makeup, hair care, fragrance, body & bath, and tools & brushes. Every product tested and price-checked.',
      path: '/categories',
      keywords: 'beauty categories, skincare, makeup, hair care, fragrance',
    });
    this.categoriesApi.list().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (cats) => { this.categories.set(cats); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }
}

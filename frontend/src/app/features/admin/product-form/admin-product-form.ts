import { Component, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category, ProductPayload } from '../../../core/models/product.model';
import { CategoryService } from '../../../core/services/category.service';
import { ProductService } from '../../../core/services/product.service';
import { AdminShell } from '../admin-shell/admin-shell';

const URL_PATTERN = /^https?:\/\/.+/i;

@Component({
  selector: 'app-admin-product-form',
  imports: [ReactiveFormsModule, RouterLink, AdminShell],
  templateUrl: './admin-product-form.html',
  styleUrl: './admin-product-form.scss',
})
export class AdminProductForm implements OnInit {
  /** Present on /admin/products/:id/edit, absent on /new. */
  readonly id = input<string>();

  private readonly fb = inject(FormBuilder);
  private readonly productsApi = inject(ProductService);
  private readonly categoriesApi = inject(CategoryService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly categories = signal<Category[]>([]);
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal('');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    brand: ['', Validators.required],
    slug: [''],
    category: ['', Validators.required],
    shortDescription: ['', [Validators.required, Validators.maxLength(220)]],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0.01)]],
    compareAtPrice: [null as number | null, Validators.min(0)],
    currency: ['USD', Validators.required],
    imageUrl: ['', [Validators.required, Validators.pattern(URL_PATTERN)]],
    affiliateUrl: ['', [Validators.required, Validators.pattern(URL_PATTERN)]],
    affiliateNetwork: [''],
    rating: [4.5, [Validators.min(0), Validators.max(5)]],
    reviewCount: [0, Validators.min(0)],
    badge: [''],
    tags: [''],
    featured: [false],
    isActive: [true],
  });

  ngOnInit(): void {
    this.categoriesApi.list().pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((cats) => this.categories.set(cats));

    const id = this.id();
    if (id) {
      this.loading.set(true);
      this.productsApi.getBySlug(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (p) => {
          this.form.patchValue({
            name: p.name, brand: p.brand, slug: p.slug,
            category: typeof p.category === 'string' ? p.category : p.category._id,
            shortDescription: p.shortDescription, description: p.description,
            price: p.price, compareAtPrice: p.compareAtPrice ?? null, currency: p.currency,
            imageUrl: p.imageUrl, affiliateUrl: p.affiliateUrl,
            affiliateNetwork: p.affiliateNetwork ?? '', rating: p.rating,
            reviewCount: p.reviewCount, badge: p.badge ?? '',
            tags: (p.tags ?? []).join(', '), featured: p.featured, isActive: p.isActive,
          });
          this.loading.set(false);
        },
        error: () => { this.loading.set(false); this.error.set('Could not load this product.'); },
      });
    }
  }

  protected submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const payload: ProductPayload = {
      name: v.name.trim(),
      brand: v.brand.trim(),
      slug: v.slug.trim() || this.slugify(v.name),
      category: v.category,
      shortDescription: v.shortDescription.trim(),
      description: v.description.trim(),
      price: Number(v.price),
      compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : undefined,
      currency: v.currency,
      imageUrl: v.imageUrl.trim(),
      affiliateUrl: v.affiliateUrl.trim(),
      affiliateNetwork: v.affiliateNetwork.trim() || undefined,
      rating: Number(v.rating),
      reviewCount: Number(v.reviewCount),
      badge: v.badge.trim() || undefined,
      tags: v.tags.split(',').map((t) => t.trim()).filter(Boolean),
      featured: v.featured,
      isActive: v.isActive,
    };

    this.saving.set(true);
    this.error.set('');
    const request = this.id()
      ? this.productsApi.update(this.id()!, payload)
      : this.productsApi.create(payload);

    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => void this.router.navigateByUrl('/admin/products'),
      error: () => {
        this.saving.set(false);
        this.error.set('Save failed. Check the backend is running, you are logged in, and the slug is unique.');
      },
    });
  }

  private slugify(value: string): string {
    return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
}

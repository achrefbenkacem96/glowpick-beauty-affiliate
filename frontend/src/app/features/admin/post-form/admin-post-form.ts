import { Component, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BlogPostPayload } from '../../../core/models/blog-post.model';
import { Product } from '../../../core/models/product.model';
import { BlogService } from '../../../core/services/blog.service';
import { ProductService } from '../../../core/services/product.service';
import { AdminShell } from '../admin-shell/admin-shell';

@Component({
  selector: 'app-admin-post-form',
  imports: [ReactiveFormsModule, RouterLink, AdminShell],
  templateUrl: './admin-post-form.html',
  styleUrl: './admin-post-form.scss',
})
export class AdminPostForm implements OnInit {
  readonly id = input<string>();

  private readonly fb = inject(FormBuilder);
  private readonly blogApi = inject(BlogService);
  private readonly productsApi = inject(ProductService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly products = signal<Product[]>([]);
  protected readonly selectedProducts = signal<Set<string>>(new Set());
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal('');

  protected readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(180)]],
    slug: [''],
    excerpt: ['', [Validators.required, Validators.maxLength(320)]],
    content: ['', [Validators.required, Validators.minLength(200)]],
    coverImage: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/i)]],
    author: ['GlowPick Editors'],
    category: ['Skincare'],
    tags: [''],
    status: ['draft' as 'draft' | 'published', Validators.required],
    seoTitle: ['', Validators.maxLength(70)],
    seoDescription: ['', Validators.maxLength(170)],
    focusKeyword: [''],
  });

  ngOnInit(): void {
    this.productsApi.list({ limit: 100 }).pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((res) => this.products.set(res.data));

    const id = this.id();
    if (id) {
      this.loading.set(true);
      this.blogApi.getBySlug(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (post) => {
          this.form.patchValue({
            title: post.title, slug: post.slug, excerpt: post.excerpt,
            content: post.content ?? '', coverImage: post.coverImage,
            author: post.author, category: post.category ?? 'Skincare',
            tags: (post.tags ?? []).join(', '), status: post.status,
            seoTitle: post.seoTitle ?? '', seoDescription: post.seoDescription ?? '',
            focusKeyword: post.focusKeyword ?? '',
          });
          this.selectedProducts.set(new Set((post.relatedProducts ?? []).map((p) => p._id)));
          this.loading.set(false);
        },
        error: () => { this.loading.set(false); this.error.set('Could not load this article.'); },
      });
    }
  }

  protected toggleProduct(productId: string, checked: boolean): void {
    this.selectedProducts.update((set) => {
      const next = new Set(set);
      if (checked) next.add(productId); else next.delete(productId);
      return next;
    });
  }

  protected submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const payload: BlogPostPayload = {
      title: v.title.trim(),
      slug: v.slug.trim() || this.slugify(v.title),
      excerpt: v.excerpt.trim(),
      content: v.content.trim(),
      coverImage: v.coverImage.trim(),
      author: v.author.trim() || 'GlowPick Editors',
      category: v.category,
      tags: v.tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean),
      relatedProducts: [...this.selectedProducts()],
      status: v.status,
      seoTitle: v.seoTitle.trim() || undefined,
      seoDescription: v.seoDescription.trim() || undefined,
      focusKeyword: v.focusKeyword.trim() || undefined,
    };

    this.saving.set(true);
    this.error.set('');
    const request = this.id() ? this.blogApi.update(this.id()!, payload) : this.blogApi.create(payload);
    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => void this.router.navigateByUrl('/admin/posts'),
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

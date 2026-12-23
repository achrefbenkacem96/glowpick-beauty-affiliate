import { DatePipe } from '@angular/common';
import { Component, computed, DestroyRef, effect, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { BlogPost } from '../../../core/models/blog-post.model';
import { BlogService } from '../../../core/services/blog.service';
import { SeoService } from '../../../core/services/seo.service';
import { renderMarkdownLite } from '../../../core/utils/markdown';
import { PostCard } from '../../../shared/components/post-card/post-card';
import { ProductCard } from '../../../shared/components/product-card/product-card';

@Component({
  selector: 'app-blog-detail',
  imports: [RouterLink, DatePipe, ProductCard, PostCard],
  templateUrl: './blog-detail.html',
  styleUrl: './blog-detail.scss',
})
export class BlogDetail {
  readonly slug = input.required<string>();

  private readonly blogApi = inject(BlogService);
  private readonly seo = inject(SeoService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly post = signal<BlogPost | null>(null);
  protected readonly relatedPosts = signal<BlogPost[]>([]);
  protected readonly loading = signal(true);
  protected readonly notFound = signal(false);
  protected readonly copied = signal(false);

  protected readonly bodyHtml = computed<SafeHtml>(() =>
    this.sanitizer.bypassSecurityTrustHtml(renderMarkdownLite(this.post()?.content ?? '')),
  );

  protected readonly shareUrl = computed(() => {
    const configured = environment.siteUrl.replace(/\/$/, '');
    const origin = configured.includes('localhost') && typeof location !== 'undefined' && !location.hostname.includes('localhost')
      ? location.origin
      : configured;
    return encodeURIComponent(`${origin}/blog/${this.slug()}`);
  });
  protected readonly shareTitle = computed(() => encodeURIComponent(this.post()?.title ?? ''));

  constructor() {
    effect(() => this.load(this.slug()));
  }

  protected async copyLink(): Promise<void> {
    const url = typeof location !== 'undefined' ? location.href : '';
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const area = document.createElement('textarea');
      area.value = url;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2500);
  }

  private load(slug: string): void {
    this.loading.set(true);
    this.notFound.set(false);
    this.blogApi.getBySlug(slug).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (post) => {
        this.post.set(post);
        this.loading.set(false);
        this.applySeo(post);
        this.blogApi.list({ category: post.category, limit: 4 })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe((res) => this.relatedPosts.set(res.data.filter((p) => p._id !== post._id).slice(0, 3)));
      },
      error: () => { this.loading.set(false); this.notFound.set(true); },
    });
  }

  private applySeo(post: BlogPost): void {
    const configured = environment.siteUrl.replace(/\/$/, '');
    const origin = configured.includes('localhost') && typeof location !== 'undefined' && !location.hostname.includes('localhost')
      ? location.origin
      : configured;
    this.seo.update({
      title: post.seoTitle || `${post.title} | ${environment.siteName}`,
      description: post.seoDescription || post.excerpt,
      path: `/blog/${post.slug}`,
      image: post.coverImage,
      type: 'article',
      keywords: [post.focusKeyword, ...(post.tags ?? [])].filter(Boolean).join(', '),
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.seoDescription || post.excerpt,
          image: [post.coverImage],
          author: { '@type': 'Person', name: post.author },
          publisher: { '@type': 'Organization', name: environment.siteName },
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          mainEntityOfPage: `${origin}/blog/${post.slug}`,
          keywords: (post.tags ?? []).join(', '),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
            { '@type': 'ListItem', position: 3, name: post.title, item: `${origin}/blog/${post.slug}` },
          ],
        },
      ],
    });
  }
}

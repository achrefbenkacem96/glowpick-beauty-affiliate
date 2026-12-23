import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogPost } from '../../../core/models/blog-post.model';
import { BlogService } from '../../../core/services/blog.service';
import { SeoService } from '../../../core/services/seo.service';
import { PostCard } from '../../../shared/components/post-card/post-card';
import { SectionHeading } from '../../../shared/components/section-heading/section-heading';

@Component({
  selector: 'app-blog-list',
  imports: [FormsModule, PostCard, SectionHeading],
  templateUrl: './blog-list.html',
  styleUrl: './blog-list.scss',
})
export class BlogList implements OnInit {
  private readonly blogApi = inject(BlogService);
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly posts = signal<BlogPost[]>([]);
  protected readonly loading = signal(true);
  protected search = '';
  protected tag = '';
  protected category = '';

  ngOnInit(): void {
    this.seo.update({
      title: 'Beauty Blog — Guides, Routines & Honest Reviews | GlowPick',
      description: 'Editor-tested beauty guides: skincare routines, makeup tips, hair repair and fragrance advice, with the products we actually recommend.',
      path: '/blog',
      keywords: 'beauty blog, skincare routine, makeup tips, hair care guide, fragrance guide',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'GlowPick Beauty Blog',
        description: 'Editor-tested beauty guides, routines and honest reviews.',
      },
    });

    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.search = params.get('search') ?? '';
      this.tag = params.get('tag') ?? '';
      this.category = params.get('category') ?? '';
      this.load();
    });
  }

  protected applyFilters(): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { search: this.search.trim() || null, tag: this.tag || null, category: this.category || null },
    });
  }

  protected clearTag(): void {
    this.tag = '';
    this.applyFilters();
  }

  protected clearCategory(): void {
    this.category = '';
    this.applyFilters();
  }

  private load(): void {
    this.loading.set(true);
    this.blogApi.list({ search: this.search || undefined, tag: this.tag || undefined, category: this.category || undefined, limit: 24 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => { this.posts.set(res.data); this.loading.set(false); },
        error: () => this.loading.set(false),
      });
  }
}

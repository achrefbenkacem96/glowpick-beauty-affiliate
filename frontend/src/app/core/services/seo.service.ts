import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';

export interface SeoData {
  title: string;
  description: string;
  /** Path starting with /, used for the canonical URL and og:url. */
  path: string;
  image?: string;
  type?: 'website' | 'article' | 'product';
  keywords?: string;
  /** schema.org JSON-LD object(s): Product, Article, BreadcrumbList, WebSite… */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
}

/**
 * Central SEO: title, meta description, Open Graph, Twitter cards,
 * canonical URL and JSON-LD structured data. Works with SSR — tags are
 * rendered into the HTML Google and social crawlers receive.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  update(data: SeoData): void {
    const configured = environment.siteUrl.replace(/\/$/, '');
    const origin = configured.includes('localhost') && !this.document.location.hostname.includes('localhost')
      ? this.document.location.origin
      : configured;
    const url = `${origin}${data.path}`;
    const image = data.image || 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1200&auto=format&fit=crop';

    this.title.setTitle(data.title);
    this.meta.updateTag({ name: 'description', content: data.description });
    this.meta.updateTag({ name: 'robots', content: data.noIndex ? 'noindex, nofollow' : 'index, follow' });
    if (data.keywords) this.meta.updateTag({ name: 'keywords', content: data.keywords });

    this.meta.updateTag({ property: 'og:title', content: data.title });
    this.meta.updateTag({ property: 'og:description', content: data.description });
    this.meta.updateTag({ property: 'og:type', content: data.type ?? 'website' });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:site_name', content: environment.siteName });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: data.title });
    this.meta.updateTag({ name: 'twitter:description', content: data.description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    this.setCanonical(url);
    this.setJsonLd(data.jsonLd);
  }

  private setCanonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(jsonLd?: SeoData['jsonLd']): void {
    const existing = this.document.getElementById('seo-jsonld');
    if (!jsonLd) {
      existing?.remove();
      return;
    }
    const script = existing ?? this.document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('id', 'seo-jsonld');
    script.textContent = JSON.stringify(jsonLd);
    if (!existing) this.document.head.appendChild(script);
  }
}

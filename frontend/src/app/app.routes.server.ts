import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Render modes per route (SEO strategy):
 * - Static pages are prerendered to HTML at build time (fastest, best for crawlers).
 * - Product and article pages are server-rendered on each request, so their
 *   title/meta/JSON-LD always reflect the current database content.
 * - The admin area is client-only: it is private and must never be indexed.
 */
export const serverRoutes: ServerRoute[] = [
  { path: 'admin/**', renderMode: RenderMode.Client },
  { path: 'products/:slug', renderMode: RenderMode.Server },
  { path: 'blog/:slug', renderMode: RenderMode.Server },
  { path: '**', renderMode: RenderMode.Prerender },
];

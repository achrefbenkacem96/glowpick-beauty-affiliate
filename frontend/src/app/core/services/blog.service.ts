import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MOCK_POSTS } from '../data/mock-posts';
import { BlogPost, BlogPostPayload } from '../models/blog-post.model';
import { Paginated } from '../models/product.model';

export interface BlogQuery { search?: string; tag?: string; category?: string; page?: number; limit?: number; }

@Injectable({ providedIn: 'root' })
export class BlogService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/posts`;

  list(query: BlogQuery = {}): Observable<Paginated<BlogPost>> {
    let params = new HttpParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== '') params = params.set(key, String(value));
    });
    return this.http.get<Paginated<BlogPost>>(this.base, { params }).pipe(
      catchError(() => of(this.mockList(query))),
    );
  }

  getBySlug(slug: string): Observable<BlogPost> {
    return this.http.get<{ data: BlogPost }>(`${this.base}/${slug}`).pipe(
      map((res) => res.data),
      catchError(() => {
        const found = MOCK_POSTS.find((p) => p.slug === slug || p._id === slug);
        if (!found) throw new Error('Article not found');
        return of(found);
      }),
    );
  }

  create(payload: BlogPostPayload): Observable<BlogPost> {
    return this.http.post<{ data: BlogPost }>(this.base, payload).pipe(map((r) => r.data));
  }

  update(id: string, payload: Partial<BlogPostPayload>): Observable<BlogPost> {
    return this.http.put<{ data: BlogPost }>(`${this.base}/${id}`, payload).pipe(map((r) => r.data));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  private mockList(query: BlogQuery): Paginated<BlogPost> {
    let items = MOCK_POSTS.filter((p) => p.status === 'published');
    if (query.tag) items = items.filter((p) => p.tags?.includes(query.tag!.toLowerCase()));
    if (query.category) items = items.filter((p) => p.category === query.category);
    if (query.search) {
      const term = query.search.toLowerCase();
      items = items.filter((p) => [p.title, p.excerpt, ...(p.tags ?? [])].join(' ').toLowerCase().includes(term));
    }
    const limit = query.limit ?? items.length;
    return { data: items.slice(0, limit), pagination: { page: 1, limit, total: items.length, pages: 1 } };
  }
}

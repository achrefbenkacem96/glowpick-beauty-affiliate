import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MOCK_PRODUCTS } from '../data/mock-data';
import { categorySlug, Paginated, Product, ProductPayload, ProductQuery } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/products`;

  list(query: ProductQuery = {}): Observable<Paginated<Product>> {
    let params = new HttpParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== false) params = params.set(key, String(value));
    });
    return this.http.get<Paginated<Product>>(this.base, { params }).pipe(
      catchError(() => of(this.mockList(query))),
    );
  }

  getBySlug(slug: string): Observable<Product> {
    return this.http.get<{ data: Product }>(`${this.base}/${slug}`).pipe(
      map((res) => res.data),
      catchError(() => {
        const found = MOCK_PRODUCTS.find((p) => p.slug === slug || p._id === slug);
        if (!found) throw new Error('Product not found');
        return of(found);
      }),
    );
  }

  create(payload: ProductPayload): Observable<Product> {
    return this.http.post<{ data: Product }>(this.base, payload).pipe(map((r) => r.data));
  }

  update(id: string, payload: Partial<ProductPayload>): Observable<Product> {
    return this.http.put<{ data: Product }>(`${this.base}/${id}`, payload).pipe(map((r) => r.data));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  private mockList(query: ProductQuery): Paginated<Product> {
    let items = MOCK_PRODUCTS.filter((p) => p.isActive);
    if (query.featured) items = items.filter((p) => p.featured);
    if (query.category) items = items.filter((p) => categorySlug(p) === query.category);
    if (query.search) {
      const term = query.search.toLowerCase();
      items = items.filter((p) =>
        [p.name, p.brand, p.shortDescription, ...(p.tags ?? [])].join(' ').toLowerCase().includes(term),
      );
    }
    switch (query.sort) {
      case 'price-asc': items = [...items].sort((a, b) => a.price - b.price); break;
      case 'price-desc': items = [...items].sort((a, b) => b.price - a.price); break;
      case 'rating': items = [...items].sort((a, b) => b.rating - a.rating); break;
    }
    const limit = query.limit ?? items.length;
    return {
      data: items.slice(0, limit),
      pagination: { page: 1, limit, total: items.length, pages: 1 },
    };
  }
}

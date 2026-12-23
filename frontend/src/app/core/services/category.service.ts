import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MOCK_CATEGORIES } from '../data/mock-data';
import { Category } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/categories`;

  list(): Observable<Category[]> {
    return this.http.get<{ data: Category[] }>(this.base).pipe(
      map((r) => r.data),
      catchError(() => of(MOCK_CATEGORIES)),
    );
  }

  create(payload: Partial<Category>): Observable<Category> {
    return this.http.post<{ data: Category }>(this.base, payload).pipe(map((r) => r.data));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}

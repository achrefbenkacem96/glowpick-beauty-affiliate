export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  icon?: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  brand: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  imageUrl: string;
  images?: string[];
  category: Category | string;
  affiliateUrl: string;
  affiliateNetwork?: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  featured: boolean;
  isActive: boolean;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export type ProductPayload = Omit<Product, '_id' | 'createdAt' | 'updatedAt' | 'category'> & {
  category: string;
};

export interface ProductQuery {
  search?: string;
  category?: string;
  featured?: boolean;
  sort?: 'newest' | 'price-asc' | 'price-desc' | 'rating';
  page?: number;
  limit?: number;
}

export interface Paginated<T> {
  data: T[];
  pagination: { page: number; limit: number; total: number; pages: number };
}

export function categoryName(product: Product): string {
  return typeof product.category === 'string' ? product.category : product.category.name;
}

export function categorySlug(product: Product): string {
  return typeof product.category === 'string' ? product.category : product.category.slug;
}

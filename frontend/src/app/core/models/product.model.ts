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

const OBJECT_ID = /^[0-9a-f]{24}$/i;

/** Category display name; '' when the API sent an unpopulated ObjectId. */
export function categoryName(product: Product): string {
  if (typeof product.category !== 'string') return product.category?.name ?? '';
  return OBJECT_ID.test(product.category) ? '' : product.category;
}

/** Category slug for filtering; '' when only an unpopulated ObjectId is known. */
export function categorySlug(product: Product): string {
  if (typeof product.category !== 'string') return product.category?.slug ?? '';
  return OBJECT_ID.test(product.category) ? '' : product.category;
}

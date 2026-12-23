import { Product } from './product.model';

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  coverImage: string;
  author: string;
  category?: string;
  tags?: string[];
  relatedProducts?: Product[];
  status: 'draft' | 'published';
  publishedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
  focusKeyword?: string;
  readingTimeMinutes?: number;
  createdAt?: string;
  updatedAt?: string;
}

export type BlogPostPayload = Omit<BlogPost, '_id' | 'createdAt' | 'updatedAt' | 'readingTimeMinutes' | 'relatedProducts'> & {
  relatedProducts: string[];
};

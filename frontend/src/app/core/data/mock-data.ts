import { Category, Product } from '../models/product.model';

/**
 * Demo fallback used only when the API is unreachable, so the storefront
 * can be previewed before MongoDB is running. Admin writes never fall back.
 */
export const MOCK_CATEGORIES: Category[] = [
  { _id: 'cat-skincare', name: 'Skincare', slug: 'skincare', icon: '✦', description: 'Serums, moisturizers and SPF that actually earn a place in your routine.', imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=900&auto=format&fit=crop' },
  { _id: 'cat-makeup', name: 'Makeup', slug: 'makeup', icon: '◆', description: 'Foundations, lipsticks and palettes tested for real-life wear.', imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=900&auto=format&fit=crop' },
  { _id: 'cat-hair', name: 'Hair Care', slug: 'hair-care', icon: '❋', description: 'Masks, oils and styling heroes for every hair type.', imageUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=900&auto=format&fit=crop' },
  { _id: 'cat-fragrance', name: 'Fragrance', slug: 'fragrance', icon: '✿', description: 'Signature scents, from fresh citrus to warm amber.', imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=900&auto=format&fit=crop' },
  { _id: 'cat-body', name: 'Body & Bath', slug: 'body-bath', icon: '○', description: 'Body creams, scrubs and bath rituals worth slowing down for.', imageUrl: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=900&auto=format&fit=crop' },
  { _id: 'cat-tools', name: 'Tools & Brushes', slug: 'tools-brushes', icon: '✧', description: 'Brushes and devices that make every product work harder.', imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900&auto=format&fit=crop' },
];

const cat = (slug: string): Category => MOCK_CATEGORIES.find((c) => c.slug === slug)!;

export const MOCK_PRODUCTS: Product[] = [
  {
    _id: 'p1', name: 'Vitamin C Brightening Serum 15%', slug: 'vitamin-c-brightening-serum', brand: 'Lumière Lab',
    shortDescription: 'A feather-light daily serum that fades dark spots and brings back glow in 4 weeks.',
    description: 'Formulated with 15% stabilized vitamin C, hyaluronic acid and vitamin E, this serum targets dullness and uneven tone without irritation. Apply 3–4 drops every morning before moisturizer and SPF. Suitable for all skin types, including sensitive.',
    price: 34.9, compareAtPrice: 49, currency: 'USD', category: cat('skincare'), featured: true, isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900&auto=format&fit=crop',
    affiliateUrl: 'https://example.com/affiliate/vitamin-c-serum', affiliateNetwork: 'Amazon Associates',
    rating: 4.8, reviewCount: 2314, badge: 'Best Seller', tags: ['vitamin-c', 'glow', 'dark-spots'],
  },
  {
    _id: 'p2', name: 'Velvet Matte Lipstick — Rosewood', slug: 'velvet-matte-lipstick-rosewood', brand: 'Maison Rouge',
    shortDescription: 'Eight-hour matte colour that never dries your lips out.',
    description: 'A whipped matte formula enriched with jojoba butter. Rosewood is the universally flattering mauve-brown shade our editors reach for daily. One swipe, full pigment, zero feathering.',
    price: 19, compareAtPrice: 26, currency: 'USD', category: cat('makeup'), featured: true, isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=900&auto=format&fit=crop',
    affiliateUrl: 'https://example.com/affiliate/velvet-matte-lipstick', affiliateNetwork: 'ShareASale',
    rating: 4.7, reviewCount: 1189, badge: 'Editor’s Pick', tags: ['lipstick', 'matte'],
  },
  {
    _id: 'p3', name: 'Hydra-Boost Gel Moisturizer', slug: 'hydra-boost-gel-moisturizer', brand: 'Lumière Lab',
    shortDescription: '72-hour hydration in a cooling gel-cream for combination skin.',
    description: 'Five weights of hyaluronic acid plus panthenol flood skin with moisture while the gel texture keeps shine in check. Layers perfectly under makeup and SPF.',
    price: 27.5, currency: 'USD', category: cat('skincare'), featured: true, isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=900&auto=format&fit=crop',
    affiliateUrl: 'https://example.com/affiliate/hydra-boost', affiliateNetwork: 'Amazon Associates',
    rating: 4.6, reviewCount: 987, tags: ['moisturizer', 'hyaluronic'],
  },
  {
    _id: 'p4', name: 'Golden Hour Eyeshadow Palette', slug: 'golden-hour-eyeshadow-palette', brand: 'Atelier Glow',
    shortDescription: 'Twelve warm neutrals — mattes, satins and one perfect shimmer.',
    description: 'From soft camel to molten bronze, every shade blends like a cream and lasts through a full day. Talc-free, vegan and cruelty-free.',
    price: 42, compareAtPrice: 58, currency: 'USD', category: cat('makeup'), featured: true, isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900&auto=format&fit=crop',
    affiliateUrl: 'https://example.com/affiliate/golden-hour-palette', affiliateNetwork: 'Impact',
    rating: 4.9, reviewCount: 3421, badge: 'Trending', tags: ['eyeshadow', 'palette'],
  },
  {
    _id: 'p5', name: 'Argan Repair Hair Mask', slug: 'argan-repair-hair-mask', brand: 'Sahara Silk',
    shortDescription: 'A 10-minute weekly mask that rescues dry, over-styled hair.',
    description: 'Cold-pressed argan oil and keratin rebuild the hair shaft while shea butter seals in softness. Expect visibly smoother hair after the first use.',
    price: 23.9, compareAtPrice: 32, currency: 'USD', category: cat('hair-care'), featured: false, isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=900&auto=format&fit=crop',
    affiliateUrl: 'https://example.com/affiliate/argan-mask', affiliateNetwork: 'Amazon Associates',
    rating: 4.7, reviewCount: 764, tags: ['hair-mask', 'argan'],
  },
  {
    _id: 'p6', name: 'Néroli Blanc Eau de Parfum 50ml', slug: 'neroli-blanc-eau-de-parfum', brand: 'Maison Rouge',
    shortDescription: 'Orange blossom, white musk and a whisper of vanilla.',
    description: 'A luminous daytime fragrance that opens with neroli and bergamot, then settles into clean musk. Longevity: 6–8 hours on skin.',
    price: 68, compareAtPrice: 85, currency: 'USD', category: cat('fragrance'), featured: true, isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=900&auto=format&fit=crop',
    affiliateUrl: 'https://example.com/affiliate/neroli-blanc', affiliateNetwork: 'Awin',
    rating: 4.8, reviewCount: 512, badge: 'New', tags: ['perfume', 'neroli'],
  },
  {
    _id: 'p7', name: 'Gentle Foaming Cleanser', slug: 'gentle-foaming-cleanser', brand: 'Pure Botanica',
    shortDescription: 'Removes makeup and SPF without stripping your barrier.',
    description: 'A pH 5.5 amino-acid cleanser with chamomile extract. Skin feels clean, never tight. Ideal as the second step of a double cleanse.',
    price: 16.5, currency: 'USD', category: cat('skincare'), featured: false, isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=900&auto=format&fit=crop',
    affiliateUrl: 'https://example.com/affiliate/gentle-cleanser', affiliateNetwork: 'Amazon Associates',
    rating: 4.5, reviewCount: 1502, tags: ['cleanser'],
  },
  {
    _id: 'p8', name: 'Pro Blend Brush Set — 8 Pieces', slug: 'pro-blend-brush-set', brand: 'Atelier Glow',
    shortDescription: 'Vegan synthetic brushes with weighted handles and a travel roll.',
    description: 'Eight face and eye brushes that pick up powder and cream formulas evenly. Densely packed, zero shedding after washing, and beautiful on any vanity.',
    price: 39, compareAtPrice: 55, currency: 'USD', category: cat('tools-brushes'), featured: false, isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=900&auto=format&fit=crop',
    affiliateUrl: 'https://example.com/affiliate/brush-set', affiliateNetwork: 'Impact',
    rating: 4.6, reviewCount: 433, tags: ['brushes'],
  },
  {
    _id: 'p9', name: 'Shea Body Butter — Vanilla Amber', slug: 'shea-body-butter-vanilla-amber', brand: 'Sahara Silk',
    shortDescription: 'Whipped shea that melts in and keeps skin soft for 48 hours.',
    description: '70% shea butter whipped with sweet almond oil. The vanilla-amber scent is warm but never overpowering — perfect after an evening shower.',
    price: 21, currency: 'USD', category: cat('body-bath'), featured: false, isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=900&auto=format&fit=crop',
    affiliateUrl: 'https://example.com/affiliate/shea-body-butter', affiliateNetwork: 'ShareASale',
    rating: 4.7, reviewCount: 289, tags: ['body-butter', 'shea'],
  },
];

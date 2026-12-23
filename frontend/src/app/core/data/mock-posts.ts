import { BlogPost } from '../models/blog-post.model';
import { MOCK_PRODUCTS } from './mock-data';

/**
 * Demo fallback articles, shown only when the API is unreachable.
 * The full versions are seeded into MongoDB by `npm run seed`.
 */
const related = (...slugs: string[]) => MOCK_PRODUCTS.filter((p) => slugs.includes(p.slug));

export const MOCK_POSTS: BlogPost[] = [
  {
    _id: 'post-1', status: 'published', author: 'GlowPick Editors', category: 'Skincare',
    title: 'The Best Vitamin C Serums for Glowing Skin in 2026',
    slug: 'best-vitamin-c-serums-glowing-skin',
    excerpt: 'Dull skin, dark spots, uneven tone? A good vitamin C serum fixes all three. Here is what actually works, what to avoid, and our top pick after four weeks of testing.',
    coverImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop',
    tags: ['vitamin-c', 'serum', 'glow'], focusKeyword: 'best vitamin c serum',
    seoTitle: 'Best Vitamin C Serums for Glowing Skin (2026) | GlowPick',
    seoDescription: 'We tested the best vitamin C serums for dark spots and dullness. See which 15% formula earned our top pick.',
    publishedAt: '2026-12-20T09:00:00.000Z', readingTimeMinutes: 4,
    relatedProducts: related('vitamin-c-brightening-serum', 'hydra-boost-gel-moisturizer'),
    content: `Vitamin C is the closest thing skincare has to a cheat code: it brightens, fades dark spots, supports collagen and protects against pollution.

## What to look for

- **Concentration between 10% and 20%** for visible results without irritation
- **Stabilized forms** or L-ascorbic acid paired with vitamin E
- **Dark, opaque packaging** that limits air exposure

## Our top pick

After four weeks, the [Vitamin C Brightening Serum 15%](/products/vitamin-c-brightening-serum) was the clear winner: visible glow in ten days and zero irritation. Pair it with the [Hydra-Boost Gel Moisturizer](/products/hydra-boost-gel-moisturizer) and never skip SPF.

Browse all our tested picks in [Skincare](/products?category=skincare).`,
  },
  {
    _id: 'post-2', status: 'published', author: 'GlowPick Editors', category: 'Skincare',
    title: 'Morning Skincare Routine: The Correct Order to Apply Products',
    slug: 'morning-skincare-routine-correct-order',
    excerpt: 'Applying products in the wrong order can make expensive skincare useless. Here is the simple morning routine order that makes every layer work harder.',
    coverImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop',
    tags: ['skincare-routine', 'morning-routine'], focusKeyword: 'morning skincare routine order',
    seoTitle: 'Morning Skincare Routine: Correct Product Order | GlowPick',
    seoDescription: 'Cleanser, serum, moisturizer, SPF — the exact morning skincare order dermatologists recommend.',
    publishedAt: '2026-12-18T09:00:00.000Z', readingTimeMinutes: 3,
    relatedProducts: related('gentle-foaming-cleanser', 'vitamin-c-brightening-serum', 'hydra-boost-gel-moisturizer'),
    content: `You do not need a ten-step routine. You need the right products, in the right order: **thinnest to thickest**, and SPF always last.

## The order

- **Cleanser** — gentle, or just water for dry skin
- **Serum** — vitamin C in the morning for antioxidant protection
- **Moisturizer** — seals everything in
- **Sunscreen** — SPF 30+, every morning, no exceptions

Keep it simple, keep it daily, and give any routine four weeks before judging it.`,
  },
  {
    _id: 'post-3', status: 'published', author: 'GlowPick Editors', category: 'Makeup',
    title: 'How to Choose a Matte Lipstick That Does Not Dry Out Your Lips',
    slug: 'matte-lipstick-that-does-not-dry-lips',
    excerpt: 'Matte lipstick has a reputation for cracking and flaking. Modern formulas fixed that — here is how to pick one that stays comfortable for eight hours.',
    coverImage: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1200&auto=format&fit=crop',
    tags: ['lipstick', 'matte', 'makeup-tips'], focusKeyword: 'matte lipstick not drying',
    seoTitle: 'Matte Lipstick That Doesn’t Dry Your Lips | GlowPick',
    seoDescription: 'Love a matte finish but hate cracked lips? How to choose a comfortable matte lipstick and prep your lips.',
    publishedAt: '2026-12-15T09:00:00.000Z', readingTimeMinutes: 3,
    relatedProducts: related('velvet-matte-lipstick-rosewood'),
    content: `A great matte lipstick should look velvety, last through coffee, and never leave your lips feeling like sandpaper.

## Read the ingredient list

Look for **jojoba butter, squalane or hyaluronic acid**. Our favourite, the [Velvet Matte Lipstick in Rosewood](/products/velvet-matte-lipstick-rosewood), stays flexible for a full workday.

## Prep makes the difference

- Exfoliate gently, apply balm, then blot off the excess
- Line and fill the whole lip with pencil
- Apply thin layers, blotting between each one`,
  },
  {
    _id: 'post-4', status: 'published', author: 'GlowPick Editors', category: 'Hair Care',
    title: 'Dry, Damaged Hair? How an Argan Hair Mask Brings It Back',
    slug: 'argan-hair-mask-dry-damaged-hair',
    excerpt: 'Split ends, frizz, straw-like texture? A weekly argan mask is the fastest reset for damaged hair. Here is the science and the correct way to use one.',
    coverImage: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=1200&auto=format&fit=crop',
    tags: ['hair-mask', 'argan-oil', 'dry-hair'], focusKeyword: 'argan hair mask for dry hair',
    seoTitle: 'Argan Hair Mask for Dry, Damaged Hair | GlowPick',
    seoDescription: 'How a weekly argan oil hair mask repairs dry, damaged hair — and how to use one correctly.',
    publishedAt: '2026-12-12T09:00:00.000Z', readingTimeMinutes: 3,
    relatedProducts: related('argan-repair-hair-mask'),
    content: `Hair cannot heal itself — but a weekly mask patches and protects better than anything else in your bathroom.

## Why argan oil works

Its fatty acids and vitamin E penetrate the hair shaft, restoring flexibility so strands bend instead of snapping. Our [Argan Repair Hair Mask](/products/argan-repair-hair-mask) pairs it with keratin and shea butter.

## How to use it

- Shampoo, squeeze out excess water
- Apply mid-lengths to ends for a full **10 minutes**
- Rinse lukewarm, repeat weekly`,
  },
  {
    _id: 'post-5', status: 'published', author: 'GlowPick Editors', category: 'Fragrance',
    title: 'How to Find Your Signature Fragrance (Without Buying Ten Bottles)',
    slug: 'how-to-find-signature-fragrance',
    excerpt: 'A signature scent should feel like you, only more memorable. Here is how fragrance families, notes and skin chemistry help you choose one bottle with confidence.',
    coverImage: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop',
    tags: ['perfume', 'fragrance-guide'], focusKeyword: 'how to find signature fragrance',
    seoTitle: 'How to Find Your Signature Fragrance | GlowPick',
    seoDescription: 'Notes, families, longevity and skin chemistry — a practical guide to choosing a signature perfume.',
    publishedAt: '2026-12-10T09:00:00.000Z', readingTimeMinutes: 4,
    relatedProducts: related('neroli-blanc-eau-de-parfum'),
    content: `Most people own three perfumes they like and none they love. Finding a signature scent is about understanding what your skin does to a fragrance.

## Start with families

- **Fresh / citrus** — clean and daytime-friendly
- **Floral** — romantic to powdery
- **Woody** — grounded and elegant
- **Amber** — warm and evening-leaning

A luminous floral-citrus like [Néroli Blanc](/products/neroli-blanc-eau-de-parfum) is a versatile starting point. Always test on skin for a full day before committing to a full bottle.`,
  },
];

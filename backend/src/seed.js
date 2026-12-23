/**
 * Seeds the admin user, categories and demo products.
 * Usage: npm run seed        (idempotent — safe to run twice)
 * Replace the demo affiliate URLs with your real tracking links in the admin panel.
 */
import { connectDB } from './config/db.js';
import { ARTICLES } from './data/seed-posts.js';
import BlogPost from './models/BlogPost.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import User from './models/User.js';
import mongoose from 'mongoose';

const CATEGORIES = [
  { name: 'Skincare', slug: 'skincare', icon: '✦', description: 'Serums, moisturizers and SPF that actually earn a place in your routine.', imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=900&auto=format&fit=crop' },
  { name: 'Makeup', slug: 'makeup', icon: '◆', description: 'Foundations, lipsticks and palettes tested for real-life wear.', imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=900&auto=format&fit=crop' },
  { name: 'Hair Care', slug: 'hair-care', icon: '❋', description: 'Masks, oils and styling heroes for every hair type.', imageUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=900&auto=format&fit=crop' },
  { name: 'Fragrance', slug: 'fragrance', icon: '✿', description: 'Signature scents, from fresh citrus to warm amber.', imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=900&auto=format&fit=crop' },
  { name: 'Body & Bath', slug: 'body-bath', icon: '○', description: 'Body creams, scrubs and bath rituals worth slowing down for.', imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=900&auto=format&fit=crop' },
  { name: 'Tools & Brushes', slug: 'tools-brushes', icon: '✧', description: 'Brushes and devices that make every product work harder.', imageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=900&auto=format&fit=crop' },
];

const PRODUCTS = [
  { name: 'Vitamin C Brightening Serum 15%', brand: 'Lumière Lab', category: 'skincare', price: 34.9, compareAtPrice: 49, rating: 4.8, reviewCount: 2314, badge: 'Best Seller', featured: true, affiliateNetwork: 'Amazon Associates', tags: ['vitamin-c', 'glow', 'dark-spots'], imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900&auto=format&fit=crop', shortDescription: 'A feather-light daily serum that fades dark spots and brings back glow in 4 weeks.', description: 'Formulated with 15% stabilized vitamin C, hyaluronic acid and vitamin E, this serum targets dullness and uneven tone without irritation. Apply 3–4 drops every morning before moisturizer and SPF. Suitable for all skin types, including sensitive.' },
  { name: 'Velvet Matte Lipstick — Rosewood', brand: 'Maison Rouge', category: 'makeup', price: 19, compareAtPrice: 26, rating: 4.7, reviewCount: 1189, badge: 'Editor’s Pick', featured: true, affiliateNetwork: 'ShareASale', tags: ['lipstick', 'matte'], imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=900&auto=format&fit=crop', shortDescription: 'Eight-hour matte colour that never dries your lips out.', description: 'A whipped matte formula enriched with jojoba butter. Rosewood is the universally flattering mauve-brown shade our editors reach for daily. One swipe, full pigment, zero feathering.' },
  { name: 'Hydra-Boost Gel Moisturizer', brand: 'Lumière Lab', category: 'skincare', price: 27.5, rating: 4.6, reviewCount: 987, featured: true, affiliateNetwork: 'Amazon Associates', tags: ['moisturizer', 'hyaluronic'], imageUrl: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=900&auto=format&fit=crop', shortDescription: '72-hour hydration in a cooling gel-cream for combination skin.', description: 'Five weights of hyaluronic acid plus panthenol flood skin with moisture while the gel texture keeps shine in check. Layers perfectly under makeup and SPF.' },
  { name: 'Golden Hour Eyeshadow Palette', brand: 'Atelier Glow', category: 'makeup', price: 42, compareAtPrice: 58, rating: 4.9, reviewCount: 3421, badge: 'Trending', featured: true, affiliateNetwork: 'Impact', tags: ['eyeshadow', 'palette'], imageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=900&auto=format&fit=crop', shortDescription: 'Twelve warm neutrals — mattes, satins and one perfect shimmer.', description: 'From soft camel to molten bronze, every shade blends like a cream and lasts through a full day. Talc-free, vegan and cruelty-free.' },
  { name: 'Argan Repair Hair Mask', brand: 'Sahara Silk', category: 'hair-care', price: 23.9, compareAtPrice: 32, rating: 4.7, reviewCount: 764, featured: false, affiliateNetwork: 'Amazon Associates', tags: ['hair-mask', 'argan'], imageUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=900&auto=format&fit=crop', shortDescription: 'A 10-minute weekly mask that rescues dry, over-styled hair.', description: 'Cold-pressed argan oil and keratin rebuild the hair shaft while shea butter seals in softness. Expect visibly smoother hair after the first use.' },
  { name: 'Néroli Blanc Eau de Parfum 50ml', brand: 'Maison Rouge', category: 'fragrance', price: 68, compareAtPrice: 85, rating: 4.8, reviewCount: 512, badge: 'New', featured: true, affiliateNetwork: 'Awin', tags: ['perfume', 'neroli'], imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=900&auto=format&fit=crop', shortDescription: 'Orange blossom, white musk and a whisper of vanilla.', description: 'A luminous daytime fragrance that opens with neroli and bergamot, then settles into clean musk. Longevity: 6–8 hours on skin.' },
  { name: 'Gentle Foaming Cleanser', brand: 'Pure Botanica', category: 'skincare', price: 16.5, rating: 4.5, reviewCount: 1502, featured: false, affiliateNetwork: 'Amazon Associates', tags: ['cleanser'], imageUrl: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=900&auto=format&fit=crop', shortDescription: 'Removes makeup and SPF without stripping your barrier.', description: 'A pH 5.5 amino-acid cleanser with chamomile extract. Skin feels clean, never tight. Ideal as the second step of a double cleanse.' },
  { name: 'Pro Blend Brush Set — 8 Pieces', brand: 'Atelier Glow', category: 'tools-brushes', price: 39, compareAtPrice: 55, rating: 4.6, reviewCount: 433, featured: false, affiliateNetwork: 'Impact', tags: ['brushes'], imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=900&auto=format&fit=crop', shortDescription: 'Vegan synthetic brushes with weighted handles and a travel roll.', description: 'Eight face and eye brushes that pick up powder and cream formulas evenly. Densely packed, zero shedding after washing, and beautiful on any vanity.' },
  { name: 'Shea Body Butter — Vanilla Amber', brand: 'Sahara Silk', category: 'body-bath', price: 21, rating: 4.7, reviewCount: 289, featured: false, affiliateNetwork: 'ShareASale', tags: ['body-butter', 'shea'], imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=900&auto=format&fit=crop', shortDescription: 'Whipped shea that melts in and keeps skin soft for 48 hours.', description: '70% shea butter whipped with sweet almond oil. The vanilla-amber scent is warm but never overpowering — perfect after an evening shower.' },
];

export async function seedDatabase() {

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@glowpick.example').toLowerCase();
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: process.env.ADMIN_NAME || 'GlowPick Admin',
      email: adminEmail,
      password: process.env.ADMIN_PASSWORD || 'Admin123!',
      role: 'admin',
    });
    console.log(`Admin created: ${adminEmail}`);
  } else {
    console.log(`Admin already exists: ${adminEmail} (password unchanged)`);
  }

  const categoryBySlug = {};
  for (const cat of CATEGORIES) {
    const doc = await Category.findOneAndUpdate({ slug: cat.slug }, cat, { upsert: true, new: true, runValidators: true });
    categoryBySlug[cat.slug] = doc._id;
  }
  console.log(`Categories ready: ${CATEGORIES.length}`);

  const productIdBySlug = {};
  for (const product of PRODUCTS) {
    const { category, ...rest } = product;
    const slug = rest.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const doc = await Product.findOneAndUpdate(
      { slug },
      {
        ...rest,
        slug,
        category: categoryBySlug[category],
        currency: 'USD',
        isActive: true,
        // TODO: replace with your real affiliate tracking link in the admin panel.
        affiliateUrl: `https://example.com/affiliate/${slug}`,
      },
      { upsert: true, new: true, runValidators: true },
    );
    productIdBySlug[slug] = doc._id;
  }
  console.log(`Products ready: ${PRODUCTS.length}`);

  for (const article of ARTICLES) {
    const { relatedProductSlugs = [], ...rest } = article;
    await BlogPost.findOneAndUpdate(
      { slug: rest.slug },
      {
        ...rest,
        author: 'GlowPick Editors',
        status: 'published',
        publishedAt: new Date(),
        relatedProducts: relatedProductSlugs.map((slug) => productIdBySlug[slug]).filter(Boolean),
      },
      { upsert: true, new: true, runValidators: true },
    );
  }
  console.log(`Blog articles ready: ${ARTICLES.length}`);

  console.log('Seed complete.');
}

let ensurePromise = null;

/** Auto-seed demo data + admin the first time an empty database is hit (serverless deploys). */
export function ensureSeeded() {
  if (!ensurePromise) {
    ensurePromise = (async () => {
      const count = await Category.countDocuments();
      if (count === 0) {
        console.log('Empty database detected — seeding demo data…');
        await seedDatabase();
      }
    })().catch((err) => {
      ensurePromise = null;
      throw err;
    });
  }
  return ensurePromise;
}

const isCli = process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href;
if (isCli) {
  connectDB()
    .then(() => seedDatabase())
    .then(async () => { await mongoose.disconnect(); })
    .catch(async (err) => {
      console.error('Seed failed:', err.message);
      await mongoose.disconnect().catch(() => {});
      process.exit(1);
    });
}

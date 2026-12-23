import BlogPost from '../models/BlogPost.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';

const escapeXml = (s = '') =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * GET /sitemap.xml — dynamic sitemap with static pages, categories,
 * active products and published articles. Point search engines here
 * (also referenced from the frontend robots.txt).
 * SITE_URL env sets the public origin, e.g. https://www.glowpick.com
 */
export async function sitemap(_req, res, next) {
  try {
    const origin = (process.env.SITE_URL || process.env.CLIENT_URL || 'http://localhost:4200').replace(/\/$/, '');
    const [categories, products, posts] = await Promise.all([
      Category.find().select('slug updatedAt').lean(),
      Product.find({ isActive: true }).select('slug updatedAt').lean(),
      BlogPost.find({ status: 'published' }).select('slug updatedAt publishedAt').lean(),
    ]);

    const urls = [
      { loc: '/', priority: '1.0', changefreq: 'daily' },
      { loc: '/products', priority: '0.9', changefreq: 'daily' },
      { loc: '/categories', priority: '0.8', changefreq: 'weekly' },
      { loc: '/blog', priority: '0.8', changefreq: 'weekly' },
      { loc: '/about', priority: '0.5', changefreq: 'monthly' },
      { loc: '/contact', priority: '0.4', changefreq: 'monthly' },
      { loc: '/privacy', priority: '0.3', changefreq: 'yearly' },
      { loc: '/terms', priority: '0.3', changefreq: 'yearly' },
      { loc: '/affiliate-disclosure', priority: '0.3', changefreq: 'yearly' },
      ...categories.map((c) => ({
        loc: `/products?category=${c.slug}`, priority: '0.7', changefreq: 'weekly', lastmod: c.updatedAt,
      })),
      ...products.map((p) => ({
        loc: `/products/${p.slug}`, priority: '0.8', changefreq: 'weekly', lastmod: p.updatedAt,
      })),
      ...posts.map((p) => ({
        loc: `/blog/${p.slug}`, priority: '0.8', changefreq: 'monthly', lastmod: p.updatedAt || p.publishedAt,
      })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${escapeXml(origin + u.loc)}</loc>${u.lastmod ? `\n    <lastmod>${new Date(u.lastmod).toISOString().slice(0, 10)}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    res.type('application/xml').send(xml);
  } catch (err) { next(err); }
}

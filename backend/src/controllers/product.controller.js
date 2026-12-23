import mongoose from 'mongoose';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import { ApiError } from '../utils/api-error.js';

const SORTS = {
  newest: { createdAt: -1 },
  'price-asc': { price: 1 },
  'price-desc': { price: -1 },
  rating: { rating: -1, reviewCount: -1 },
};

// GET /api/products?search=&category=skincare&featured=true&sort=rating&page=1&limit=24
export async function listProducts(req, res, next) {
  try {
    const { search, category, featured, sort = 'newest' } = req.query;
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 24));
    const filter = {};

    // Public visitors only see active products; a logged-in admin sees everything.
    if (!req.user) filter.isActive = true;
    if (featured === 'true') filter.featured = true;

    if (category) {
      const cat = mongoose.isValidObjectId(category)
        ? await Category.findById(category)
        : await Category.findOne({ slug: category });
      if (!cat) return res.json({ success: true, data: [], pagination: { page, limit, total: 0, pages: 0 } });
      filter.category = cat._id;
    }

    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: regex }, { brand: regex }, { shortDescription: regex }, { tags: regex }];
    }

    const [data, total] = await Promise.all([
      Product.find(filter)
        .populate('category', 'name slug icon')
        .sort(SORTS[sort] || SORTS.newest)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
}

// GET /api/products/:slugOrId
export async function getProduct(req, res, next) {
  try {
    const { slugOrId } = req.params;
    const query = mongoose.isValidObjectId(slugOrId) ? { _id: slugOrId } : { slug: slugOrId };
    const product = await Product.findOne(query).populate('category', 'name slug icon').lean();
    if (!product || (!product.isActive && !req.user)) throw new ApiError(404, 'Product not found');
    res.json({ success: true, data: product });
  } catch (err) { next(err); }
}

// POST /api/products  (admin)
export async function createProduct(req, res, next) {
  try {
    const product = await Product.create(pickProductFields(req.body));
    await product.populate('category', 'name slug icon');
    res.status(201).json({ success: true, data: product });
  } catch (err) { next(err); }
}

// PUT /api/products/:id  (admin)
export async function updateProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) throw new ApiError(404, 'Product not found');
    Object.assign(product, pickProductFields(req.body));
    await product.save();
    await product.populate('category', 'name slug icon');
    res.json({ success: true, data: product });
  } catch (err) { next(err); }
}

// DELETE /api/products/:id  (admin)
export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) throw new ApiError(404, 'Product not found');
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) { next(err); }
}

/** Whitelist — never mass-assign the raw request body. */
function pickProductFields(body = {}) {
  const allowed = [
    'name', 'slug', 'brand', 'shortDescription', 'description', 'price', 'compareAtPrice',
    'currency', 'imageUrl', 'images', 'category', 'affiliateUrl', 'affiliateNetwork',
    'rating', 'reviewCount', 'badge', 'featured', 'isActive', 'tags',
  ];
  return Object.fromEntries(allowed.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));
}

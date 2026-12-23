import mongoose from 'mongoose';
import BlogPost from '../models/BlogPost.js';
import { ApiError } from '../utils/api-error.js';

// GET /api/posts?search=&tag=&category=&page=1&limit=12
export async function listPosts(req, res, next) {
  try {
    const { search, tag, category } = req.query;
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 12));
    const filter = {};

    // Public visitors only see published posts; admins also see drafts.
    if (!req.user) filter.status = 'published';
    if (tag) filter.tags = tag.toLowerCase();
    if (category) filter.category = category;
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: regex }, { excerpt: regex }, { tags: regex }];
    }

    const [rows, total] = await Promise.all([
      BlogPost.find(filter)
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      BlogPost.countDocuments(filter),
    ]);
    const data = rows.map(({ content, ...post }) => ({ ...post, readingTimeMinutes: readingTime(content) }));

    res.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
}

// GET /api/posts/:slugOrId
export async function getPost(req, res, next) {
  try {
    const { slugOrId } = req.params;
    const query = mongoose.isValidObjectId(slugOrId) ? { _id: slugOrId } : { slug: slugOrId };
    const post = await BlogPost.findOne(query)
      .populate({
        path: 'relatedProducts',
        select: 'name slug brand shortDescription price compareAtPrice currency imageUrl rating reviewCount badge affiliateUrl category',
        populate: { path: 'category', select: 'name slug icon' },
      })
      .lean();
    if (!post || (post.status !== 'published' && !req.user)) throw new ApiError(404, 'Article not found');
    res.json({ success: true, data: { ...post, readingTimeMinutes: readingTime(post.content) } });
  } catch (err) { next(err); }
}

// POST /api/posts (admin)
export async function createPost(req, res, next) {
  try {
    const post = await BlogPost.create(pickPostFields(req.body));
    res.status(201).json({ success: true, data: post });
  } catch (err) { next(err); }
}

// PUT /api/posts/:id (admin)
export async function updatePost(req, res, next) {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) throw new ApiError(404, 'Article not found');
    Object.assign(post, pickPostFields(req.body));
    await post.save();
    res.json({ success: true, data: post });
  } catch (err) { next(err); }
}

// DELETE /api/posts/:id (admin)
export async function deletePost(req, res, next) {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) throw new ApiError(404, 'Article not found');
    res.json({ success: true, message: 'Article deleted' });
  } catch (err) { next(err); }
}

function pickPostFields(body = {}) {
  const allowed = [
    'title', 'slug', 'excerpt', 'content', 'coverImage', 'author', 'category', 'tags',
    'relatedProducts', 'status', 'publishedAt', 'seoTitle', 'seoDescription', 'focusKeyword',
  ];
  return Object.fromEntries(allowed.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));
}

function readingTime(content = '') {
  return Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 200));
}

import mongoose from 'mongoose';
import { slugify } from '../utils/api-error.js';

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 180 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    excerpt: { type: String, required: true, trim: true, maxlength: 320 },
    // Markdown-lite: ## headings, - lists, **bold**, [text](url), blank line = new paragraph.
    content: { type: String, required: true },
    coverImage: { type: String, required: true, trim: true },
    author: { type: String, default: 'GlowPick Editors', trim: true, maxlength: 80 },
    category: { type: String, trim: true, maxlength: 60, index: true },
    tags: [{ type: String, trim: true, lowercase: true }],
    relatedProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    publishedAt: { type: Date },
    // SEO overrides — fall back to title/excerpt when empty.
    seoTitle: { type: String, trim: true, maxlength: 70 },
    seoDescription: { type: String, trim: true, maxlength: 170 },
    focusKeyword: { type: String, trim: true, maxlength: 80 },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

blogPostSchema.virtual('readingTimeMinutes').get(function () {
  const words = (this.content || '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
});

blogPostSchema.pre('validate', function () {
  if (!this.slug && this.title) this.slug = slugify(this.title);
  if (this.status === 'published' && !this.publishedAt) this.publishedAt = new Date();
});

blogPostSchema.index({ title: 'text', excerpt: 'text', tags: 'text' });

export default mongoose.model('BlogPost', blogPostSchema);

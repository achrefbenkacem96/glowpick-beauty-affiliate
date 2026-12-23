import mongoose from 'mongoose';
import { slugify } from '../utils/api-error.js';

const urlValidator = {
  validator: (v) => /^https?:\/\/.+/i.test(v),
  message: 'Must be a valid http(s) URL',
};

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Product name is required'], trim: true, maxlength: 160 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    brand: { type: String, required: [true, 'Brand is required'], trim: true, maxlength: 80 },
    shortDescription: { type: String, required: true, trim: true, maxlength: 220 },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: [0.01, 'Price must be above 0'] },
    compareAtPrice: { type: Number, min: 0 },
    currency: { type: String, default: 'USD', uppercase: true, maxlength: 3 },
    imageUrl: { type: String, required: true, trim: true, validate: urlValidator },
    images: [{ type: String, trim: true }],
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    affiliateUrl: { type: String, required: [true, 'Affiliate link is required'], trim: true, validate: urlValidator },
    affiliateNetwork: { type: String, trim: true, maxlength: 80 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    badge: { type: String, trim: true, maxlength: 40 },
    featured: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true, index: true },
    tags: [{ type: String, trim: true, lowercase: true }],
  },
  { timestamps: true },
);

productSchema.pre('validate', function () {
  if (!this.slug && this.name) this.slug = slugify(this.name);
});

productSchema.index({ name: 'text', brand: 'text', shortDescription: 'text', tags: 'text' });

export default mongoose.model('Product', productSchema);

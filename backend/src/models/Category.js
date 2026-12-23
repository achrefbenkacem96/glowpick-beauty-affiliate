import mongoose from 'mongoose';
import { slugify } from '../utils/api-error.js';

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Category name is required'], trim: true, maxlength: 80 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    description: { type: String, trim: true, maxlength: 400 },
    imageUrl: { type: String, trim: true },
    icon: { type: String, trim: true, maxlength: 4 },
  },
  { timestamps: true },
);

categorySchema.pre('validate', function () {
  if (!this.slug && this.name) this.slug = slugify(this.name);
});

export default mongoose.model('Category', categorySchema);

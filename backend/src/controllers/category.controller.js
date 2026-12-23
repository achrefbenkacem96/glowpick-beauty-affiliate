import Category from '../models/Category.js';
import Product from '../models/Product.js';
import { ApiError } from '../utils/api-error.js';

export async function listCategories(_req, res, next) {
  try {
    const data = await Category.find().sort({ name: 1 }).lean();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

export async function createCategory(req, res, next) {
  try {
    const { name, slug, description, imageUrl, icon } = req.body;
    const category = await Category.create({ name, slug, description, imageUrl, icon });
    res.status(201).json({ success: true, data: category });
  } catch (err) { next(err); }
}

export async function updateCategory(req, res, next) {
  try {
    const { name, slug, description, imageUrl, icon } = req.body;
    const category = await Category.findById(req.params.id);
    if (!category) throw new ApiError(404, 'Category not found');
    Object.assign(category, { name, slug, description, imageUrl, icon });
    await category.save();
    res.json({ success: true, data: category });
  } catch (err) { next(err); }
}

export async function deleteCategory(req, res, next) {
  try {
    const inUse = await Product.countDocuments({ category: req.params.id });
    if (inUse > 0) throw new ApiError(409, `Category still has ${inUse} product(s). Move or delete them first.`);
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) throw new ApiError(404, 'Category not found');
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) { next(err); }
}

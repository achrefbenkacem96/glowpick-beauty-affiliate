import { Router } from 'express';
import {
  createCategory, deleteCategory, listCategories, updateCategory,
} from '../controllers/category.controller.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.route('/').get(listCategories).post(protect, createCategory);
router.route('/:id').put(protect, updateCategory).delete(protect, deleteCategory);

export default router;

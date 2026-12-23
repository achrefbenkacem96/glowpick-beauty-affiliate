import { Router } from 'express';
import {
  createProduct, deleteProduct, getProduct, listProducts, updateProduct,
} from '../controllers/product.controller.js';
import { optionalProtect, protect } from '../middleware/auth.js';

const router = Router();

router.route('/')
  .get(optionalProtect, listProducts)
  .post(protect, createProduct);

router.route('/:slugOrId').get(optionalProtect, getProduct);
router.route('/:id').put(protect, updateProduct).delete(protect, deleteProduct);

export default router;

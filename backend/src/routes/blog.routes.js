import { Router } from 'express';
import {
  createPost, deletePost, getPost, listPosts, updatePost,
} from '../controllers/blog.controller.js';
import { optionalProtect, protect } from '../middleware/auth.js';

const router = Router();

router.route('/').get(optionalProtect, listPosts).post(protect, createPost);
router.route('/:slugOrId').get(optionalProtect, getPost);
router.route('/:id').put(protect, updatePost).delete(protect, deletePost);

export default router;

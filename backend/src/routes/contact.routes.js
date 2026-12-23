import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { createMessage, listMessages } from '../controllers/contact.controller.js';
import { protect } from '../middleware/auth.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many messages. Please try again later.' },
});

router.route('/').post(contactLimiter, createMessage).get(protect, listMessages);

export default router;

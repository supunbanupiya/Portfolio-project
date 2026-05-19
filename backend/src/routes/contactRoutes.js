import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { createContactMessage } from '../controllers/contactController.js';
import { validateContact } from '../middleware/validate.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many contact submissions. Please try again later.' }
});

router.post('/', contactLimiter, validateContact, createContactMessage);

export default router;

import { Router } from 'express';
import {
  deleteMessage,
  getDashboardStats,
  getMessages,
  updateMessageStatus,
  sendEmailToCustomer
} from '../controllers/adminController.js';
import { protect, requireOwner } from '../middleware/authMiddleware.js';
import { validateSendEmail } from '../middleware/validate.js';

const router = Router();

router.use(protect, requireOwner);

router.get('/stats', getDashboardStats);
router.get('/messages', getMessages);
router.post('/send-email', validateSendEmail, sendEmailToCustomer);
router.patch('/messages/:id/status', updateMessageStatus);
router.delete('/messages/:id', deleteMessage);

export default router;
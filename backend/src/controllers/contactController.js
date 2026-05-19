import { ContactMessage } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, serviceType = 'both', message } = req.body;

  const savedMessage = await ContactMessage.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: subject.trim(),
    service_type: serviceType,
    message: message.trim(),
    ip_address: req.ip,
    user_agent: req.headers['user-agent']?.slice(0, 255) || null
  });

  return res.status(201).json({
    message: 'Message sent successfully. I will get back to you soon.',
    contact: {
      id: savedMessage.id,
      status: savedMessage.status,
      created_at: savedMessage.created_at
    }
  });
});

import { ContactMessage, Project, Track } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendCustomerEmail } from '../services/emailService.js';

export const getDashboardStats = asyncHandler(async (req, res) => {
  const [newMessages, totalMessages, totalProjects, totalTracks] = await Promise.all([
    ContactMessage.count({ where: { status: 'new' } }),
    ContactMessage.count(),
    Project.count(),
    Track.count()
  ]);

  return res.json({
    stats: {
      newMessages,
      totalMessages,
      totalProjects,
      totalTracks
    }
  });
});

export const getMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.findAll({ order: [['created_at', 'DESC']] });
  return res.json({ messages });
});

export const updateMessageStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const allowedStatus = ['new', 'read', 'replied'];

  if (!allowedStatus.includes(status)) {
    return res.status(400).json({ message: 'Invalid status.' });
  }

  const message = await ContactMessage.findByPk(id);
  if (!message) {
    return res.status(404).json({ message: 'Message not found.' });
  }

  message.status = status;
  await message.save();

  return res.json({ message: 'Status updated.', contact: message });
});

export const deleteMessage = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const message = await ContactMessage.findByPk(id);

  if (!message) {
    return res.status(404).json({ message: 'Message not found.' });
  }

  await message.destroy();
  return res.json({ message: 'Message deleted.' });
});

export const sendEmailToCustomer = asyncHandler(async (req, res) => {
  const { recipient, subject, body } = req.body;

  const emailResult = await sendCustomerEmail({
    recipient: recipient.trim().toLowerCase(),
    subject: subject.trim(),
    body: body.trim()
  });

  return res.json({
    message: 'Email sent successfully.',
    email: emailResult
  });
});

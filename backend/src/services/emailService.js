import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let transporter;

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const getTransporter = () => {
  if (!env.mail.host || !env.mail.user || !env.mail.pass) {
    throw new Error('Email SMTP settings are missing. Please update backend/.env.');
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.mail.host,
      port: env.mail.port,
      secure: env.mail.secure,
      auth: {
        user: env.mail.user,
        pass: env.mail.pass
      }
    });
  }

  return transporter;
};

export const sendCustomerEmail = async ({ recipient, subject, body }) => {
  const safeBody = escapeHtml(body).replace(/\n/g, '<br />');
  const fromEmail = env.mail.fromEmail || env.mail.user;

  const info = await getTransporter().sendMail({
    from: `"${env.mail.fromName}" <${fromEmail}>`,
    to: recipient,
    subject,
    text: body,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
        ${safeBody}
      </div>
    `
  });

  return {
    messageId: info.messageId,
    accepted: info.accepted,
    rejected: info.rejected
  };
};
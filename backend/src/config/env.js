// import dotenv from 'dotenv';

// dotenv.config();

// export const env = {
//   nodeEnv: process.env.NODE_ENV || 'development',
//   port: Number(process.env.PORT || 5000),
//   clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
//   db: {
//     host: process.env.DB_HOST || 'localhost',
//     port: Number(process.env.DB_PORT || 3306),
//     name: process.env.DB_NAME || 'creative_portfolio_db',
//     user: process.env.DB_USER || 'root',
//     password: process.env.DB_PASSWORD || '',
//     sync: String(process.env.DB_SYNC || 'false') === 'true'
//   },
//   jwt: {
//     secret: process.env.JWT_SECRET || 'dev_only_change_me',
//     expiresIn: process.env.JWT_EXPIRES_IN || '7d'
//   },
//   ownerRegistrationCode: process.env.OWNER_REGISTRATION_CODE || 'make-me-owner-2026'
// };

import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    name: process.env.DB_NAME || 'creative_portfolio_db',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    sync: String(process.env.DB_SYNC || 'false') === 'true'
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'dev_only_change_me',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  },
  ownerRegistrationCode: process.env.OWNER_REGISTRATION_CODE || 'make-me-owner-2026',
  mail: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || 'false') === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    fromName: process.env.MAIL_FROM_NAME || 'Creative Portfolio',
    fromEmail: process.env.MAIL_FROM_EMAIL || process.env.SMTP_USER || ''
  }
};

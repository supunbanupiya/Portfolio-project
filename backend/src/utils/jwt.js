import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const signToken = (user) => {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      email: user.email
    },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );
};

export const verifyToken = (token) => jwt.verify(token, env.jwt.secret);

import { User } from '../models/index.js';
import { signToken } from '../utils/jwt.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { env } from '../config/env.js';

const toPublicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role
});

export const signup = asyncHandler(async (req, res) => {
  const { name, email, password, ownerCode } = req.body;
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.scope('withPassword').findOne({ where: { email: normalizedEmail } });
  if (existingUser) {
    return res.status(409).json({ message: 'Email already registered.' });
  }

  const role = ownerCode && ownerCode === env.ownerRegistrationCode ? 'owner' : 'visitor';
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password_hash: password,
    role
  });

  const token = signToken(user);

  return res.status(201).json({
    message: 'Account created successfully.',
    token,
    user: toPublicUser(user)
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.scope('withPassword').findOne({ where: { email: normalizedEmail } });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  if (!user.is_active) {
    return res.status(403).json({ message: 'Account is inactive.' });
  }

  const token = signToken(user);

  return res.json({
    message: 'Logged in successfully.',
    token,
    user: toPublicUser(user)
  });
});

export const me = asyncHandler(async (req, res) => {
  return res.json({ user: toPublicUser(req.user) });
});

import { User } from '../models/index.js';
import { verifyToken } from '../utils/jwt.js';

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Not authorized. Token missing.' });
  }

  try {
    const payload = verifyToken(token);
    const user = await User.findByPk(payload.sub);

    if (!user || !user.is_active) {
      return res.status(401).json({ message: 'Not authorized. User unavailable.' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized. Token invalid or expired.' });
  }
};

export const requireOwner = (req, res, next) => {
  if (!req.user || req.user.role !== 'owner') {
    return res.status(403).json({ message: 'Owner access required.' });
  }
  next();
};

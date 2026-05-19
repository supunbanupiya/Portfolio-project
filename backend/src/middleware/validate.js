const isEmail = (email = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validateSignup = (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || name.trim().length < 2) {
    return res.status(400).json({ message: 'Name must contain at least 2 characters.' });
  }

  if (!isEmail(email)) {
    return res.status(400).json({ message: 'Valid email is required.' });
  }

  if (!password || password.length < 8) {
    return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!isEmail(email) || !password) {
    return res.status(400).json({ message: 'Valid email and password are required.' });
  }

  next();
};

export const validateContact = (req, res, next) => {
  const { name, email, subject, serviceType, message } = req.body;
  const allowedServiceTypes = ['software', 'music', 'both', 'other'];

  if (!name || name.trim().length < 2) {
    return res.status(400).json({ message: 'Name must contain at least 2 characters.' });
  }

  if (!isEmail(email)) {
    return res.status(400).json({ message: 'Valid email is required.' });
  }

  if (!subject || subject.trim().length < 3) {
    return res.status(400).json({ message: 'Subject must contain at least 3 characters.' });
  }

  if (serviceType && !allowedServiceTypes.includes(serviceType)) {
    return res.status(400).json({ message: 'Invalid service type.' });
  }

  if (!message || message.trim().length < 10) {
    return res.status(400).json({ message: 'Message must contain at least 10 characters.' });
  }

  next();
};

export const validateSendEmail = (req, res, next) => {
  const { recipient, subject, body } = req.body;

  const isEmail = (email = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isEmail(recipient)) {
    return res.status(400).json({ message: 'Valid recipient email is required.' });
  }

  if (!subject || subject.trim().length < 3) {
    return res.status(400).json({ message: 'Subject must contain at least 3 characters.' });
  }

  if (!body || body.trim().length < 10) {
    return res.status(400).json({ message: 'Email body must contain at least 10 characters.' });
  }

  if (body.length > 5000) {
    return res.status(400).json({ message: 'Email body is too long. Maximum 5000 characters.' });
  }

  next();
};
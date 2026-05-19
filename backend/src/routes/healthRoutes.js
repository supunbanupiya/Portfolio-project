import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'creative-portfolio-api', timestamp: new Date().toISOString() });
});

export default router;

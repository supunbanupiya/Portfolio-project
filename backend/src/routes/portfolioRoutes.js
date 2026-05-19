import { Router } from 'express';
import { getProfile, getProjects, getTracks } from '../controllers/portfolioController.js';

const router = Router();

router.get('/profile', getProfile);
router.get('/projects', getProjects);
router.get('/tracks', getTracks);

export default router;

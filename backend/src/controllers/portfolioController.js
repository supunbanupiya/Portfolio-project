import { Project, Track } from '../models/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProfile = asyncHandler(async (req, res) => {
  return res.json({
    name: 'Alex Creative',
    headline: 'Software Engineer · Music Composer · Digital Storyteller',
    location: 'Available for remote work worldwide',
    email: 'suppazproductions@gmail.com',
    avatar: '/assets/avatar.svg',
    summary:
      'I build fast, elegant web applications and compose emotionally rich music for films, games, brands, and digital products.',
    highlights: [
      'Full-stack web applications',
      'React,Next.js, Node.js, MySQL systems',
      'Cinematic music composition',
      'Sound branding and creative direction'
    ],
    stats: [
      { label: 'Projects shipped', value: '35+' },
      { label: 'Tracks composed', value: '80+' },
      { label: 'Years experience', value: '5+' }
    ]
  });
});

export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.findAll({ order: [['sort_order', 'ASC'], ['created_at', 'DESC']] });
  return res.json({ projects });
});

export const getTracks = asyncHandler(async (req, res) => {
  const tracks = await Track.findAll({ order: [['sort_order', 'ASC'], ['created_at', 'DESC']] });
  return res.json({ tracks });
});

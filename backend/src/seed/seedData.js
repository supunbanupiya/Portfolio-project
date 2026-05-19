import dotenv from 'dotenv';
import { connectDatabase, sequelize } from '../config/database.js';
import { ContactMessage, Project, Track, User } from '../models/index.js';

dotenv.config();

const projects = [
  {
    title: 'Harmony CRM Dashboard',
    slug: 'harmony-crm-dashboard',
    category: 'Full-Stack App',
    summary: 'A colourful CRM dashboard with analytics, task pipelines, and client communication tracking.',
    description: 'Built for small creative teams that need a fast, polished dashboard to manage leads, tasks, and client work in one place.',
    tech_stack: ['Next JS', 'Redux', 'Node.js', 'MySQL', 'JWT'],
    image_url: '/assets/project-dashboard.svg',
    live_url: 'https://example.com',
    repo_url: 'https://github.com/example/harmony-crm',
    featured: true,
    sort_order: 1
  },
  {
    title: 'Sonic Brand Kit',
    slug: 'sonic-brand-kit',
    category: 'Music Tech',
    summary: 'A web tool that helps brands organize jingles, stems, loops, and sonic identity assets.',
    description: 'Designed for music producers and brand teams who need a clean library for approved audio assets and campaign sound variants.',
    tech_stack: ['React', 'Express', 'MySQL', 'Cloud Storage'],
    image_url: '/assets/project-sonic.svg',
    live_url: 'https://example.com',
    repo_url: 'https://github.com/example/sonic-brand-kit',
    featured: true,
    sort_order: 2
  },
  {
    title: 'Studio Booking API',
    slug: 'studio-booking-api',
    category: 'Backend API',
    summary: 'A REST API for studio sessions, payments, equipment slots, and reminder notifications.',
    description: 'A scalable backend concept for recording studios and rehearsal spaces, with secure routes and clear relational database design.',
    tech_stack: ['Node.js', 'Express', 'Sequelize', 'MySQL'],
    image_url: '/assets/project-api.svg',
    live_url: 'https://example.com',
    repo_url: 'https://github.com/example/studio-booking-api',
    featured: false,
    sort_order: 3
  }
];

const tracks = [
  {
    title: 'Neon Sunrise',
    genre: 'Cinematic Electronic',
    mood: 'Hopeful · Energetic',
    description: 'A bright synth-driven composition for startup launches, tech promos, and modern product films.',
    cover_url: '/assets/track-neon.svg',
    audio_url: '#',
    featured: true,
    sort_order: 1
  },
  {
    title: 'Midnight Letters',
    genre: 'Piano Ambient',
    mood: 'Emotional · Reflective',
    description: 'Soft piano textures with warm pads, suitable for documentaries, emotional reels, and personal stories.',
    cover_url: '/assets/track-midnight.svg',
    audio_url: '#',
    featured: true,
    sort_order: 2
  },
  {
    title: 'Pulse Grid',
    genre: 'Hybrid Trailer',
    mood: 'Bold · Futuristic',
    description: 'A powerful hybrid cue with punchy percussion, risers, and modern cinematic movement.',
    cover_url: '/assets/track-pulse.svg',
    audio_url: '#',
    featured: false,
    sort_order: 3
  }
];

const messages = [
  {
    name: 'Maya Client',
    email: 'maya@example.com',
    subject: 'Need a portfolio website',
    service_type: 'software',
    message: 'Hi, I like your work and want to discuss a full-stack website for my creative studio.',
    status: 'new'
  },
  {
    name: 'Jordan Film',
    email: 'jordan@example.com',
    subject: 'Music for short film',
    service_type: 'music',
    message: 'I need a cinematic ambient score for a 12-minute short film. Can we talk this week?',
    status: 'read'
  }
];

const seed = async () => {
  try {
    await connectDatabase();
    await sequelize.sync({ alter: true });

    // await User.findOrCreate({
    //   where: { email: 'owner@example.com' },
    //   defaults: {
    //     name: 'Portfolio Owner',
    //     email: 'owner@example.com',
    //     password_hash: 'Owner@12345',
    //     role: 'owner'
    //   }
    // });
        await User.findOrCreate({
      where: { email: 'owner@example.com' },
      defaults: {
        name: 'Suppaz Productions',
        email: 'suppazproductions@gmail.com',
        password_hash: 'Supun12345.',
        role: 'owner'
      }
    });

    for (const project of projects) {
      await Project.findOrCreate({ where: { slug: project.slug }, defaults: project });
    }

    for (const track of tracks) {
      await Track.findOrCreate({ where: { title: track.title }, defaults: track });
    }

    for (const message of messages) {
      const exists = await ContactMessage.findOne({ where: { email: message.email, subject: message.subject } });
      if (!exists) {
        await ContactMessage.create(message);
      }
    }

    console.log('Database seeded successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seed();

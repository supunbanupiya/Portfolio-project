import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Headphones, Sparkles } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import SkillPill from '../components/ui/SkillPill.jsx';
import ProjectCard from '../components/cards/ProjectCard.jsx';
import TrackCard from '../components/cards/TrackCard.jsx';
import Loader from '../components/ui/Loader.jsx';
import { fetchProfile, fetchProjects, fetchTracks } from '../features/portfolio/portfolioSlice.js';

export default function Home() {
  const dispatch = useDispatch();
  const { profile, projects, tracks, loading } = useSelector((state) => state.portfolio);

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchProjects());
    dispatch(fetchTracks());
  }, [dispatch]);

  if (loading && !profile) {
    return <Loader label="Loading creative portfolio" />;
  }

  const featuredProjects = projects.filter((item) => item.featured).slice(0, 2);
  const featuredTracks = tracks.filter((item) => item.featured).slice(0, 2);

  return (
    <>
      <section className="hero">
        <div className="blob blob-one" />
        <div className="blob blob-two" />
        <div className="container hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-content"
          >
            <span className="hero-kicker"><Sparkles size={16} /> Available for creative builds</span>
            <h1>{profile?.headline || 'Software Engineer · Music Composer'}</h1>
            <p>{profile?.summary}</p>
            <div className="hero-actions">
              <Button to="/projects">View Projects <ArrowRight size={18} /></Button>
              <Button to="/music" variant="glass">Hear Music</Button>
            </div>
            <div className="hero-skills">
              {(profile?.highlights || []).map((skill) => <SkillPill key={skill}>{skill}</SkillPill>)}
            </div>
          </motion.div>

          <motion.div
            className="hero-card"
            initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <img src={'/assets/supunb.jpg'} alt="Portfolio avatar" />
            <div className="floating-card top"><Code2 /> Software + Music</div>
            <div className="floating-card bottom"><Headphones /> Scores · Beats · Sound</div>
          </motion.div>
        </div>
      </section>

      <section className="container stats-grid overlap">
        {(profile?.stats || []).map((stat) => <StatCard key={stat.label} value={stat.value} label={stat.label} />)}
      </section>

      <section className="page-section container">
        <SectionTitle
          eyebrow="Dual discipline"
          title="Software logic with musical emotion"
          text="A portfolio designed for both technical credibility and creative identity."
        />
        <div className="service-grid">
          <div className="service-card gradient-a">
            <Code2 />
            <h3>Software Engineering</h3>
            <p>Modern full-stack applications, API integrations, dashboards, and database-backed products.</p>
          </div>
          <div className="service-card gradient-b">
            <Headphones />
            <h3>Music Composition</h3>
            <p>Cinematic, ambient, electronic, and brand-focused music for videos, apps, games, and campaigns.</p>
          </div>
        </div>
      </section>

      <section className="page-section container">
        <SectionTitle eyebrow="Featured work" title="Selected software projects" text="A few pieces that show product thinking, UI polish, and backend structure." />
        <div className="card-grid two">
          {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <div className="section-cta"><Button to="/projects" variant="outline">See all projects</Button></div>
      </section>

      <section className="page-section container">
        <SectionTitle eyebrow="Sound portfolio" title="Music that supports visual stories" text="Tracks are arranged like a creative reel so visitors can quickly understand your sound." />
        <div className="card-grid two">
          {featuredTracks.map((track) => <TrackCard key={track.id} track={track} />)}
        </div>
        <div className="section-cta"><Button to="/contact">Start a collaboration</Button></div>
      </section>
    </>
  );
}

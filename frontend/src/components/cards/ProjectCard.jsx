import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <motion.article
      className="portfolio-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8 }}
    >
      <img src={project.image_url || '/assets/project-dashboard.svg'} alt={project.title} />
      <div className="card-body">
        <span className="chip">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="stack-list">
          {(project.tech_stack || []).map((tech) => <span key={tech}>{tech}</span>)}
        </div>
        <div className="card-actions">
          {project.live_url && <a href={project.live_url} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live</a>}
          {project.repo_url && <a href={project.repo_url} target="_blank" rel="noreferrer"><Github size={16} /> Code</a>}
        </div>
      </div>
    </motion.article>
  );
}

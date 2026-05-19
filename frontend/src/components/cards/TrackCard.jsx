import { motion } from 'framer-motion';
import { Play, Radio } from 'lucide-react';

export default function TrackCard({ track }) {
  return (
    <motion.article
      className="track-card"
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="track-cover">
        <img src={track.cover_url || '/assets/track-neon.svg'} alt={track.title} />
        <button className="play-btn" aria-label="Preview track"><Play fill="currentColor" /></button>
      </div>
      <div className="card-body">
        <span className="chip"><Radio size={14} /> {track.genre}</span>
        <h3>{track.title}</h3>
        <p>{track.description}</p>
        <span className="mood">{track.mood}</span>
      </div>
    </motion.article>
  );
}

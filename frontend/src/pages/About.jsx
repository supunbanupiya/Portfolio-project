import { motion } from 'framer-motion';
import { Code2, Layers, Music2, Rocket, ShieldCheck, Wand2 } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import SkillPill from '../components/ui/SkillPill.jsx';

const engineeringSkills = ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MySQL', 'REST APIs', 'JWT', 'Responsive UI'];
const musicSkills = ['Cinematic scoring', 'Electronic production', 'Piano themes', 'Sound branding', 'Mixing basics', 'Game loops'];

export default function About() {
  return (
    <section className="page-section container about-page">
      <SectionTitle
        eyebrow="About"
        title="A technical builder with a composer’s sense of timing"
        text="The best digital products need structure, emotion, rhythm, and clarity. That is the point of this portfolio."
      />

      <div className="about-grid">
        <motion.div
          className="glass-card about-copy"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3>Software Engineer</h3>
          <p>
            I design and build full-stack products with clean UI, strong API structure, and practical database design.
            My focus is not just making screens look attractive; it is creating systems that are easy to maintain and extend.
          </p>
          <div className="pill-wrap">
            {engineeringSkills.map((skill) => <SkillPill key={skill}>{skill}</SkillPill>)}
          </div>
        </motion.div>

        <motion.div
          className="glass-card about-copy"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3>Music Composer</h3>
          <p>
            I compose sound that supports mood, pacing, and story. From cinematic ambient tracks to modern brand music,
            my goal is to make visuals feel more memorable and emotionally clear.
          </p>
          <div className="pill-wrap">
            {musicSkills.map((skill) => <SkillPill key={skill}>{skill}</SkillPill>)}
          </div>
        </motion.div>
      </div>

      <div className="timeline">
        {[
          { icon: <Wand2 />, title: 'Discovery', text: 'Understand the brief, audience, goal, and emotional direction.' },
          { icon: <Layers />, title: 'Architecture', text: 'Plan the page structure, API contracts, database schema, and content flow.' },
          { icon: <Code2 />, title: 'Build', text: 'Develop responsive UI, backend endpoints, authentication, and integrations.' },
          { icon: <Music2 />, title: 'Compose', text: 'Create music themes, loops, cues, or sonic brand assets where needed.' },
          { icon: <ShieldCheck />, title: 'Validate', text: 'Check security basics, errors, forms, performance, and user experience.' },
          { icon: <Rocket />, title: 'Launch', text: 'Prepare deployment, documentation, and handover instructions.' }
        ].map((item, index) => (
          <motion.div
            className="timeline-item"
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <span>{item.icon}</span>
            <div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

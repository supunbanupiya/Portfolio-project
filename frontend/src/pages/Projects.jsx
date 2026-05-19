import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import ProjectCard from '../components/cards/ProjectCard.jsx';
import Loader from '../components/ui/Loader.jsx';
import Alert from '../components/ui/Alert.jsx';
import { fetchProjects } from '../features/portfolio/portfolioSlice.js';

export default function Projects() {
  const dispatch = useDispatch();
  const { projects, error } = useSelector((state) => state.portfolio);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const categories = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], [projects]);
  const filteredProjects = category === 'All' ? projects : projects.filter((project) => project.category === category);

  return (
    <section className="page-section container">
      <SectionTitle
        eyebrow="Software"
        title="Projects built for real users"
        text="These projects demonstrate frontend polish, backend organization, API usage, and database thinking."
      />

      {error && <Alert type="error">{error}</Alert>}

      <div className="filter-row">
        {categories.map((item) => (
          <button
            className={`filter-btn ${category === item ? 'active' : ''}`}
            key={item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {!projects.length && !error ? <Loader label="Loading projects" /> : (
        <div className="card-grid three">
          {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      )}
    </section>
  );
}

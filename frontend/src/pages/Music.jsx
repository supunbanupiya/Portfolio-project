import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import TrackCard from '../components/cards/TrackCard.jsx';
import Loader from '../components/ui/Loader.jsx';
import Alert from '../components/ui/Alert.jsx';
import { fetchTracks } from '../features/portfolio/portfolioSlice.js';

export default function Music() {
  const dispatch = useDispatch();
  const { tracks, error } = useSelector((state) => state.portfolio);
  const [genre, setGenre] = useState('All');

  useEffect(() => {
    dispatch(fetchTracks());
  }, [dispatch]);

  const genres = useMemo(() => ['All', ...new Set(tracks.map((track) => track.genre))], [tracks]);
  const filteredTracks = genre === 'All' ? tracks : tracks.filter((track) => track.genre === genre);

  return (
    <section className="page-section container">
      <SectionTitle
        eyebrow="Music"
        title="Compositions for brands, stories, and screens"
        text="A music portfolio section that feels like a modern album wall and can later connect to real audio hosting."
      />

      {error && <Alert type="error">{error}</Alert>}

      <div className="filter-row">
        {genres.map((item) => (
          <button
            className={`filter-btn ${genre === item ? 'active' : ''}`}
            key={item}
            onClick={() => setGenre(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {!tracks.length && !error ? <Loader label="Loading music" /> : (
        <div className="card-grid three">
          {filteredTracks.map((track) => <TrackCard key={track.id} track={track} />)}
        </div>
      )}
    </section>
  );
}

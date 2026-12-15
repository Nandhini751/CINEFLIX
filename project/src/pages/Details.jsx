
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Details.css';
import SeasonsEpisodes from '../components/SeasonsEpisodes';
import WhereToWatch from '../components/WhereToWatch';

function Details() {
  const { type, id } = useParams();
  const navigate = useNavigate();

  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const endpoint =
      type === 'movie'
        ? `http://localhost:8081/api/movies/${id}`
        : `http://localhost:8081/api/tv/${id}`;

    fetch(endpoint)
      .then(response => {
        if (!response.ok) {
          throw new Error('Content not found');
        }
        return response.json();
      })
     .then(data => {
    setContent(data);

    const historyItem = {
        id: data.id,
        type: type,
        title: type === 'movie' ? data.title : data.name,
        posterPath: data.posterPath,
        viewedAt: new Date().toISOString()
    };

    let history = JSON.parse(
        localStorage.getItem('viewingHistory') || '[]'
    );

    // Remove an older entry for the same content
    history = history.filter(
        item => !(item.id === historyItem.id && item.type === type)
    );

    // Add the latest viewed content first
    history.unshift(historyItem);

    // Keep the latest 50 entries
    history = history.slice(0, 50);

    localStorage.setItem(
        'viewingHistory',
        JSON.stringify(history)
    );
})
      .catch(error => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [type, id]);

  if (loading) {
    return <h2 className="details-message">Loading details...</h2>;
  }

  if (error || !content) {
    return (
      <h2 className="details-message">
        {error || 'Content not found'}
      </h2>
    );
  }

  const title = type === 'movie' ? content.title : content.name;

  const releaseDate =
    type === 'movie' ? content.releaseDate : content.firstAirDate;

  const poster = content.posterPath
    ? `https://image.tmdb.org/t/p/w500${content.posterPath}`
    : 'https://placehold.co/300x450?text=No+Poster';

  const backdrop = content.backdropPath
    ? `https://image.tmdb.org/t/p/original${content.backdropPath}`
    : poster;

  return (
    <div
      className="details-page"
      style={{ backgroundImage: `url(${backdrop})` }}
    >
      <div className="details-overlay">

        <button
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <div className="details-content">

          <img
            src={poster}
            alt={title}
            className="details-poster"
          />

          <div className="details-info">

            <h1>{title}</h1>

            <p className="details-meta">
              {type === 'movie' ? 'Movie' : 'TV Series'}
              {'  |  '}
              {releaseDate ? releaseDate.substring(0, 4) : 'Year unavailable'}
              {'  |  '}
              ⭐ {content.voteAverage ?? 'N/A'}
            </p>

            <h3>Overview</h3>

            <p className="details-overview">
              {content.overview || 'No description available.'}
            </p>

            <p>
              <strong>Original Language:</strong>{' '}
              {content.originalLanguage || 'Not available'}
            </p>

            <p>
              <strong>Genres:</strong>{' '}
              {content.genres || 'Not available'}
            </p>

            <p>
              <strong>Country:</strong>{' '}
              {content.originCountry || 'Not available'}
            </p>

          </div>
        </div>
      </div>

      <WhereToWatch
  type={type}
  contentId={id}
  tmdbId={content.tmdbId}
/>

      {type === 'tv' && (
        <SeasonsEpisodes seriesId={id} />
      )}
    </div>
  );
}

export default Details;

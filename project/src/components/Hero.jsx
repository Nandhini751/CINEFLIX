
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';
import WatchNow from './WatchNow';

function Hero({ movieId }) {
const navigate = useNavigate();

const handleMoreInfo = () => {
    if (movieId) {
        navigate(`/details/movie/${movieId}`);
    }
};

  return (
    <section className="hero">
      <div className="hero-video-layer">
        <iframe
          src="https://www.youtube.com/embed/jkyNC2fvfVQ?autoplay=1&mute=1&controls=0&loop=1&playlist=jkyNC2fvfVQ&playsinline=1&rel=0"
          title="Avatar Pandora Forest Scene"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-label">CINIFLIX ORIGINAL</p>

        <h1>BEYOND THE STARS</h1>

        <p className="hero-description">
          In a world where dreams meet reality,
          one journey can change everything.
          Discover a story that takes you beyond
          your imagination.
        </p>

        <div className="hero-buttons">
          <WatchNow
            type="movie"
            contentId={movieId}
            className="watch-btn"
          />

          <button className="info-btn" onClick={handleMoreInfo}>
            More Info
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;

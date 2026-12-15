
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import './MovieSection.css';

import {
  addMovie,
  removeMovie
} from '../features/watchlist/watchlistSlice';

function MovieSection({ title, movies, mediaType = 'movie' }) {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const watchlist = useSelector(
    (state) => state.watchlist.movies
  );

  const toggleWatchlist = (movie) => {
    const isSaved = watchlist.some(
      (item) => item.id === movie.id
    );

    if (isSaved) {
      dispatch(removeMovie(movie.id));
    } else {
      dispatch(addMovie(movie));
    }
  };

  const openDetails = (movie) => {
    navigate(`/details/${mediaType}/${movie.id}`);
  };

  return (
    <section className="movie-section">
      <h2>{title}</h2>

      <div className="movie-list">
        {movies.map((movie) => {

          const isSaved = watchlist.some(
            (item) => item.id === movie.id
          );

          return (
            <div className="movie-card" key={movie.id}>

              <img
                src={movie.poster.trim()}
                alt={movie.title}
                className="movie-poster"
                onClick={() => openDetails(movie)}
              />

              <div className="movie-info">
                <h3>{movie.title}</h3>

                <p>
                  {movie.year || 'Year unavailable'}
                  {'  '}
                  {movie.rating != null && `⭐ ${movie.rating}`}
                </p>

                <div className="card-buttons">


  <button
    onClick={() => openDetails(movie)}
  >
    More Info
  </button>

  <button
    onClick={() => toggleWatchlist(movie)}
  >
    {isSaved ? '♥ Saved' : '+ Watchlist'}
  </button>

</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MovieSection;

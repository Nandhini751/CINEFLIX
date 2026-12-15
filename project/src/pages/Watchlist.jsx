
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeMovie } from '../features/watchlist/watchlistSlice';

function Watchlist() {
  const watchlist = useSelector(
    (state) => state.watchlist.movies
  );

  const dispatch = useDispatch();

  return (
    <div style={{
      background: '#0d0b14',
      color: 'white',
      minHeight: '100vh',
      padding: '30px'
    }}>

      <h1>My Watchlist</h1>

      <p style={{ color: 'yellow' }}>
        Movies in watchlist: {watchlist.length}
      </p>

      {watchlist.length === 0 ? (

        <p>Your watchlist is empty. Add some movies!</p>

      ) : (

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '25px',
          marginTop: '25px'
        }}>

          {watchlist.map((movie) => (

            <div
              key={movie.id}
              style={{
                background: '#191625',
                borderRadius: '12px',
                paddingBottom: '15px',
                overflow: 'hidden'
              }}
            >

              <img
                src={movie.poster?.trim()}
                alt={movie.title}
                style={{
                  width: '100%',
                  height: '260px',
                  objectFit: 'cover'
                }}
              />

              <h3 style={{
                padding: '0 12px',
                color: 'white'
              }}>
                {movie.title}
              </h3>

              <button
                onClick={() => dispatch(removeMovie(movie.id))}
                style={{
                  display: 'block',
                  width: '90%',
                  margin: '10px auto',
                  padding: '10px',
                  background: '#e53935',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Remove
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Watchlist;

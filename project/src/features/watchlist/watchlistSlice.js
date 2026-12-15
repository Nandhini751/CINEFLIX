
import { createSlice } from '@reduxjs/toolkit';

const savedMovies = localStorage.getItem('watchlist');

const watchlistSlice = createSlice({
  name: 'watchlist',

  initialState: {
    movies: savedMovies ? JSON.parse(savedMovies) : []
  },

  reducers: {
    addMovie: (state, action) => {
      const exists = state.movies.some(
        (movie) => movie.id === action.payload.id
      );

      if (!exists) {
        state.movies.push(action.payload);
        localStorage.setItem('watchlist', JSON.stringify(state.movies));
      }
    },

    removeMovie: (state, action) => {
      state.movies = state.movies.filter(
        (movie) => movie.id !== action.payload
      );

      localStorage.setItem('watchlist', JSON.stringify(state.movies));
    }
  }
});

export const { addMovie, removeMovie } = watchlistSlice.actions;
export default watchlistSlice.reducer;

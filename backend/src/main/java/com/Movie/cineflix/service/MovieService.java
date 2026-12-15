

package com.Movie.cineflix.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.Movie.cineflix.entity.Movie;
import com.Movie.cineflix.repository.MovieRepository;

@Service
public class MovieService {

    private final MovieRepository movieRepository;

    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }
    public List<Movie> getMoviesByCategory(String category) {
        return movieRepository.findByCategory(category);
    }
    public Movie getMovieById(Long id) {
        return movieRepository.findById(id).orElse(null);
    }

    public Movie saveMovie(Movie movie) {
        return movieRepository.save(movie);
    }

    public void deleteMovie(Long id) {
        movieRepository.deleteById(id);
    }
    public List<Movie> searchMovies(String title) {
        return movieRepository.findByTitleContainingIgnoreCase(title);
    }
    public List<Movie> filterMovies(String genre, String language, String country, String year) {

        String genreId = GenreMapper.getGenreId(genre);

        return movieRepository.filterMovies(genreId, language, country, year);
    }
}

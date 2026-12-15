
package com.Movie.cineflix.controller;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.Movie.cineflix.entity.Movie;
import com.Movie.cineflix.service.MovieService;
import com.Movie.cineflix.service.TmdbService;

import tools.jackson.databind.JsonNode;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "http://localhost:5173")
public class MovieController {

    private final MovieService movieService;
    private final TmdbService tmdbService;

    public MovieController(
            MovieService movieService,
            TmdbService tmdbService) {

        this.movieService = movieService;
        this.tmdbService = tmdbService;
    }

    @GetMapping
    public List<Movie> getAllMovies() {
        return movieService.getAllMovies();
    }

    @GetMapping("/search")
    public List<Movie> searchMovies(@RequestParam String title) {
        return movieService.searchMovies(title);
    }

    @GetMapping("/category/{category}")
    public List<Movie> getMoviesByCategory(
            @PathVariable String category) {

        return movieService.getMoviesByCategory(category.toUpperCase());
    }

    @GetMapping("/{id}")
    public Movie getMovieById(@PathVariable Long id) {
        return movieService.getMovieById(id);
    }
    @PostMapping("/import/popular")
    public String importPopularMovies(
            @RequestParam(defaultValue = "1") int startPage,
            @RequestParam(defaultValue = "2") int endPage) {

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException(
                    "Pages must be between 1 and 500, and endPage must be >= startPage");
        }

        int count = tmdbService.importPopularMovies(startPage, endPage);

        return count + " popular movie records processed successfully.";
    }

    @PostMapping("/import/trending")
    public String importTrendingMovies(
            @RequestParam(defaultValue = "1") int startPage,
            @RequestParam(defaultValue = "2") int endPage) {

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException(
                    "Pages must be between 1 and 500, and endPage must be >= startPage");
        }

        int count = tmdbService.importTrendingMovies(startPage, endPage);

        return count + " trending movie records processed successfully.";
    }
    @PostMapping("/import/anime")
    public int importAnimeMovies(
            @RequestParam(defaultValue = "1") int startPage,
            @RequestParam(defaultValue = "2") int endPage) {

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException("Invalid page range");
        }

        return tmdbService.importAnimeMovies(startPage, endPage);
    }

@PostMapping("/import/top-rated")
public String importTopRatedMovies(
        @RequestParam(defaultValue = "1") int startPage,
        @RequestParam(defaultValue = "2") int endPage) {

    if (startPage < 1 || endPage < startPage || endPage > 500) {
        throw new IllegalArgumentException(
                "Pages must be between 1 and 500, and endPage must be >= startPage");
    }

    int count = tmdbService.importTopRatedMovies(startPage, endPage);

    return count + " top rated movie records processed successfully.";
}


@PostMapping("/import/language")
public String importMoviesByLanguage(
        @RequestParam String language,
        @RequestParam(defaultValue = "1") int startPage,
        @RequestParam(defaultValue = "50") int endPage) {

    if (language == null || !language.matches("[a-zA-Z]{2}")) {
        throw new IllegalArgumentException(
                "Please provide a valid two-letter language code.");
    }

    if (startPage < 1 || endPage < startPage || endPage > 500) {
        throw new IllegalArgumentException(
                "Pages must be between 1 and 500, and endPage must be >= startPage");
    }

    int count = tmdbService.importMoviesByLanguage(
            language, startPage, endPage);

    return count + " movie records processed for language: "
            + language.toLowerCase();
}


    @PostMapping
    public Movie saveMovie(@RequestBody Movie movie) {
        return movieService.saveMovie(movie);
    }

    @DeleteMapping("/{id}")
    public String deleteMovie(@PathVariable Long id) {
        movieService.deleteMovie(id);
        return "Movie deleted successfully.";
    }
    @GetMapping("/filter")
    public List<Movie> filterMovies(
            @RequestParam(required = false) String genre,
            @RequestParam(required = false) String language,
            @RequestParam(required = false) String country,
            @RequestParam(required = false) String year) {

        return movieService.filterMovies(
            genre, language, country, year
        );
    }
 // GET MOVIE WATCH PROVIDERS
    @GetMapping("/{id}/providers")
    public JsonNode getMovieWatchProviders(@PathVariable Long id) {
        return tmdbService.getMovieWatchProviders(id);
    }
    @PostMapping("/update-missing-countries")
    public String updateMissingCountries() {

        int count = tmdbService.updateMissingMovieCountries();

        return count + " movie countries updated successfully.";
    }

}

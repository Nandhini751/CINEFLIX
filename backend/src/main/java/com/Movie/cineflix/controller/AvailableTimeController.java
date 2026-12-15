
package com.Movie.cineflix.controller;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.Movie.cineflix.entity.Movie;
import com.Movie.cineflix.entity.TvSeries;
import com.Movie.cineflix.repository.MovieRepository;
import com.Movie.cineflix.repository.TvSeriesRepository;

@RestController
@RequestMapping("/api/available-time")
@CrossOrigin(origins = "http://localhost:5173")
public class AvailableTimeController {

    private final MovieRepository movieRepository;
    private final TvSeriesRepository tvSeriesRepository;

    public AvailableTimeController(
            MovieRepository movieRepository,
            TvSeriesRepository tvSeriesRepository) {

        this.movieRepository = movieRepository;
        this.tvSeriesRepository = tvSeriesRepository;
    }

    @GetMapping
    public Map<String, Object> getRecommendations(
            @RequestParam int minutes,
            @RequestParam(defaultValue = "ALL") String type,
            @RequestParam String language) {

        if (minutes <= 0) {
            throw new IllegalArgumentException(
                    "Minutes must be greater than zero.");
        }

        type = type.toUpperCase();
        language = language.toLowerCase();

        if (!type.equals("MOVIES")
                && !type.equals("TV")
                && !type.equals("ALL")
                && !type.equals("ANIME")) {

            throw new IllegalArgumentException(
                    "Type must be MOVIES, TV, ALL, or ANIME.");
        }

        Map<String, Object> response = new LinkedHashMap<>();

        // Normal movies
        if (type.equals("MOVIES") || type.equals("ALL")) {

            List<Movie> movies =
                    movieRepository
                    .findByOriginalLanguageAndRuntimeLessThanEqualAndRuntimeIsNotNull(
                            language, minutes);

            response.put("movies", movies);
        }

        // Normal TV episodes
        if (type.equals("TV") || type.equals("ALL")) {

            List<TvSeries> tvSeries =
                    tvSeriesRepository
                    .findByOriginalLanguageAndEpisodeRuntimeLessThanEqualAndEpisodeRuntimeIsNotNull(
                            language, minutes);

            response.put("tvSeries", tvSeries);
        }

        // Anime movies and TV episodes
        if (type.equals("ANIME")) {

            List<Movie> animeMovies =
                    movieRepository
                    .findByOriginalLanguageAndRuntimeLessThanEqualAndRuntimeIsNotNull(
                            "ja", minutes);

            List<TvSeries> animeTvSeries =
                    tvSeriesRepository
                    .findByOriginalLanguageAndEpisodeRuntimeLessThanEqualAndEpisodeRuntimeIsNotNull(
                            "ja", minutes);

            response.put("animeMovies", animeMovies);
            response.put("animeTvSeries", animeTvSeries);
        }

        response.put("selectedMinutes", minutes);
        response.put("type", type);
        response.put("language", language);

        return response;
    }
}

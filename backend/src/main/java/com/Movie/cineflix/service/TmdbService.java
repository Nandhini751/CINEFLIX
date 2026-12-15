
package com.Movie.cineflix.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;

import com.Movie.cineflix.entity.Movie;
import com.Movie.cineflix.repository.MovieRepository;

import tools.jackson.databind.JsonNode;

@Service
public class TmdbService {

    private final RestClient restClient;
    private final MovieRepository movieRepository;
    private final WatchmodeService watchmodeService;

    public TmdbService(
            RestClient tmdbRestClient,
            MovieRepository movieRepository,
            WatchmodeService watchmodeService) {

        this.restClient = tmdbRestClient;
        this.movieRepository = movieRepository;
        this.watchmodeService = watchmodeService;
    }

    // IMPORT POPULAR MOVIES
    @Transactional
    public int importPopularMovies(int startPage, int endPage) {

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri("/movie/popular?page=" + page)
                    .retrieve()
                    .body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            JsonNode results = response.get("results");

            for (JsonNode item : results) {

                long tmdbId = item.path("id").asLong();

                Movie movie = movieRepository
                        .findByTmdbId(tmdbId)
                        .orElse(new Movie());

                JsonNode details = fetchMovieDetails(tmdbId);

                movie.setTmdbId(tmdbId);
                movie.setTitle(item.path("title").asText());
                movie.setOverview(item.path("overview").asText());
                String posterPath = item.path("poster_path").asText("");

                if (posterPath.isBlank() && details != null) {
                    posterPath = details.path("poster_path").asText("");
                }

                movie.setPosterPath(posterPath);
                movie.setBackdropPath(item.path("backdrop_path").asText(""));
                movie.setReleaseDate(item.path("release_date").asText(""));
                movie.setOriginalLanguage(item.path("original_language").asText(""));
                movie.setOriginCountry(getMovieOriginCountry(details));
                movie.setVoteAverage(item.path("vote_average").asDouble());
                movie.setRuntime(getMovieRuntime(details));

                List<String> genreIds = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genreIds.add(genre.asText());
                }

                movie.setGenres(String.join(",", genreIds));
                movie.getCategories().add("POPULAR");

                movieRepository.save(movie);
                importedCount++;
            }
        }

        return importedCount;
    }

    // IMPORT TRENDING MOVIES
    @Transactional
    public int importTrendingMovies(int startPage, int endPage) {

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri("/trending/movie/day?page=" + page)
                    .retrieve()
                    .body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            JsonNode results = response.get("results");

            for (JsonNode item : results) {

                long tmdbId = item.path("id").asLong();

                Movie movie = movieRepository
                        .findByTmdbId(tmdbId)
                        .orElse(new Movie());

                JsonNode details = fetchMovieDetails(tmdbId);

                movie.setTmdbId(tmdbId);
                movie.setTitle(item.path("title").asText());
                movie.setOverview(item.path("overview").asText());
                String posterPath = item.path("poster_path").asText("");

                if (posterPath.isBlank() && details != null) {
                    posterPath = details.path("poster_path").asText("");
                }

                movie.setPosterPath(posterPath);
                movie.setBackdropPath(item.path("backdrop_path").asText(""));
                movie.setReleaseDate(item.path("release_date").asText(""));
                movie.setOriginalLanguage(item.path("original_language").asText(""));
                movie.setOriginCountry(getMovieOriginCountry(details));
                movie.setVoteAverage(item.path("vote_average").asDouble());
                movie.setRuntime(getMovieRuntime(details));

                List<String> genreIds = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genreIds.add(genre.asText());
                }

                movie.setGenres(String.join(",", genreIds));
                movie.getCategories().add("TRENDING");

                movieRepository.save(movie);
                importedCount++;
            }
        }

        return importedCount;
    }

    // IMPORT TOP-RATED MOVIES
    @Transactional
    public int importTopRatedMovies(int startPage, int endPage) {

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri("/movie/top_rated?page=" + page)
                    .retrieve()
                    .body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            JsonNode results = response.get("results");

            for (JsonNode item : results) {

                long tmdbId = item.path("id").asLong();

                Movie movie = movieRepository
                        .findByTmdbId(tmdbId)
                        .orElse(new Movie());

                JsonNode details = fetchMovieDetails(tmdbId);

                movie.setTmdbId(tmdbId);
                movie.setTitle(item.path("title").asText());
                movie.setOverview(item.path("overview").asText());
                movie.setBackdropPath(item.path("backdrop_path").asText(""));
                String posterPath = item.path("poster_path").asText("");

                if (posterPath.isBlank() && details != null) {
                    posterPath = details.path("poster_path").asText("");
                }

                movie.setPosterPath(posterPath);
                movie.setReleaseDate(item.path("release_date").asText(""));
                movie.setOriginalLanguage(item.path("original_language").asText(""));
                movie.setOriginCountry(getMovieOriginCountry(details));
                movie.setVoteAverage(item.path("vote_average").asDouble());
                movie.setRuntime(getMovieRuntime(details));

                List<String> genreIds = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genreIds.add(genre.asText());
                }

                movie.setGenres(String.join(",", genreIds));
                movie.getCategories().add("TOP_RATED");

                movieRepository.save(movie);
                importedCount++;
            }
        }

        return importedCount;
    }

    // IMPORT MOVIES BY ORIGINAL LANGUAGE
    @Transactional
    public int importMoviesByLanguage(
            String language,
            int startPage,
            int endPage) {

        if (language == null || language.isBlank()) {
            throw new IllegalArgumentException("Language code is required");
        }

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException("Invalid page range");
        }

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri(
                        "/discover/movie?with_original_language={language}&sort_by=popularity.desc&page={page}",
                        language.trim().toLowerCase(),
                        page
                    )
                    .retrieve()
                    .body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            JsonNode results = response.get("results");

            for (JsonNode item : results) {

                long tmdbId = item.path("id").asLong();

                if (tmdbId <= 0) {
                    continue;
                }

                Movie movie = movieRepository
                        .findByTmdbId(tmdbId)
                        .orElse(null);

                if (movie == null) {
                    movie = new Movie();
                }

                JsonNode details = fetchMovieDetails(tmdbId);

                movie.setTmdbId(tmdbId);
                movie.setTitle(item.path("title").asText());
                movie.setOverview(item.path("overview").asText());
                String posterPath = item.path("poster_path").asText("");

                if (posterPath.isBlank() && details != null) {
                    posterPath = details.path("poster_path").asText("");
                }

                movie.setPosterPath(posterPath);
                movie.setBackdropPath(item.path("backdrop_path").asText(""));
                movie.setReleaseDate(item.path("release_date").asText(""));
                movie.setOriginalLanguage(item.path("original_language").asText(""));
                movie.setOriginCountry(getMovieOriginCountry(details));
                movie.setVoteAverage(item.path("vote_average").asDouble());
                movie.setRuntime(getMovieRuntime(details));

                List<String> genreIds = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genreIds.add(genre.asText());
                }

                movie.setGenres(String.join(",", genreIds));
                movie.getCategories().add("DISCOVERED");

                movieRepository.save(movie);
                importedCount++;
            }
        }

        return importedCount;
    }

    // IMPORT ANIME MOVIES
    @Transactional
    public int importAnimeMovies(int startPage, int endPage) {

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException("Invalid page range");
        }

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri(
                        "/discover/movie?with_genres=16&with_original_language=ja&sort_by=popularity.desc&page={page}",
                        page
                    )
                    .retrieve()
                    .body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            for (JsonNode item : response.path("results")) {

                long tmdbId = item.path("id").asLong();

                if (tmdbId <= 0) {
                    continue;
                }

                Movie movie = movieRepository
                        .findByTmdbId(tmdbId)
                        .orElse(new Movie());

                JsonNode details = fetchMovieDetails(tmdbId);

                movie.setTmdbId(tmdbId);
                movie.setTitle(item.path("title").asText());
                movie.setOverview(item.path("overview").asText());
                String posterPath = item.path("poster_path").asText("");

                if (posterPath.isBlank() && details != null) {
                    posterPath = details.path("poster_path").asText("");
                }

                movie.setPosterPath(posterPath);
                movie.setBackdropPath(item.path("backdrop_path").asText(""));
                movie.setReleaseDate(item.path("release_date").asText(""));
                movie.setOriginalLanguage(item.path("original_language").asText(""));
                movie.setOriginCountry(getMovieOriginCountry(details));
                movie.setVoteAverage(item.path("vote_average").asDouble());
                movie.setRuntime(getMovieRuntime(details));

                List<String> genreIds = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genreIds.add(genre.asText());
                }

                movie.setGenres(String.join(",", genreIds));
                movie.getCategories().add("ANIME");

                movieRepository.save(movie);
                importedCount++;
            }
        }

        return importedCount;
    }

 // UPDATE MISSING MOVIE COUNTRIES
 @Transactional
 public int updateMissingMovieCountries() {

     int updatedCount = 0;

     List<Movie> movies =
             movieRepository.findByOriginCountryIsNullAndTmdbIdIsNotNull();

     for (Movie movie : movies) {
         try {
             JsonNode details = fetchMovieDetails(movie.getTmdbId());

             String country = getMovieOriginCountry(details);

             if (country != null && !country.isBlank()) {
                 movie.setOriginCountry(country);
                 movieRepository.save(movie);
                 updatedCount++;
             }

         } catch (Exception e) {
             System.err.println(
                 "Country update failed for: " + movie.getTitle()
             );
         }
     }

     return updatedCount;
 }


    // GET MOVIE WATCH PROVIDERS IN INDIA
    public JsonNode getMovieWatchProviders(Long id) {

        Movie movie = movieRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Movie not found"));

        return watchmodeService.getMovieSources(movie.getTmdbId());
    }

    // FETCH MOVIE DETAILS FROM TMDB
    private JsonNode fetchMovieDetails(Long tmdbId) {

        return restClient.get()
                .uri("/movie/{tmdbId}", tmdbId)
                .retrieve()
                .body(JsonNode.class);
    }

    // GET MOVIE RUNTIME
    private Integer getMovieRuntime(JsonNode details) {

        if (details == null
                || details.path("runtime").isMissingNode()
                || details.path("runtime").isNull()) {
            return null;
        }

        return details.path("runtime").asInt();
    }

    // GET MOVIE ORIGIN COUNTRY
    private String getMovieOriginCountry(JsonNode details) {

        if (details == null) {
            return null;
        }

        JsonNode countries = details.path("production_countries");

        if (!countries.isArray() || countries.isEmpty()) {
            return null;
        }

        List<String> countryNames = new ArrayList<>();

        for (JsonNode country : countries) {

            String name = country.path("name").asText("");

            if (!name.isBlank()) {
                countryNames.add(name);
            }
        }

        return countryNames.isEmpty()
                ? null
                : String.join(", ", countryNames);
    }
}

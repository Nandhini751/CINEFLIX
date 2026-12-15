
package com.Movie.cineflix.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;

import com.Movie.cineflix.entity.TvSeries;
import com.Movie.cineflix.repository.TvSeriesRepository;

import tools.jackson.databind.JsonNode;

@Service
public class TvSeriesService {

    private final RestClient restClient;
    private final TvSeriesRepository tvSeriesRepository;

    public TvSeriesService(RestClient tmdbRestClient,
            TvSeriesRepository tvSeriesRepository) {
        this.restClient = tmdbRestClient;
        this.tvSeriesRepository = tvSeriesRepository;
    }

    // IMPORT POPULAR TV SERIES
    @Transactional
    public int importPopularTvSeries(int startPage, int endPage) {

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri("/tv/popular?page=" + page)
                    .retrieve().body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            JsonNode results = response.get("results");

            for (JsonNode item : results) {

                long tmdbId = item.path("id").asLong();

                TvSeries series = tvSeriesRepository.findByTmdbId(tmdbId)
                        .orElse(new TvSeries());

                series.setTmdbId(tmdbId);
                series.setName(item.path("name").asText());
                series.setOverview(item.path("overview").asText());

                JsonNode details = fetchTvDetails(tmdbId);
                series.setOriginCountry(fetchOriginCountry(details));

                String posterPath = item.path("poster_path").asText("");

                if (posterPath.isBlank() && details != null) {
                    posterPath = details.path("poster_path").asText("");
                }

                series.setPosterPath(posterPath);
                series.setBackdropPath(item.path("backdrop_path").asText(""));
                series.setFirstAirDate(item.path("first_air_date").asText(""));
                series.setOriginalLanguage(item.path("original_language").asText(""));
                series.setVoteAverage(item.path("vote_average").asDouble());
                series.setEpisodeRuntime(fetchEpisodeRuntime(tmdbId));

                List<String> genreIds = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genreIds.add(genre.asText());
                }

                series.setGenres(String.join(",", genreIds));
                series.getCategories().add("POPULAR");

                tvSeriesRepository.save(series);
                importedCount++;
            }
        }

        return importedCount;
    }

    public RestClient getRestClient() {
        return restClient;
    }

    public TvSeriesRepository getTvSeriesRepository() {
        return tvSeriesRepository;
    }

    // IMPORT TRENDING TV SERIES
    @Transactional
    public int importTrendingTvSeries(int startPage, int endPage) {

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri("/trending/tv/day?page=" + page)
                    .retrieve().body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            JsonNode results = response.get("results");

            for (JsonNode item : results) {

                long tmdbId = item.path("id").asLong();

                TvSeries series = tvSeriesRepository.findByTmdbId(tmdbId)
                        .orElse(new TvSeries());

                series.setTmdbId(tmdbId);
                series.setName(item.path("name").asText());
                series.setOverview(item.path("overview").asText());

                JsonNode details = fetchTvDetails(tmdbId);
                series.setOriginCountry(fetchOriginCountry(details));

                String posterPath = item.path("poster_path").asText("");

                if (posterPath.isBlank() && details != null) {
                    posterPath = details.path("poster_path").asText("");
                }

                series.setPosterPath(posterPath);
                series.setBackdropPath(item.path("backdrop_path").asText(""));
                series.setFirstAirDate(item.path("first_air_date").asText(""));
                series.setOriginalLanguage(item.path("original_language").asText(""));
                series.setVoteAverage(item.path("vote_average").asDouble());
                series.setEpisodeRuntime(fetchEpisodeRuntime(tmdbId));

                List<String> genreIds = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genreIds.add(genre.asText());
                }

                series.setGenres(String.join(",", genreIds));
                series.getCategories().add("TRENDING");

                tvSeriesRepository.save(series);
                importedCount++;
            }
        }

        return importedCount;
    }

    // IMPORT TOP-RATED TV SERIES
    @Transactional
    public int importTopRatedTvSeries(int startPage, int endPage) {

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri("/tv/top_rated?page=" + page)
                    .retrieve().body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            JsonNode results = response.get("results");

            for (JsonNode item : results) {

                long tmdbId = item.path("id").asLong();

                TvSeries series = tvSeriesRepository.findByTmdbId(tmdbId)
                        .orElse(new TvSeries());

                series.setTmdbId(tmdbId);
                series.setName(item.path("name").asText());
                series.setOverview(item.path("overview").asText());
                series.setBackdropPath(item.path("backdrop_path").asText(""));

                JsonNode details = fetchTvDetails(tmdbId);
                series.setOriginCountry(fetchOriginCountry(details));

                String posterPath = item.path("poster_path").asText("");

                if (posterPath.isBlank() && details != null) {
                    posterPath = details.path("poster_path").asText("");
                }

                series.setPosterPath(posterPath);
                series.setFirstAirDate(item.path("first_air_date").asText(""));
                series.setOriginalLanguage(item.path("original_language").asText(""));
                series.setVoteAverage(item.path("vote_average").asDouble());
                series.setEpisodeRuntime(fetchEpisodeRuntime(tmdbId));

                List<String> genreIds = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genreIds.add(genre.asText());
                }

                series.setGenres(String.join(",", genreIds));
                series.getCategories().add("TOP_RATED");

                tvSeriesRepository.save(series);
                importedCount++;
            }
        }

        return importedCount;
    }

    // IMPORT TV SERIES BY ORIGINAL LANGUAGE
    @Transactional
    public int importTvSeriesByLanguage(String language, int startPage, int endPage) {

        if (language == null || !language.matches("[a-zA-Z]{2}")) {
            throw new IllegalArgumentException("Invalid language code");
        }

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException("Invalid page range");
        }

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri("/discover/tv?with_original_language={language}&sort_by=popularity.desc&page={page}",
                            language.toLowerCase(), page)
                    .retrieve().body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            JsonNode results = response.get("results");

            for (JsonNode item : results) {

                long tmdbId = item.path("id").asLong();

                if (tmdbId <= 0) {
                    continue;
                }

                TvSeries series = tvSeriesRepository.findByTmdbId(tmdbId)
                        .orElse(null);

                if (series == null) {
                    series = new TvSeries();
                }

                series.setTmdbId(tmdbId);
                series.setName(item.path("name").asText());
                series.setOverview(item.path("overview").asText());

                JsonNode details = fetchTvDetails(tmdbId);
                series.setOriginCountry(fetchOriginCountry(details));

                String posterPath = item.path("poster_path").asText("");

                if (posterPath.isBlank() && details != null) {
                    posterPath = details.path("poster_path").asText("");
                }

                series.setPosterPath(posterPath);
                series.setBackdropPath(item.path("backdrop_path").asText(""));
                series.setFirstAirDate(item.path("first_air_date").asText(""));
                series.setOriginalLanguage(item.path("original_language").asText(""));
                series.setVoteAverage(item.path("vote_average").asDouble());

                List<String> genreIds = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genreIds.add(genre.asText());
                }

                series.setGenres(String.join(",", genreIds));
                series.getCategories().add("DISCOVERED");

                tvSeriesRepository.save(series);
                importedCount++;
            }
        }

        return importedCount;
    }

    // IMPORT ANIME TV SERIES
    @Transactional
    public int importAnimeTvSeries(int startPage, int endPage) {

        int importedCount = 0;

        for (int page = startPage; page <= endPage; page++) {

            JsonNode response = restClient.get()
                    .uri("/discover/tv?with_genres=16&with_original_language=ja&sort_by=popularity.desc&page={page}",
                            page)
                    .retrieve().body(JsonNode.class);

            if (response == null || !response.has("results")) {
                continue;
            }

            for (JsonNode item : response.path("results")) {

                long tmdbId = item.path("id").asLong();

                if (tmdbId <= 0) {
                    continue;
                }

                TvSeries series = tvSeriesRepository.findByTmdbId(tmdbId)
                        .orElse(new TvSeries());

                series.setTmdbId(tmdbId);
                series.setName(item.path("name").asText());
                series.setOverview(item.path("overview").asText());

                JsonNode details = fetchTvDetails(tmdbId);
                series.setOriginCountry(fetchOriginCountry(details));

                series.setBackdropPath(item.path("backdrop_path").asText(""));
                series.setFirstAirDate(item.path("first_air_date").asText(""));
                series.setOriginalLanguage(item.path("original_language").asText(""));
                series.setVoteAverage(item.path("vote_average").asDouble());

                List<String> genres = new ArrayList<>();

                for (JsonNode genre : item.path("genre_ids")) {
                    genres.add(genre.asText());
                }

                series.setGenres(String.join(",", genres));
                series.getCategories().add("ANIME");

                tvSeriesRepository.save(series);
                importedCount++;
            }
        }

        return importedCount;
    }

    // GET TV SERIES BY CATEGORY
    public List<TvSeries> getTvSeriesByCategory(String category) {
        return tvSeriesRepository.findByCategory(category);
    }

    // SEARCH TV SERIES
    public List<TvSeries> searchTvSeries(String name) {
        return tvSeriesRepository.findByNameContainingIgnoreCase(name);
    }

    // FILTER TV SERIES
    public List<TvSeries> filterTvSeries(String genre, String language,
            String country, String year) {

        String genreId = GenreMapper.getGenreId(genre);
        return tvSeriesRepository.filterTvSeries(genreId, language, country, year);
    }

    // GET AVAILABLE SEASONS
    public JsonNode getTvSeasons(Long id) {

        TvSeries series = tvSeriesRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "TV series not found"));

        JsonNode response = restClient.get()
                .uri("/tv/{tmdbId}", series.getTmdbId())
                .retrieve().body(JsonNode.class);

        return response == null ? null : response.path("seasons");
    }

    // GET EPISODES OF A SELECTED SEASON
    public JsonNode getSeasonEpisodes(Long id, int seasonNumber) {

        TvSeries series = tvSeriesRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "TV series not found"));

        JsonNode response = restClient.get()
                .uri("/tv/{tmdbId}/season/{seasonNumber}",
                        series.getTmdbId(), seasonNumber)
                .retrieve().body(JsonNode.class);

        return response;
    }

    // GET TV WATCH PROVIDERS IN INDIA
    public JsonNode getTvWatchProviders(Long id) {

        TvSeries series = tvSeriesRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "TV series not found"));

        JsonNode response = restClient.get()
                .uri("/tv/{tmdbId}/watch/providers", series.getTmdbId())
                .retrieve().body(JsonNode.class);

        if (response == null) {
            return null;
        }

        JsonNode indiaProviders = response.path("results").path("IN");
        return indiaProviders.isMissingNode() ? null : indiaProviders;
    }

    // FETCH TV DETAILS FROM TMDB
    private JsonNode fetchTvDetails(Long tmdbId) {
        return restClient.get()
                .uri("/tv/{tmdbId}", tmdbId)
                .retrieve().body(JsonNode.class);
    }

    // FETCH ORIGIN COUNTRY FROM TMDB
    private String fetchOriginCountry(JsonNode details) {

        if (details == null) {
            return "";
        }

        JsonNode countries = details.path("origin_country");

        if (countries.isArray() && !countries.isEmpty()) {

            List<String> countryCodes = new ArrayList<>();

            for (JsonNode country : countries) {
                countryCodes.add(country.asText());
            }

            return String.join(",", countryCodes);
        }

        return "";
    }

    // FETCH TV EPISODE RUNTIME FROM TMDB
    private Integer fetchEpisodeRuntime(Long tmdbId) {

        JsonNode details = restClient.get()
                .uri("/tv/{tmdbId}", tmdbId)
                .retrieve().body(JsonNode.class);

        if (details == null) {
            return null;
        }

        // First, check episode_run_time
        JsonNode runtimes = details.path("episode_run_time");

        if (runtimes.isArray() && !runtimes.isEmpty()) {
            return runtimes.get(0).asInt();
        }

        // If empty, check the last aired episode
        JsonNode lastEpisode = details.path("last_episode_to_air");

        if (!lastEpisode.path("runtime").isMissingNode()
                && !lastEpisode.path("runtime").isNull()) {
            return lastEpisode.path("runtime").asInt();
        }

        // Otherwise, check the next episode
        JsonNode nextEpisode = details.path("next_episode_to_air");

        if (!nextEpisode.path("runtime").isMissingNode()
                && !nextEpisode.path("runtime").isNull()) {
            return nextEpisode.path("runtime").asInt();
        }

        return null;
    }
}

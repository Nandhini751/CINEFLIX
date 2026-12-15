
package com.Movie.cineflix.controller;


import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.Movie.cineflix.entity.TvSeries;
import com.Movie.cineflix.repository.TvSeriesRepository;
import com.Movie.cineflix.service.TvSeriesService;

import tools.jackson.databind.JsonNode;

@RestController
@RequestMapping("/api/tv")
@CrossOrigin(origins = "http://localhost:5173")
public class TvSeriesController {

    private final TvSeriesRepository tvSeriesRepository;
    private final TvSeriesService tvSeriesService;

    public TvSeriesController(
            TvSeriesRepository tvSeriesRepository,
            TvSeriesService tvSeriesService) {

        this.tvSeriesRepository = tvSeriesRepository;
        this.tvSeriesService = tvSeriesService;
    }

    // GET ALL TV SERIES
    @GetMapping
    public List<TvSeries> getAllTvSeries() {
        return tvSeriesRepository.findAll();
    }

    // SEARCH TV SERIES
    @GetMapping("/search")
    public List<TvSeries> searchTvSeries(@RequestParam String name) {
        return tvSeriesService.searchTvSeries(name);
    }

    // GET TV SERIES BY CATEGORY
    @GetMapping("/category/{category}")
    public List<TvSeries> getTvSeriesByCategory(
            @PathVariable String category) {

        return tvSeriesService.getTvSeriesByCategory(
                category.toUpperCase());
    }

    // GET TV SERIES BY ID
    @GetMapping("/{id}")
    public TvSeries getTvSeriesById(@PathVariable Long id) {
        return tvSeriesRepository.findById(id).orElse(null);
    }

    // IMPORT POPULAR TV SERIES
    @PostMapping("/import/popular")
    public String importPopularTvSeries(
            @RequestParam(defaultValue = "1") int startPage,
            @RequestParam(defaultValue = "2") int endPage) {

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException(
                    "Pages must be between 1 and 500, and endPage must be >= startPage");
        }

        int count = tvSeriesService.importPopularTvSeries(
                startPage, endPage);

        return count + " TV series records processed successfully.";
    }

    // IMPORT TRENDING TV SERIES
    @PostMapping("/import/trending")
    public String importTrendingTvSeries(
            @RequestParam(defaultValue = "1") int startPage,
            @RequestParam(defaultValue = "2") int endPage) {

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException(
                    "Pages must be between 1 and 500, and endPage must be >= startPage");
        }

        int count = tvSeriesService.importTrendingTvSeries(
                startPage, endPage);

        return count + " trending TV series records processed successfully.";
    }

    // IMPORT TOP-RATED TV SERIES
    @PostMapping("/import/top-rated")
    public String importTopRatedTvSeries(
            @RequestParam(defaultValue = "1") int startPage,
            @RequestParam(defaultValue = "2") int endPage) {

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException(
                    "Pages must be between 1 and 500, and endPage must be >= startPage");
        }

        int count = tvSeriesService.importTopRatedTvSeries(
                startPage, endPage);

        return count + " top rated TV series records processed successfully.";
    }

    // IMPORT TV SERIES BY LANGUAGE
    @PostMapping("/import/language")
    public String importTvSeriesByLanguage(
            @RequestParam String language,
            @RequestParam(defaultValue = "1") int startPage,
            @RequestParam(defaultValue = "2") int endPage) {

        if (language == null || !language.matches("[a-zA-Z]{2}")) {
            throw new IllegalArgumentException(
                    "Language must be a valid two-letter code");
        }

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException("Invalid page range");
        }

        int count = tvSeriesService.importTvSeriesByLanguage(
                language, startPage, endPage);

        return count + " TV series records processed successfully.";
    }

    // IMPORT ANIME TV SERIES
    @PostMapping("/import/anime")
    public String importAnimeTvSeries(
            @RequestParam(defaultValue = "1") int startPage,
            @RequestParam(defaultValue = "2") int endPage) {

        if (startPage < 1 || endPage < startPage || endPage > 500) {
            throw new IllegalArgumentException("Invalid page range");
        }

        int count = tvSeriesService.importAnimeTvSeries(
                startPage, endPage);

        return count + " anime TV series records processed successfully.";
    }


    // FILTER TV SERIES
    @GetMapping("/filter")
    public List<TvSeries> filterTvSeries(
            @RequestParam(required = false) String genre,
            @RequestParam(required = false) String language,
            @RequestParam(required = false) String country,
            @RequestParam(required = false) String year) {

        return tvSeriesService.filterTvSeries(
                genre, language, country, year);
    }

    // GET AVAILABLE SEASONS
    @GetMapping("/{id}/seasons")
    public JsonNode getTvSeasons(@PathVariable Long id) {
        return tvSeriesService.getTvSeasons(id);
    }

    // GET EPISODES OF A SELECTED SEASON
    @GetMapping("/{id}/season/{seasonNumber}")
    public JsonNode getSeasonEpisodes(
            @PathVariable Long id,
            @PathVariable int seasonNumber) {

        return tvSeriesService.getSeasonEpisodes(
                id, seasonNumber);
    }

 // GET TV WATCH PROVIDERS
 @GetMapping("/{id}/providers")
 public JsonNode getTvWatchProviders(@PathVariable Long id) {
     return tvSeriesService.getTvWatchProviders(id);
 }


}

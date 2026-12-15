

package com.Movie.cineflix.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Movie.cineflix.service.WatchmodeService;

import tools.jackson.databind.JsonNode;

@RestController
@RequestMapping("/api/watchmode")
@CrossOrigin(origins = "http://localhost:5173")
public class WatchmodeController {

    private final WatchmodeService watchmodeService;

    public WatchmodeController(WatchmodeService watchmodeService) {
        this.watchmodeService = watchmodeService;
    }

    @GetMapping("/movie/{tmdbId}")
    public JsonNode getMovieSources(@PathVariable Long tmdbId) {
        return watchmodeService.getMovieSources(tmdbId);
    }

    @GetMapping("/tv/{tmdbId}")
    public JsonNode getTvSources(@PathVariable Long tmdbId) {
        return watchmodeService.getTvSources(tmdbId);
    }
}

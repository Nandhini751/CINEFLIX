
package com.Movie.cineflix.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import tools.jackson.databind.JsonNode;

@Service
public class WatchmodeService {

    private final RestClient restClient;

    public WatchmodeService(
            @Value("${watchmode.base-url}") String baseUrl,
            @Value("${watchmode.api-key}") String apiKey) {

        this.restClient = RestClient.builder()
                .baseUrl(baseUrl)
                .defaultHeader("X-API-Key", apiKey)
                .build();
    }

    // Get movie streaming sources in India
    public JsonNode getMovieSources(Long tmdbId) {

        return restClient.get()
                .uri("/title/movie-{id}/sources/?regions=IN", tmdbId)
                .retrieve()
                .body(JsonNode.class);
    }

    // Get TV streaming sources in India
    public JsonNode getTvSources(Long tmdbId) {

        return restClient.get()
                .uri("/title/tv-{id}/sources/?regions=IN", tmdbId)
                .retrieve()
                .body(JsonNode.class);
    }
}

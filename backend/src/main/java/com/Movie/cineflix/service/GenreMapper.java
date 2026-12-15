

package com.Movie.cineflix.service;

import java.util.Map;

public class GenreMapper {

    private static final Map<String, String> GENRE_IDS = Map.of(
        "Action", "28",
        "Adventure", "12",
        "Comedy", "35",
        "Drama", "18",
        "Horror", "27",
        "Romance", "10749",
        "Thriller", "53"
    );

    public static String getGenreId(String genre) {
        if (genre == null || genre.isBlank()) {
            return null;
        }

        return GENRE_IDS.getOrDefault(genre, genre);
    }
}


package com.Movie.cineflix.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.Movie.cineflix.entity.Movie;

public interface MovieRepository extends JpaRepository<Movie, Long> {

    Optional<Movie> findByTmdbId(Long tmdbId);

    @Query("SELECT DISTINCT m FROM Movie m JOIN m.categories c WHERE c = :category")
    List<Movie> findByCategory(@Param("category") String category);

    List<Movie> findByTitleContainingIgnoreCase(String title);


@Query("""
    SELECT m FROM Movie m
    WHERE (:genre IS NULL OR :genre = '' OR m.genres LIKE CONCAT('%', :genre, '%'))
    AND (:language IS NULL OR :language = '' OR LOWER(m.originalLanguage) = LOWER(:language))
    AND (:country IS NULL OR :country = '' OR LOWER(m.originCountry) LIKE LOWER(CONCAT('%', :country, '%')))
    AND (:year IS NULL OR :year = '' OR m.releaseDate LIKE CONCAT(:year, '%'))
    """)
List<Movie> filterMovies(
    @Param("genre") String genre,
    @Param("language") String language,
    @Param("country") String country,
    @Param("year") String year
);
List<Movie> findByRuntimeLessThanEqualAndRuntimeIsNotNull(Integer runtime);
List<Movie> findByOriginalLanguageAndRuntimeLessThanEqualAndRuntimeIsNotNull(
        String originalLanguage,
        Integer runtime
);
List<Movie> findByOriginCountryIsNullAndTmdbIdIsNotNull();
}

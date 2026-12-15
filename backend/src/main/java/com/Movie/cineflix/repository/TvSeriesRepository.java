
package com.Movie.cineflix.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.Movie.cineflix.entity.TvSeries;


public interface TvSeriesRepository extends JpaRepository<TvSeries, Long> {

    Optional<TvSeries> findByTmdbId(Long tmdbId);
    @Query("SELECT DISTINCT t FROM TvSeries t JOIN t.categories c WHERE c = :category")
    List<TvSeries> findByCategory(@Param("category") String category);
    List<TvSeries> findByNameContainingIgnoreCase(String name);
    @Query("""
    	    SELECT t FROM TvSeries t
    	    WHERE (:genre IS NULL OR :genre = '' OR t.genres LIKE CONCAT('%', :genre, '%'))
    	    AND (:language IS NULL OR :language = '' OR LOWER(t.originalLanguage) = LOWER(:language))
    	    AND (:country IS NULL OR :country = '' OR LOWER(t.originCountry) LIKE LOWER(CONCAT('%', :country, '%')))
    	    AND (:year IS NULL OR :year = '' OR t.firstAirDate LIKE CONCAT(:year, '%'))
    	    """)
    	List<TvSeries> filterTvSeries(
    	    @Param("genre") String genre,
    	    @Param("language") String language,
    	    @Param("country") String country,
    	    @Param("year") String year
    	);
    List<TvSeries> findByEpisodeRuntimeLessThanEqualAndEpisodeRuntimeIsNotNull(Integer episodeRuntime);
    List<TvSeries> findByOriginalLanguageAndEpisodeRuntimeLessThanEqualAndEpisodeRuntimeIsNotNull(
            String originalLanguage,
            Integer episodeRuntime
    );
}

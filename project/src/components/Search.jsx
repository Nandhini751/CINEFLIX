
import React, { useState, useEffect } from "react";
import "./Search.css";
import "./MovieSection.css";

import { useDispatch, useSelector } from "react-redux";
import {
    addMovie,
    removeMovie
} from "../features/watchlist/watchlistSlice";

import { useNavigate } from "react-router-dom";

const categories = ["All", "Movies", "Series", "Anime"];

const Search = () => {

    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All");
    const [results, setResults] = useState([]);
    const [popularMovies, setPopularMovies] = useState([]);
    const [popularSeries, setPopularSeries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [animeMovies, setAnimeMovies] = useState([]);
    const [animeSeries, setAnimeSeries] = useState([]);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const watchlist = useSelector(
        (state) => state.watchlist.movies
    );

    const [selectedLanguage, setSelectedLanguage] = useState("all");
    const [languageResults, setLanguageResults] = useState([]);

    // Load Anime
    useEffect(() => {
        const loadAnime = async () => {
            try {
                const [movieResponse, tvResponse] = await Promise.all([
                    fetch("http://localhost:8081/api/movies/category/ANIME"),
                    fetch("http://localhost:8081/api/tv/category/ANIME")
                ]);

                if (!movieResponse.ok || !tvResponse.ok) {
                    throw new Error("Unable to load anime");
                }

                setAnimeMovies(await movieResponse.json());
                setAnimeSeries(await tvResponse.json());

            } catch (err) {
                console.error("Anime loading error:", err);
            }
        };

        loadAnime();
    }, []);

    // Load Popular Movies and Series
    useEffect(() => {
        const loadContent = async () => {
            try {
                const [movieResponse, tvResponse] = await Promise.all([
                    fetch("http://localhost:8081/api/movies/category/popular"),
                    fetch("http://localhost:8081/api/tv/category/popular")
                ]);

                if (movieResponse.ok) {
    const movies = await movieResponse.json();
    console.log("Movies without posters:",
    movies.filter(movie => !movie.posterPath)
);

    console.table(movies.map(movie => ({
        title: movie.title,
        posterPath: movie.posterPath
    })));

    setPopularMovies(movies);
}

                if (tvResponse.ok) {
                    setPopularSeries(await tvResponse.json());
                }

            } catch (err) {
                console.error("Unable to load popular content:", err);
            }
        };

        loadContent();
    }, []);

    // Load Language Content
    useEffect(() => {
        const loadLanguageContent = async () => {

            if (selectedLanguage === "all") {
                setLanguageResults([]);
                return;
            }

            try {
                let movieData = [];
                let tvData = [];

                if (category === "Anime") {

                    const [movieResponse, tvResponse] = await Promise.all([
                        fetch("http://localhost:8081/api/movies/category/ANIME"),
                        fetch("http://localhost:8081/api/tv/category/ANIME")
                    ]);

                    if (!movieResponse.ok || !tvResponse.ok) {
                        throw new Error("Unable to load anime");
                    }

                    const movies = await movieResponse.json();
                    const series = await tvResponse.json();

                    movieData = movies.filter(
                        item => item.originalLanguage === selectedLanguage
                    );

                    tvData = series.filter(
                        item => item.originalLanguage === selectedLanguage
                    );

                } else {

                    const requests = [];

                    if (category === "All" || category === "Movies") {
                        requests.push(
                            fetch(`http://localhost:8081/api/movies/filter?language=${selectedLanguage}`)
                        );
                    }

                    if (category === "All" || category === "Series") {
                        requests.push(
                            fetch(`http://localhost:8081/api/tv/filter?language=${selectedLanguage}`)
                        );
                    }

                    const responses = await Promise.all(requests);

                    if (responses.some(response => !response.ok)) {
                        throw new Error("Unable to load language content");
                    }

                    let index = 0;

                    if (category === "All" || category === "Movies") {
                        movieData = await responses[index++].json();
                    }

                    if (category === "All" || category === "Series") {
                        tvData = await responses[index].json();
                    }
                }

                const formattedMovies = movieData.map(movie => ({
                    ...movie,
                    type: "Movie"
                }));

                const formattedSeries = tvData.map(tv => ({
                    ...tv,
                    type: "TV Series"
                }));

                setLanguageResults([
                    ...formattedMovies,
                    ...formattedSeries
                ]);

            } catch (err) {
                console.error(err);
                setLanguageResults([]);
            }
        };

        loadLanguageContent();

    }, [selectedLanguage, category]);

    // Search Movies and Series
    const handleSearch = async (e) => {
        e.preventDefault();

        if (!query.trim()) return;

        setLoading(true);
        setError("");

        try {
            let movieResults = [];
            let tvResults = [];

            if (category === "All" || category === "Movies" || category === "Anime") {

                const response = await fetch(
                    `http://localhost:8081/api/movies/search?title=${encodeURIComponent(query)}`
                );

                if (!response.ok) throw new Error("Movie search failed.");

                const movies = await response.json();

                movieResults = movies.map(movie => ({
                    ...movie,
                    displayTitle: movie.title,
                    type: "Movie"
                }));
            }

            if (category === "All" || category === "Series" || category === "Anime") {

                const response = await fetch(
                    `http://localhost:8081/api/tv/search?name=${encodeURIComponent(query)}`
                );

                if (!response.ok) throw new Error("Series search failed.");

                const series = await response.json();

                tvResults = series.map(tv => ({
                    ...tv,
                    displayTitle: tv.name,
                    type: "TV Series"
                }));
            }

            let combined = [...movieResults, ...tvResults];

            if (category === "Anime") {
                combined = combined.filter(item =>
                    item.categories?.includes("ANIME")
                );
            }

            setResults(combined);

        } catch (err) {
            setError(err.message);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    // Movie Card - Same layout as Homepage
    const showPoster = (item) => {

        const isSaved = watchlist.some(
            movie => movie.id === item.id
        );

        const title = item.title || item.name;

        const poster = item.poster ||
            (item.posterPath
                ? `https://image.tmdb.org/t/p/w500${item.posterPath}`
                : "https://placehold.co/300x450?text=No+Poster");

        const openDetails = () => {
            navigate(
                `/details/${item.type === "Movie" ? "movie" : "tv"}/${item.id}`
            );
        };

        const toggleWatchlist = () => {

            if (isSaved) {
                dispatch(removeMovie(item.id));
            } else {
                dispatch(addMovie({
                    ...item,
                    title: title,
                    poster: poster
                }));
            }
        };

        return (
            <div
                className="movie-card"
                key={`${item.type}-${item.id}`}
            >

                <img
                    src={poster}
                    alt={title}
                    className="movie-poster"
                    onClick={openDetails}
                />

                <div className="movie-info">

                    <h3>{title}</h3>

                    <p>
                        {item.year || "Year unavailable"}
                        {"  "}
                        {(item.rating ?? item.voteAverage) != null &&
                            `⭐ ${item.rating ?? item.voteAverage}`}
                    </p>

                    <div className="card-buttons">

                        <button onClick={openDetails}>
                            More Info
                        </button>

                        <button onClick={toggleWatchlist}>
                            {isSaved ? "♥ Saved" : "+ Watchlist"}
                        </button>

                    </div>

                </div>
            </div>
        );
    };

    // Popular Content Filtering
    const visiblePopularMovies =
        category === "All" || category === "Movies" || category === "Anime"
            ? category === "Anime"
                ? popularMovies.filter(movie => movie.originalLanguage === "ja")
                : popularMovies
            : [];

    const visiblePopularSeries =
        category === "All" || category === "Series"
            ? popularSeries
            : [];

    return (
        <div className="ciniflix-search">

            <div className="search-hero">

                <h1>Find Your Next Watch</h1>

                <p>
                    Explore movies, series and anime from around the world.
                </p>

                <form onSubmit={handleSearch} className="search-form">

                    <input
                        type="text"
                        placeholder="Search movies, series, anime..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />

                    <button type="submit">
                        Search
                    </button>

                </form>

            </div>

            <div className="search-categories">

                {categories.map(item => (
                    <button
                        key={item}
                        className={category === item ? "active" : ""}
                        onClick={() => {
                            setCategory(item);
                            setResults([]);
                            setError("");
                        }}
                    >
                        {item}
                    </button>
                ))}

            </div>

            <div className="language-filter">

                <label htmlFor="language">
                    Choose Language:
                </label>

                <select
                    id="language"
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                >
                    <option value="all">All Languages</option>
                    <option value="ta">Tamil</option>
                    <option value="en">English</option>
                    <option value="hi">Hindi</option>
                    <option value="te">Telugu</option>
                    <option value="ml">Malayalam</option>
                    <option value="ko">Korean</option>
                    <option value="ja">Japanese</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                </select>

            </div>

            {loading && (
                <p className="search-message">Searching...</p>
            )}

            {error && (
                <p className="search-message">{error}</p>
            )}

            {query && !loading && !error && (
                <>
                    <h2>Search Results</h2>

                    {results.length > 0 ? (
                        <div className="search-grid">
                            {results.map(showPoster)}
                        </div>
                    ) : (
                        <p className="search-message">
                            No results found.
                        </p>
                    )}
                </>
            )}

            {!query && selectedLanguage !== "all" && (
                <>
                    <h2>
                        {selectedLanguage.toUpperCase()} Movies and Series
                    </h2>

                    {languageResults.length > 0 ? (
                        <div className="search-grid">
                            {languageResults.map(showPoster)}
                        </div>
                    ) : (
                        <p className="search-message">
                            No content available in this language.
                        </p>
                    )}
                </>
            )}

            {!query && selectedLanguage === "all" && (
                <>
                    {category === "Anime" ? (
                        <>
                            <h2>Anime Movies</h2>

                            <div className="search-grid">
                                {animeMovies.map(movie =>
                                    showPoster({ ...movie, type: "Movie" })
                                )}
                            </div>

                            <h2>Anime Series</h2>

                            <div className="search-grid">
                                {animeSeries.map(tv =>
                                    showPoster({ ...tv, type: "TV Series" })
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            {visiblePopularMovies.length > 0 && (
                                <>
                                    <h2>Popular Movies</h2>

                                    <div className="search-grid">
                                        {visiblePopularMovies.map(movie =>
                                            showPoster({ ...movie, type: "Movie" })
                                        )}
                                    </div>
                                </>
                            )}

                            {visiblePopularSeries.length > 0 && (
                                <>
                                    <h2>Popular Series</h2>

                                    <div className="search-grid">
                                        {visiblePopularSeries.map(tv =>
                                            showPoster({ ...tv, type: "TV Series" })
                                        )}
                                    </div>
                                </>
                            )}
                        </>
                    )}
                </>
            )}

        </div>
    );
};

export default Search;

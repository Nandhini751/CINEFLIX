
import React, { useState } from "react";
import "./Explore.css";

const Explore = () => {
    const [type, setType] = useState("movies");
    const [genre, setGenre] = useState("");
    const [language, setLanguage] = useState("");
    const [country, setCountry] = useState("");
    const [year, setYear] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState("");

    const handleFilter = async () => {
        setLoading(true);
        setError("");
        setSearched(true);

        const params = new URLSearchParams();

        if (genre) params.append("genre", genre);
        if (language) params.append("language", language);
        if (country) params.append("country", country);
        if (year) params.append("year", year);

        const url = `http://localhost:8081/api/${type}/filter?${params.toString()}`;

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to fetch content.");
            }

            const data = await response.json();
            setResults(data);

        } catch (err) {
            setError(err.message);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    const resetFilters = () => {
        setGenre("");
        setLanguage("");
        setCountry("");
        setYear("");
        setResults([]);
        setSearched(false);
        setError("");
    };

    return (
        <div className="explore-page">

            <h1>Explore CINIFLIX</h1>
            <p className="explore-subtitle">
                Discover movies and TV series.
            </p>

            <div className="explore-tabs">
                <button
                    onClick={() => {
                        setType("movies");
                        resetFilters();
                    }}
                >
                    Movies
                </button>

                <button
                    onClick={() => {
                        setType("tv");
                        resetFilters();
                    }}
                >
                    TV Series
                </button>
            </div>

            <div className="explore-filters">

                <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                    <option value="">All Genres</option>
                    <option value="Action">Action</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Drama">Drama</option>
                    <option value="Horror">Horror</option>
                    <option value="Romance">Romance</option>
                    <option value="Thriller">Thriller</option>
                </select>

                <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                    <option value="">All Languages</option>
                    <option value="ta">Tamil</option>
                    <option value="en">English</option>
                    <option value="hi">Hindi</option>
                    <option value="ko">Korean</option>
                    <option value="ja">Japanese</option>
                </select>

                <select value={country} onChange={(e) => setCountry(e.target.value)}>
                    <option value="">All Countries</option>
                    <option value="IN">India</option>
                    <option value="US">United States</option>
                    <option value="KR">South Korea</option>
                    <option value="JP">Japan</option>
                </select>

                <input
                    type="number"
                    placeholder="Release year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                />

                <button onClick={handleFilter}>Apply Filters</button>
                <button onClick={resetFilters}>Reset</button>

            </div>

            {loading && <p className="explore-message">Loading content...</p>}
            {error && <p className="explore-message">{error}</p>}

            {searched && !loading && !error && results.length === 0 && (
                <p className="explore-message">No matching content found.</p>
            )}

            <div className="explore-results">

                {results.map((item) => {
                    const title = type === "movies" ? item.title : item.name;

                    const date = type === "movies"
                        ? item.releaseDate
                        : item.firstAirDate;

                    return (
                        <div key={item.id} className="explore-card">

                            <img
                                src={
                                    item.posterPath
                                        ? `https://image.tmdb.org/t/p/w500${item.posterPath}`
                                        : "https://placehold.co/300x450?text=No+Poster"
                                }
                                alt={title}
                            />

                            <h3>{title}</h3>

                            <p>
                                {date ? date.substring(0, 4) : "Year unavailable"}
                            </p>

                            <p>⭐ {item.voteAverage}</p>

                        </div>
                    );
                })}

            </div>

        </div>
    );
};

export default Explore;

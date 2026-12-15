
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Mood.css";

const moods = [
    {
        name: "Happy",
        genre: "Comedy",
        description: "Feel-good stories",
        image: "/moods/happy.jpg"
    },
    {
        name: "Romantic",
        genre: "Romance",
        description: "Stories of love",
        image: "/moods/romantic.jpg"
    },
    {
        name: "Thrilled",
        genre: "Thriller",
        description: "Suspense and mystery",
        image: "/moods/thrilled.jpg"
    },
    {
        name: "Relaxed",
        genre: "Drama",
        description: "Sit back and unwind",
        image: "/moods/relaxed.jpg"
    },
    {
        name: "Emotional",
        genre: "Drama",
        description: "Stories that touch your heart",
        image: "/moods/emotional.jpg"
    },
    {
        name: "Adventurous",
        genre: "Adventure",
        description: "Explore new worlds",
        image: "/moods/adventurous.jpg"
    }
];

const languages = [
    { name: "Tamil", code: "ta" },
    { name: "English", code: "en" },
    { name: "Telugu", code: "te" },
    { name: "Malayalam", code: "ml" },
    { name: "Hindi", code: "hi" }
];

function Mood() {
    const [selectedMood, setSelectedMood] = useState(null);
    const [selectedLanguage, setSelectedLanguage] = useState(null);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    // Find movies and TV shows based on mood and language
    const findMovies = async () => {
        if (!selectedMood || !selectedLanguage) return;

        setLoading(true);
        setError("");
        setSearched(true);
        setResults([]);

        try {
            const genre = encodeURIComponent(selectedMood.genre);
            const language = encodeURIComponent(selectedLanguage);

            const [movieResponse, tvResponse] = await Promise.all([
                fetch(
                    `http://localhost:8081/api/movies/filter?genre=${genre}&language=${language}`
                ),
                fetch(
                    `http://localhost:8081/api/tv/filter?genre=${genre}&language=${language}`
                )
            ]);

            if (!movieResponse.ok || !tvResponse.ok) {
                throw new Error("Unable to load recommendations.");
            }

            const movies = await movieResponse.json();
            const shows = await tvResponse.json();

            const combinedResults = [
                ...movies.map(item => ({
                    ...item,
                    mediaType: "movie"
                })),
                ...shows.map(item => ({
                    ...item,
                    mediaType: "tv"
                }))
            ];

            setResults(combinedResults);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Reset mood and language selection
    const changeMood = () => {
        setSelectedMood(null);
        setSelectedLanguage(null);
        setResults([]);
        setSearched(false);
        setError("");
    };

    return (
        <div className="mood-page">

            <div className="mood-layout">

                {/* LEFT CINEMA DECORATION */}
                <aside className="cinema-decoration">
                    <img
                        src="/images/cinema.png"
                        alt="CINIFLIX cinema decoration"
                    />

                    <div className="cinema-caption">
                        <span>YOUR CINEMA</span>
                        <h2>Every mood has a story.</h2>
                        <p>Find the perfect movie for the moment.</p>
                    </div>
                </aside>

                {/* RIGHT MOOD CONTENT */}
                <main className="mood-main">

                    <header className="mood-header">
                        <span className="mood-eyebrow">
                            CINIFLIX SPECIAL
                        </span>

                        <h1>
                            What's your <span>mood</span> today?
                        </h1>

                        <p>
                            Choose your mood. Discover your next favourite watch.
                        </p>
                    </header>

                    {/* MOOD SELECTION */}
                    <div className="mood-grid">
                        {moods.map((mood) => (
                            <button
                                type="button"
                                key={mood.name}
                                className={`mood-card ${
                                    selectedMood?.name === mood.name
                                        ? "selected"
                                        : ""
                                }`}
                                style={{
                                    backgroundImage: `url("${mood.image}")`
                                }}
                                onClick={() => {
                                    setSelectedMood(mood);
                                    setSelectedLanguage(null);
                                    setResults([]);
                                    setSearched(false);
                                    setError("");
                                }}
                                aria-pressed={selectedMood?.name === mood.name}
                            >
                                <span className="mood-emoji">
                                    {mood.emoji}
                                </span>

                                <span className="mood-card-content">
                                    <span className="mood-name">
                                        {mood.name}
                                    </span>

                                    <span className="mood-description">
                                        {mood.description}
                                    </span>
                                </span>

                                <span className="mood-select-indicator">
                                    {selectedMood?.name === mood.name
                                        ? "✓"
                                        : "+"}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* LANGUAGE SELECTION */}
                    {selectedMood && (
                        <section className="language-selection">

                            <h2>Choose your language</h2>

                            <p>
                                You selected {selectedMood.name}.
                                Which language would you prefer?
                            </p>

                            <div className="language-options">
                                {languages.map((language) => (
                                    <button
                                        type="button"
                                        key={language.code}
                                        className={`language-btn ${
                                            selectedLanguage === language.code
                                                ? "selected"
                                                : ""
                                        }`}
                                        onClick={() => {
                                            setSelectedLanguage(language.code);
                                            setResults([]);
                                            setSearched(false);
                                            setError("");
                                        }}
                                        aria-pressed={
                                            selectedLanguage === language.code
                                        }
                                    >
                                        {language.name}

                                        {selectedLanguage === language.code && (
                                            <span> ✓</span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* ACTION BUTTONS */}
                    <div className="mood-actions">
                        <button
                            type="button"
                            className="find-movies-btn"
                            onClick={findMovies}
                            disabled={
                                !selectedMood ||
                                !selectedLanguage ||
                                loading
                            }
                        >
                            {loading
                                ? "Finding your picks..."
                                : "Find My Movies →"}
                        </button>

                        {selectedMood && (
                            <button
                                type="button"
                                className="change-mood-btn"
                                onClick={changeMood}
                            >
                                Change Mood
                            </button>
                        )}
                    </div>

                    {/* LOADING MESSAGE */}
                    {loading && (
                        <p className="mood-message">
                            Finding something special for you...
                        </p>
                    )}

                    {/* ERROR MESSAGE */}
                    {error && (
                        <p className="mood-message mood-error">
                            {error}
                        </p>
                    )}

                    {/* RECOMMENDATION RESULTS */}
                    {searched && !loading && !error && (
                        <section className="mood-results">

                            <div className="mood-results-heading">
                                <div>
                                    <span className="mood-eyebrow">
                                        PICKED FOR YOUR MOOD
                                    </span>

                                    <h2>
                                        {selectedMood.name} {selectedLanguage.toUpperCase()} Picks
                                    </h2>
                                </div>

                                <span className="mood-result-count">
                                    {results.length} results
                                </span>
                            </div>

                            {results.length === 0 ? (
                                <p className="mood-message">
                                    No matching content found.
                                </p>
                            ) : (
                                <div className="mood-poster-grid">
                                    {results.map((item) => {
                                        const title =
                                            item.mediaType === "movie"
                                                ? item.title
                                                : item.name;

                                        const date =
                                            item.mediaType === "movie"
                                                ? item.releaseDate
                                                : item.firstAirDate;

                                        return (
                                            <button
                                                type="button"
                                                className="mood-poster-card"
                                                key={`${item.mediaType}-${item.id}`}
                                                onClick={() =>
                                                    navigate(
                                                        `/details/${item.mediaType}/${item.id}`
                                                    )
                                                }
                                            >
                                                <img
                                                    src={
                                                        item.posterPath
                                                            ? `https://image.tmdb.org/t/p/w500${item.posterPath}`
                                                            : "https://placehold.co/300x450?text=No+Poster"
                                                    }
                                                    alt={title || "Movie poster"}
                                                />

                                                <h3>{title}</h3>

                                                <p>
                                                    {date
                                                        ? date.substring(0, 4)
                                                        : "Year unavailable"}
                                                    {" · "}
                                                    {item.mediaType === "movie"
                                                        ? "Movie"
                                                        : "TV Show"}
                                                </p>

                                                <p>
                                                    ⭐ {item.voteAverage}
                                                </p>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </section>
                    )}

                </main>
            </div>
        </div>
    );
}

export default Mood;

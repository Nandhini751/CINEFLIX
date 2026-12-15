
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Movie.css";

function Movies() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:8081/api/movies")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Unable to load movies");
                }
                return response.json();
            })
            .then(data => {
                setMovies(data);
            })
            .catch(err => {
                setError(err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p className="movies-message">Loading movies...</p>;
    }

    if (error) {
        return <p className="movies-message">{error}</p>;
    }

    return (
        <div className="movies-page">

            <h1>All Movies</h1>
            <p className="movies-subtitle">
                Explore your favourite movies on CINIFLIX.
            </p>

            {movies.length === 0 ? (
                <p className="movies-message">No movies available.</p>
            ) : (
                <div className="movies-grid">

                    {movies.map(movie => (
                        <div
                            className="movies-card"
                            key={movie.id}
                            onClick={() =>
                                navigate(`/details/movie/${movie.id}`)
                            }
                        >
                            <img
                                src={
                                    movie.posterPath
                                        ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
                                        : "https://placehold.co/300x450?text=No+Poster"
                                }
                                alt={movie.title}
                            />

                            <h3>{movie.title}</h3>

                            <p>
                                {movie.releaseDate
                                    ? movie.releaseDate.substring(0, 4)
                                    : "Year unavailable"}
                            </p>

                            <p>⭐ {movie.voteAverage}</p>
                            <p>{movie.originCountry || "Country unavailable"}</p>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Movies;

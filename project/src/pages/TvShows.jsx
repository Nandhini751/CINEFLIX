
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TVShows.css";

function TVShows() {
    const [shows, setShows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:8081/api/tv")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Unable to load TV shows");
                }
                return response.json();
            })
            .then(data => setShows(data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p className="tv-message">Loading TV Shows...</p>;
    if (error) return <p className="tv-message">{error}</p>;

    return (
        <div className="tv-page">
            <h1>TV Shows</h1>
            <p className="tv-subtitle">
                Explore your favourite TV series on CINIFLIX.
            </p>

            {shows.length === 0 ? (
                <p className="tv-message">No TV shows available.</p>
            ) : (
                <div className="tv-grid">
                    {shows.map(show => (
                        <div
                            className="tv-card"
                            key={show.id}
                            onClick={() =>
                                navigate(`/details/tv/${show.id}`)
                            }
                        >
                            <img
                                src={
                                    show.posterPath
                                        ? `https://image.tmdb.org/t/p/w500${show.posterPath}`
                                        : "https://placehold.co/300x450?text=No+Poster"
                                }
                                alt={show.name}
                            />

                            <h3>{show.name}</h3>

                            <p>
                                {show.firstAirDate
                                    ? show.firstAirDate.substring(0, 4)
                                    : "Year unavailable"}
                            </p>

                            <p>⭐ {show.voteAverage}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TVShows;

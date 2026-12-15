
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Anime.css";

function Anime() {
    const [anime, setAnime] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const fetchAnime = async () => {
            try {
                const [movieResponse, tvResponse] = await Promise.all([
                    fetch("http://localhost:8081/api/movies/category/ANIME"),
                    fetch("http://localhost:8081/api/tv/category/ANIME")
                ]);

                if (!movieResponse.ok || !tvResponse.ok) {
                    throw new Error("Unable to load anime");
                }

                const movies = await movieResponse.json();
                const tvSeries = await tvResponse.json();

                const movieData = movies.map(movie => ({
                    ...movie,
                    type: "movie",
                    displayTitle: movie.title,
                    displayDate: movie.releaseDate
                }));

                const tvData = tvSeries.map(show => ({
                    ...show,
                    type: "tv",
                    displayTitle: show.name,
                    displayDate: show.firstAirDate
                }));

                setAnime([...movieData, ...tvData]);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAnime();
    }, []);

    if (loading) return <p className="anime-message">Loading Anime...</p>;
    if (error) return <p className="anime-message">{error}</p>;

    return (
        <div className="anime-page">
            <h1>Anime Collection</h1>
    

            <p className="anime-subtitle">
                Discover Japanese anime on CINIFLIX.
            </p>

            {anime.length === 0 ? (
                <p className="anime-message">No anime available.</p>
            ) : (
                <div className="anime-grid">
                    {anime.map(item => (
                        <div
                            className="anime-card"
                            key={`${item.type}-${item.id}`}
                            onClick={() =>
                                navigate(`/details/${item.type}/${item.id}`)
                            }
                        >
                            <img
                                src={
                                    item.posterPath
                                        ? `https://image.tmdb.org/t/p/w500${item.posterPath}`
                                        : "https://placehold.co/300x450?text=No+Poster"
                                }
                                alt={item.displayTitle}
                            />

                            <h3>{item.displayTitle}</h3>

                            <p>
                                {item.displayDate
                                    ? item.displayDate.substring(0, 4)
                                    : "Year unavailable"}
                            </p>

                            <p>⭐ {item.voteAverage}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Anime;

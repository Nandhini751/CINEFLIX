
import { useEffect, useState } from 'react';
import './SeasonsEpisodes.css';

function SeasonsEpisodes({ seriesId }) {

    const [seasons, setSeasons] = useState([]);
    const [selectedSeason, setSelectedSeason] = useState('');
    const [episodes, setEpisodes] = useState([]);
    const [loadingSeasons, setLoadingSeasons] = useState(true);
    const [loadingEpisodes, setLoadingEpisodes] = useState(false);
    const [error, setError] = useState('');
    const [seriesPoster, setSeriesPoster] = useState('');

    // LOAD AVAILABLE SEASONS
    useEffect(() => {

        fetch(`http://localhost:8081/api/tv/${seriesId}/seasons`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Unable to load seasons');
                }
                return response.json();
            })
            .then(data => {
                setSeasons(data || []);

                if (data && data.length > 0) {
                    setSelectedSeason(String(data[0].season_number));
                }
            })
            .catch(error => setError(error.message))
            .finally(() => setLoadingSeasons(false));

    }, [seriesId]);

    // LOAD SERIES POSTER
    useEffect(() => {

        fetch(`http://localhost:8081/api/tv/${seriesId}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Unable to load series poster');
                }
                return response.json();
            })
            .then(data => {
                setSeriesPoster(data.posterPath || '');
            })
            .catch(error => console.log(error.message));

    }, [seriesId]);

    // LOAD EPISODES WHEN SEASON CHANGES
    useEffect(() => {

        if (selectedSeason === '') return;

        setLoadingEpisodes(true);
        setEpisodes([]);
        setError('');

        fetch(
            `http://localhost:8081/api/tv/${seriesId}/season/${selectedSeason}`
        )
            .then(response => {
                if (!response.ok) {
                    throw new Error('Unable to load episodes');
                }
                return response.json();
            })
            .then(data => {
                console.log(data.episodes.map(ep => ep.still_path));
                setEpisodes(data.episodes || []);
            })
            .catch(error => setError(error.message))
            .finally(() => setLoadingEpisodes(false));

    }, [seriesId, selectedSeason]);

    if (loadingSeasons) {
        return <p className="episode-message">Loading seasons...</p>;
    }

    if (error && seasons.length === 0) {
        return <p className="episode-message">{error}</p>;
    }

    if (seasons.length === 0) {
        return <p className="episode-message">No seasons available.</p>;
    }

    return (
        <section className="seasons-section">

            <h2>Seasons & Episodes</h2>

            <div className="season-selector">

                <label htmlFor="season-select">
                    Select Season:
                </label>

                <select
                    id="season-select"
                    value={selectedSeason}
                    onChange={(e) => setSelectedSeason(e.target.value)}
                >
                    {seasons.map(season => (
                        <option
                            key={season.id}
                            value={season.season_number}
                        >
                            {season.name}
                        </option>
                    ))}
                </select>

            </div>

            {error && (
                <p className="episode-message">{error}</p>
            )}

            {loadingEpisodes ? (
                <p className="episode-message">Loading episodes...</p>
            ) : (

                <div className="episode-list">

                    {episodes.length > 0 ? (

                        episodes.map(episode => (

                            <div
                                className="episode-card"
                                key={episode.id}
                            >

                                <img
                                    src={
                                        seriesPoster
                                            ? `https://image.tmdb.org/t/p/w500${seriesPoster}`
                                            : 'https://placehold.co/500x280?text=No+Image'
                                    }
                                    alt={episode.name}
                                />

                                <div className="episode-info">

                                    <h3>
                                        Episode {episode.episode_number}: {episode.name}
                                    </h3>

                                    <p>
                                        Air Date: {episode.air_date || 'Not available'}
                                    </p>

                                    <p>
                                        {episode.overview || 'No description available.'}
                                    </p>

                                    <p>
                                        Runtime: {episode.runtime
                                            ? `${episode.runtime} minutes`
                                            : 'Not available'}
                                    </p>

                                </div>

                            </div>

                        ))

                    ) : (
                        <p className="episode-message">
                            No episodes available for this season.
                        </p>
                    )}

                </div>
            )}

        </section>
    );
}

export default SeasonsEpisodes;

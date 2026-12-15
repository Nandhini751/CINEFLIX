
import { useState } from "react";
import "./AvailableTime.css";

const languages = [
  { name: "Tamil", code: "ta" },
  { name: "English", code: "en" },
  { name: "Telugu", code: "te" },
  { name: "Malayalam", code: "ml" },
  { name: "Hindi", code: "hi" }
];

function AvailableTime() {
  const [minutes, setMinutes] = useState(60);
  const [type, setType] = useState("ALL");
  const [selectedLanguage, setSelectedLanguage] = useState("ta");

  const [movies, setMovies] = useState([]);
  const [tvSeries, setTvSeries] = useState([]);
  const [animeMovies, setAnimeMovies] = useState([]);
  const [animeTvSeries, setAnimeTvSeries] = useState([]);

  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const findRecommendations = async () => {
    if (!selectedLanguage) return;

    setLoading(true);
    setSearched(true);

    try {
      const response = await fetch(
        `http://localhost:8081/api/available-time?minutes=${minutes}&type=${type}&language=${selectedLanguage}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch recommendations");
      }

      const data = await response.json();

      setMovies(data.movies || []);
      setTvSeries(data.tvSeries || []);
      setAnimeMovies(data.animeMovies || []);
      setAnimeTvSeries(data.animeTvSeries || []);

    } catch (error) {
      console.error(error);
      alert("Unable to load recommendations. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const renderCards = (items, isTV = false) => {
    if (items.length === 0) {
      return <p className="time-empty">No recommendations found.</p>;
    }

    return (
      <div className="time-grid">
        {items.map((item) => (
          <div className="time-card" key={item.id}>
            <img
              src={
                item.posterPath
                  ? `https://image.tmdb.org/t/p/w500${item.posterPath}`
                  : "https://placehold.co/300x450?text=No+Poster"
              }
              alt={isTV ? item.name : item.title}
            />

            <div className="time-card-info">
              <h3>{isTV ? item.name : item.title}</h3>

              <p>
                {isTV ? item.episodeRuntime : item.runtime} minutes
              </p>

              <p>⭐ {item.voteAverage?.toFixed(1) || "N/A"}</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="available-time-page">

      <div className="time-heading">
        <h1>Available Time</h1>
        <p>Find something great to watch, whatever time you have.</p>
      </div>

      <div className="time-controls">

        <h2>How much time do you have?</h2>

        <div className="time-options">
          {[30, 60, 90, 120].map((value) => (
            <button
              key={value}
              className={minutes === value ? "selected" : ""}
              onClick={() => setMinutes(value)}
            >
              {value} <span>MIN</span>
            </button>
          ))}
        </div>

        <h2>Choose your content</h2>

        <div className="content-options">
          {[
            { label: "Movies", value: "MOVIES" },
            { label: "TV Episodes", value: "TV" },
            { label: "Anime", value: "ANIME" },
            { label: "All", value: "ALL" }
          ].map((option) => (
            <button
              key={option.value}
              className={type === option.value ? "selected" : ""}
              onClick={() => setType(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <h2>Choose your language</h2>

        <div className="language-options">
          {languages.map((language) => (
            <button
              key={language.code}
              className={
                selectedLanguage === language.code ? "selected" : ""
              }
              onClick={() => setSelectedLanguage(language.code)}
            >
              {language.name}
            </button>
          ))}
        </div>

        {type === "ANIME" && (
          <p className="anime-note">
            Anime recommendations currently show Japanese-original content.
          </p>
        )}

        <button
          className="find-button"
          onClick={findRecommendations}
          disabled={loading}
        >
          {loading ? "Finding..." : "Find Something to Watch"}
        </button>

      </div>

      {searched && !loading && (
        <div className="time-results">

          {(type === "MOVIES" || type === "ALL") && (
            <>
              <h2>Movies under {minutes} minutes</h2>
              {renderCards(movies)}
            </>
          )}

          {(type === "TV" || type === "ALL") && (
            <>
              <h2>TV Episodes under {minutes} minutes</h2>
              {renderCards(tvSeries, true)}
            </>
          )}

          {type === "ANIME" && (
            <>
              <h2>Anime Movies under {minutes} minutes</h2>
              {renderCards(animeMovies)}

              <h2>Anime TV Episodes under {minutes} minutes</h2>
              {renderCards(animeTvSeries, true)}
            </>
          )}

        </div>
      )}

    </div>
  );
}

export default AvailableTime;

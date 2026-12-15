
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './History.css';

function History() {
    const [history, setHistory] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const savedHistory = JSON.parse(
            localStorage.getItem('viewingHistory') || '[]'
        );

        setHistory(savedHistory);
    }, []);

    const clearHistory = () => {
        localStorage.removeItem('viewingHistory');
        setHistory([]);
    };

    return (
        <div className="history-page">
            <div className="history-header">
               <center>
                <h3>VIEWING HISTORY</h3>
                </center> 

                {history.length > 0 && (
                    <button onClick={clearHistory}>
                        Clear History
                    </button>
                )}
            </div>

            {history.length === 0 ? (
                <p className="empty-history">
                    You haven't watched anything yet.
                </p>
            ) : (
                <div className="history-grid">
                    {history.map((item, index) => (
                        <div
                            className="history-card"
                            key={`${item.type}-${item.id}`}
                            onClick={() =>
                                navigate(`/details/${item.type}/${item.id}`)
                            }
                        >
                            <img
                                src={
                                    item.posterPath
                                        ? `https://image.tmdb.org/t/p/w300${item.posterPath}`
                                        : 'https://placehold.co/300x450?text=No+Poster'
                                }
                                alt={item.title}
                            />

                            <h3>{item.title}</h3>

                            <p>
                                {item.type === 'movie'
                                    ? 'Movie'
                                    : 'TV Series'}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default History;


import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

import Details from './pages/Details';
import Search from "./components/Search";
import Hero from './components/Hero';
import MovieSection from './components/MovieSection';
import Watchlist from './pages/Watchlist';
import Explore from "./components/Explore";
import History from './pages/History';
import Admin from './pages/Admin';
import Sidebar from './components/Sidebar';
import Movies from './pages/Movie';
import TVShows from './pages/TvShows';
import Anime from './pages/Anime';
import Login from './pages/Login';
import Mood from "./pages/Mood";
import AvailableTime from './pages/AvailableTime';
import Signup from "./pages/Signup";
import ProtectedRoute from "./routes/ProtectedRoute";
import Profile from './pages/Profile';

import './App.css';


function Home() {

    const navigate = useNavigate();

    // Get logged-in user information
    const [loggedInUser, setLoggedInUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("loggedInUser"));
        } catch {
            return null;
        }
    });

    // Profile dropdown visibility
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    // Logout function
    const handleLogout = () => {

        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {
            localStorage.removeItem("loggedInUser");
            setLoggedInUser(null);
            navigate("/login");
        }
    };


    // Movie and TV sections
    const [sections, setSections] = useState({
        popularMovies: [],
        trendingMovies: [],
        topRatedMovies: [],
        popularTV: [],
        trendingTV: [],
        topRatedTV: []
    });

    const [loading, setLoading] = useState(true);


    // Fetch catalogue data
    useEffect(() => {

        const urls = [
            'http://localhost:8081/api/movies/category/POPULAR',
            'http://localhost:8081/api/movies/category/TRENDING',
            'http://localhost:8081/api/movies/category/TOP_RATED',
            'http://localhost:8081/api/tv/category/POPULAR',
            'http://localhost:8081/api/tv/category/TRENDING',
            'http://localhost:8081/api/tv/category/TOP_RATED'
        ];

        Promise.all(
            urls.map(url =>
                fetch(url).then(response => {
                    if (!response.ok) {
                        throw new Error('Failed to fetch category');
                    }
                    return response.json();
                })
            )
        )
        .then(([
            popularMovies,
            trendingMovies,
            topRatedMovies,
            popularTV,
            trendingTV,
            topRatedTV
        ]) => {

            const formatMovies = (data, isTV = false) =>
                data.map(item => ({
                    id: item.id,
                    title: isTV ? item.name : item.title,

                    poster: item.posterPath
                        ? `https://image.tmdb.org/t/p/w500${item.posterPath}`
                        : 'https://placehold.co/300x450?text=No+Poster',

                    year: (isTV ? item.firstAirDate : item.releaseDate)
                        ? (isTV ? item.firstAirDate : item.releaseDate).substring(0, 4)
                        : '',

                    rating: item.voteAverage,
                    genre: item.genres,
                    overview: item.overview
                }));

            setSections({
                popularMovies: formatMovies(popularMovies),
                trendingMovies: formatMovies(trendingMovies),
                topRatedMovies: formatMovies(topRatedMovies),

                popularTV: formatMovies(popularTV, true),
                trendingTV: formatMovies(trendingTV, true),
                topRatedTV: formatMovies(topRatedTV, true)
            });

        })
        .catch(error => console.error(error))
        .finally(() => setLoading(false));

    }, []);


    // Find Avatar using its local database ID
    const avatarMovie = [
        ...sections.popularMovies,
        ...sections.trendingMovies,
        ...sections.topRatedMovies
    ].find(movie => movie.title?.toLowerCase() === 'avatar');
   console.table(sections.popularMovies.map(movie => ({
    id: movie.id,
    title: movie.title
})));


    if (loading) {
        return <p>Loading CINIFLIX...</p>;
    }


    return (
        <>

            {/* Home topbar with profile */}
            <div className="home-topbar">

                {loggedInUser && (

                    <div className="profile-container">

                        <button
                            className="profile-btn"
                            onClick={() =>
                                setShowProfileMenu(!showProfileMenu)
                            }
                        >

                            <div className="profile-icon">
                                <span>👤</span>
                            </div>

                            <span>{loggedInUser.name}</span>

                            <span>⌄</span>

                        </button>


                        {showProfileMenu && (
                            <div className="profile-dropdown">

                                <h3>{loggedInUser.name}</h3>

                                <p>{loggedInUser.email}</p>

                                <hr />

                                <button onClick={handleLogout}>
                                    Logout
                                </button>

                            </div>
                        )}

                    </div>

                )}

            </div>


            {/* Hero section */}
            <Hero movieId={98} />


            {/* Movie sections */}
            <MovieSection
                title="Popular Movies"
                movies={sections.popularMovies}
                mediaType="movie"
            />

            <MovieSection
                title="Trending Movies"
                movies={sections.trendingMovies}
                mediaType="movie"
            />

            <MovieSection
                title="Top Rated Movies"
                movies={sections.topRatedMovies}
                mediaType="movie"
            />

            <MovieSection
                title="Popular TV Series"
                movies={sections.popularTV}
                mediaType="tv"
            />

            <MovieSection
                title="Trending TV Series"
                movies={sections.trendingTV}
                mediaType="tv"
            />

            <MovieSection
                title="Top Rated TV Series"
                movies={sections.topRatedTV}
                mediaType="tv"
            />

        </>
    );
}



function App() {

    const location = useLocation();

   const hideSidebar =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/signup";


    return (

        <div className="app-layout">

            {!hideSidebar && <Sidebar />}

            <main className={hideSidebar ? "public-content" : "main-content"}>

                <Routes>

                  {/* Public routes */}
<Route path="/" element={<Login />} />

<Route path="/login" element={<Login />} />

<Route path="/signup" element={<Signup />} />


                    {/* Protected routes */}
                    <Route element={<ProtectedRoute />}>
<Route path="/home" element={<Home />} />

                        <Route path="/watchlist" element={<Watchlist />} />

                        <Route path="/movies" element={<Movies />} />

                        <Route path="/search" element={<Search />} />

                        <Route path="/explore" element={<Explore />} />

                        <Route path="/details/:type/:id" element={<Details />} />

                        <Route path="/history" element={<History />} />

                        <Route path="/admin" element={<Admin />} />

                        <Route path="/series" element={<TVShows />} />

                        <Route path="/anime" element={<Anime />} />

                        <Route path="/mood" element={<Mood />} />

                        <Route path="/time-based" element={<AvailableTime />} />

                        <Route path="/profile" element={<Profile />} />

                    </Route>

                </Routes>

            </main>

        </div>

    );
}


export default App;

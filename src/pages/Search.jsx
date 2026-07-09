import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSearchMovies } from "../services/api";
import "./Search.css"
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import Footer from "../components/Footer";
import Loading from "../components/Loading";
function Search() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function loadMovies() {
            if (!query) return;
            setLoading(true);
            const moviesData = await getSearchMovies(query);
            setMovies(moviesData);
            setLoading(false);
        }
        loadMovies();
    }, [query])
    if (loading) {
        return (
            <>
                <Navbar />
                <Loading />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="search-page">

                <h2 className="search-title">
                    Search Results for "{query}"
                </h2>

                {movies.length === 0 ? (
                    <div className="no-results">
                        <i className="fa-solid fa-film"></i>
                        <h2>No Movies Found</h2>
                        <p>
                            We couldn't find any movies matching
                            <strong> "{query}"</strong>.
                        </p>
                        <p>Try searching with another keyword.</p>
                    </div>
                ) : (
                    <div className="movie-grid">
                        {movies.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                            />
                        ))}
                    </div>
                )}


            </div>


            <Footer />

        </>
    );
}

export default Search;
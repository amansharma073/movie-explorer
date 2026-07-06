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

                    <div className="movie-grid">
                        {movies.length == 0 ? (
                            <p>No movies found</p>
                        )
                            : movies.map((movie) => (
                                <MovieCard
                                    key={movie.id}
                                    movie={movie}
                                />
                            ))}
                    </div>

                
            </div>


            <Footer />

        </>
    );
}

export default Search;
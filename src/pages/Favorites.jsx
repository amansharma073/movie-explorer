import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import toast from "react-hot-toast";
import "./Search.css";
function Favorites() {
    const [favorites, setFavorites] = useState([]);
    function removeFromFavorites(id) {
        const updatedFavorites = favorites.filter(
            (movie) => movie.id !== id
        );

        localStorage.setItem(
            "favorites",
            JSON.stringify(updatedFavorites)
        );

        setFavorites(updatedFavorites);
        toast.success("Removed from Favorites!");
    }

    useEffect(() => {
        const storedFavorites =
            JSON.parse(localStorage.getItem("favorites")) || [];

        setFavorites(storedFavorites);
    }, []);
    return (
        <>
            <Navbar />

            <div className="search-page">

                <h2 className="search-title">
                    ❤️ My Favorites
                </h2>

                <div className="movie-grid">
                    {favorites.length === 0 ? (
                        <p>No favorite movies yet.</p>
                    ) : (
                        favorites.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                showRemoveButton={true}
                                onRemove={removeFromFavorites}
                            />
                        ))
                    )}
                </div>

            </div>

            <Footer />
        </>
    )
}

export default Favorites;
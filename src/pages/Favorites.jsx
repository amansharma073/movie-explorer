import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Error from "../components/Error";
import toast from "react-hot-toast";
import "./Search.css";
import "./Favorites.css";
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


                {favorites.length === 0 ? (
                    <div className="empty-favorites">
                        <i className="fa-solid fa-heart-crack"></i>
                        <h2>No Favorite Movies Yet</h2>
                        <p>Add movies to your favorites to see them here.</p>
                    </div>
                ) : (
                    <div className="movie-grid">
                        {favorites.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                showRemoveButton={true}
                                onRemove={removeFromFavorites}
                            />
                        ))}
                    </div>
                )}

            </div>

            <Footer />
        </>
    )
}

export default Favorites;
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails, getSimilarMovies, getMoviesCredits } from "../services/api";
import toast from "react-hot-toast";
import MovieCard from "../components/MovieCard";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./MovieDetails.css";
import Loading from "../components/TempLoading";
import Error from "../components/Error";


function MovieDetails() {
    const [movie, setMovie] = useState(null);
    const [similarMovies, setSimilarMovies] = useState([]);
    const [cast, setCast] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [isFavorite, setIsFavorite] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams();
    function addToFavorites() {
        const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
        const alreadyExists = storedFavorites.some(
            (favorite) => favorite.id === movie.id
        );
        if (alreadyExists) {
            toast("Already in Favorites!");
            return;
        }

        const updatedFavorites = [
            movie,
            ...storedFavorites

        ];
        localStorage.setItem(
            "favorites",
            JSON.stringify(updatedFavorites)
        );
        setIsFavorite(true);
        toast.success("Added to Favorites!");

    }



    useEffect(() => {
        async function loadMovies() {
            if (!id) return;
            try {
                setLoading(true);
                const movieData = await getMovieDetails(id);
                setMovie(movieData);
                const storedFavorites =
                    JSON.parse(localStorage.getItem("favorites")) || [];

                const alreadyExists = storedFavorites.some(
                    (favorite) => favorite.id === movieData.id
                );

                setIsFavorite(alreadyExists);

                const similarMoviesData = await getSimilarMovies(id);
                setSimilarMovies(similarMoviesData);

                const creditsData = await getMoviesCredits(id);
                setCast(creditsData);
                setError("");
            } catch (err) {
                console.log(err);
                setError("Failed to load movies details.");

            } finally {
                setLoading(false);
            }



        }
        loadMovies();
    }, [id])



    if (loading) {
        return (
            <>
                <Navbar />
                <Loading />
            </>
        );
    }
    if (error) {
        return (
            <>
                <Navbar />
                <Error message={error} />
                <Footer />
            </>
        )
    }
    const hours = Math.floor(movie.runtime / 60);
    const minutes = movie.runtime % 60;
    return (
        <>
            <Navbar />
            <div className="movie-details-page"

            >

                <button className="back-btn"
                    onClick={() => navigate(-1)}
                >
                    <i className="fa-solid fa-arrow-left"></i> Back
                </button>

                <div className="movie-details-container">

                    <div className="poster-section">
                        <img
                            src={
                                movie.poster_path
                                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                    : "/No_image_poster_(cropped).png"
                            }
                            alt={movie.title}
                        />
                    </div>

                    <div className="details-section">

                        <h1>{movie.title}</h1>

                        <div className="movie-meta">

                            <span>
                                <i className="fa-solid fa-star"></i>
                                {movie.vote_average.toFixed(1)}
                            </span>

                            <span>
                                <i className="fa-solid fa-calendar"></i>
                                {movie.release_date}
                            </span>

                            <span>
                                <i className="fa-solid fa-clock"></i>
                                {hours}h {minutes}m
                            </span>

                        </div>

                        <div className="genres">
                            {movie.genres.map((genre) => (
                                <span key={genre.id}>
                                    {genre.name}
                                </span>
                            ))}
                        </div>

                        <h2>Overview</h2>

                        <p>
                            {movie.overview}
                        </p>

                        <button className="favorite-btn"
                            onClick={addToFavorites}
                            disabled={isFavorite}
                        >
                            <i className="fa-solid fa-heart"></i>
                            {isFavorite ? "Already in Favorites" : "Add to Favorites"}
                        </button>
                        <h2 className="cast-title">🎭 Cast</h2>

                        <div className="cast-grid">
                            {cast.slice(0, 5).map((actor) => (
                                <div className="cast-card" key={actor.cast_id || actor.id}>

                                    <img
                                        src={
                                            actor.profile_path
                                                ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                                                : "/No_image_poster_(cropped).png"
                                        }
                                        alt={actor.name}
                                    />

                                    <h4>{actor.name}</h4>

                                    <p>{actor.character}</p>

                                </div>
                            ))}
                        </div>


                    </div>


                </div>
                <h2 className="similar-title" >🎬 Similar Movies</h2>

                <div className="movie-grid">
                    {similarMovies.length == 0 ? (
                        <p>No movies found</p>
                    )
                        : similarMovies.slice(0, 5).map((movie) => (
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

export default MovieDetails;
import { useParams,useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/api";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./MovieDetails.css";
import Loading from "../components/Loading";

function MovieDetails() {
    const [movie, setMovie] = useState(null);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        async function loadMovies() {
            if (!id) return;
            const movieData = await getMovieDetails(id);
            setMovie(movieData);

        }
        loadMovies();
    }, [id])

   

    if (!movie) {
    return (
        <>
            <Navbar />
              <Loading />
        </>
    );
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

                        <button className="favorite-btn">
                            <i className="fa-solid fa-heart"></i>
                            Add to Favorites
                        </button>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default MovieDetails;
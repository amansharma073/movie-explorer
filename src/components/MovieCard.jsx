import "./MovieCard.css";
import { useNavigate } from "react-router-dom";
function MovieCard({ movie, showRemoveButton, onRemove }) {
    const navigate = useNavigate();
    return (
        <div className="movie-card">

            <img
                src={
                    movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : "/No_image_poster_(cropped).png"
                }
                alt={movie.title}
            />
            <div className="movie-info">
                <h3>{movie.title}</h3>

                <div className="movie-details">
                    <span><i className="fa-solid fa-star"></i> {movie.vote_average.toFixed(1)}</span>
                    <span>{movie.release_date?.split("-")[0]}</span>
                </div>

                <button onClick={() => navigate(`/movie/${movie.id}`)}
                >View Details</button>
                {showRemoveButton && (
                    <button
                        className="remove-btn"
                        onClick={() => onRemove(movie.id)}
                    >
                        <i className="fa-solid fa-trash"></i>
                        Remove
                    </button>
                )}
            </div>

        </div>
    );
}

export default MovieCard;
import MovieCard from "./MovieCard";
import "./MovieSection.css";

function MovieSection({ title,icon, movies }) {
  return (
    <section className="trending">
      <h2 className="section-title"> 
        <i className={icon}></i>{title}
        </h2>

      <div className="movie-grid">
        {movies.slice(0,6).map((movie)=>(
          <MovieCard
            key={movie.id}
            movie={movie}
           />
        ))}
        
      </div>
    </section>
  );
}

export default MovieSection;
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">

          <h1>Discover Your Next Favorite Movie</h1>

          <p>
            Search through millions of movies, TV shows and actors.
            Explore trending, top rated and upcoming movies all in one place.
          </p>

          <button className="hero-btn">
            Explore Movies
          </button>

        </div>
      </div>
    </section>
  );
}

export default Hero;
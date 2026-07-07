import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./About.css";

function About() {
    const navigate = useNavigate();

    return (
        <>
            <Navbar />

            <div className="about-page">

                <div className="about-hero">
                    <i className="fa-solid fa-film hero-icon"></i>
                    <h1>About MovieDB</h1>
                    <p>
                        Discover, search and save your favorite movies using
                        data powered by TMDB API.
                    </p>
                </div>

                <section className="about-section">

                    <h2>
                        <i className="fa-solid fa-star"></i>
                        Features
                    </h2>

                    <div className="features-grid">

                        <div className="feature-card">
                            <i className="fa-solid fa-magnifying-glass"></i>
                            <h3>Search Movies</h3>
                            <p>Find thousands of movies instantly.</p>
                        </div>

                        <div className="feature-card">
                            <i className="fa-solid fa-heart"></i>
                            <h3>Favorites</h3>
                            <p>Save your favorite movies using Local Storage.</p>
                        </div>

                        <div className="feature-card">
                            <i className="fa-solid fa-circle-info"></i>
                            <h3>Movie Details</h3>
                            <p>View ratings, runtime, genres and overview.</p>
                        </div>

                        <div className="feature-card">
                            <i className="fa-solid fa-users"></i>
                            <h3>Movie Cast</h3>
                            <p>Explore the cast members of every movie.</p>
                        </div>

                        <div className="feature-card">
                            <i className="fa-solid fa-clapperboard"></i>
                            <h3>Similar Movies</h3>
                            <p>Discover movies similar to your favorites.</p>
                        </div>

                        <div className="feature-card">
                            <i className="fa-solid fa-bolt"></i>
                            <h3>Fast Experience</h3>
                            <p>Built with React for smooth navigation.</p>
                        </div>

                    </div>

                </section>

                <section className="about-section">

                    <h2>
                        <i className="fa-solid fa-code"></i>
                        Technologies Used
                    </h2>

                    <div className="tech-grid">

                        <div className="tech-card">
                            <i className="fa-brands fa-react"></i>
                            <span>React</span>
                        </div>

                        <div className="tech-card">
                            <i className="fa-solid fa-route"></i>
                            <span>React Router</span>
                        </div>

                        <div className="tech-card">
                            <i className="fa-solid fa-database"></i>
                            <span>TMDB API</span>
                        </div>

                        <div className="tech-card">
                            <i className="fa-solid fa-hard-drive"></i>
                            <span>Local Storage</span>
                        </div>

                        <div className="tech-card">
                            <i className="fa-solid fa-fire"></i>
                            <span>React Hot Toast</span>
                        </div>

                        <div className="tech-card">
                            <i className="fa-brands fa-css3-alt"></i>
                            <span>CSS3</span>
                        </div>

                    </div>

                </section>

                <section className="developer-card">

                    <h2>
                        <i className="fa-solid fa-user"></i>
                        Developer
                    </h2>

                    <p>
                        Built by <strong>Aman Sharma</strong> as a React portfolio project to demonstrate routing, API integration, reusable components, local storage, and modern React development.
                    </p>

                    <p>
                        This project was built to practice modern React
                        development including Routing, API Integration,
                        Local Storage, Reusable Components and State Management.
                    </p>

                </section>

                <section className="developer-card">

                    <h2>
                        <i className="fa-solid fa-rocket"></i>
                        Future Improvements
                    </h2>

                    <ul>
                        <li>Responsive Design</li>
                        <li>Search Suggestions</li>
                        <li>Movie Trailers</li>
                        <li>Pagination</li>
                        <li>Dark / Light Theme</li>
                    </ul>

                </section>

                <button
                    className="explore-btn"
                    onClick={() => navigate("/")}
                >
                    Explore Movies
                </button>

            </div>

            <Footer />
        </>
    );
}

export default About;
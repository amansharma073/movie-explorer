import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./NotFound.css";

function NotFound() {
    const navigate = useNavigate();

    return (
        <>
            <Navbar />

            <div className="notfound-page">

                <div className="notfound-content">

                   <i className="fa-solid fa-triangle-exclamation notfound-icon"></i>

                    <h1>404</h1>

                    <h2>Page Not Found</h2>

                    <p>
                        Oops! The page you're looking for doesn't exist
                        or may have been moved.
                    </p>

                    <button
                        className="home-btn"
                        onClick={() => navigate("/")}
                    >
                        <i className="fa-solid fa-house"></i>
                        Go Home
                    </button>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default NotFound;
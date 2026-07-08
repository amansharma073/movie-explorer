import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useState } from "react";

function Navbar() {
    const [searchQuery, setSearchQuery] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();
    function handleSearch() {
        // navigate...
        navigate(`/search?q=${searchQuery}`)
    }
    return (
        <nav className="navbar">
            <div className="container">
                <div className="logo">
                    <i className="fa-solid fa-film"></i>
                    <h2>MovieDB</h2>
                </div>
                <div
                    className="menu-icon"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <i
                        className={
                            menuOpen
                                ? "fa-solid fa-xmark"
                                : "fa-solid fa-bars"
                        }
                    />
                </div>

                <ul className={menuOpen ? "nav-links active-menu" : "nav-links"}>
                    <li>
                        <NavLink
                            to="/"
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                isActive ? "active-link" : ""
                            }
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/favorites"
                        onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                isActive ? "active-link" : ""
                            }
                        >
                            Favorites
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/about"
                        onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                isActive ? "active-link" : ""
                            }
                        >
                            About
                        </NavLink>
                    </li>
                </ul>

                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search movies..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSearch();
                            }
                        }}
                    />
                    <button
                        onClick={handleSearch}
                    >
                        <i className="fa-solid fa-magnifying-glass"></i>

                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
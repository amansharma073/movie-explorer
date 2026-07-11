import "./TempFooter.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-logo">
          <h2><i className="fa-solid fa-film"></i> MovieDB</h2>
          <p>Your one-stop destination for discovering movies.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#">Home</a>
          <a href="#">Favorites</a>
          <a href="#">About</a>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>

          <div className="icons">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-github"></i>
          </div>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 MovieDB. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;
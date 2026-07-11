import "./Error.css";

function Error({ message }) {
    return (
        <div className="error-box">

            <i className="fa-solid fa-triangle-exclamation"></i>

            <h2>Something went wrong</h2>

            <p>{message}</p>

            <button
                className="retry-btn"
                onClick={() => window.location.reload()}
            >
                Try Again
            </button>

        </div>
    );
}

export default Error;
import loadingGif from "../assets/loading.gif";
import "./TempLoading.css";

function Loading() {
    return (
        <div className="loading-container">
            <img src={loadingGif} alt="Loading..." />
        </div>
    );
}

export default Loading;
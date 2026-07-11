import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MovieSection from "../components/MovieSection";
import Footer from "../components/Footer";
import Loading from "../components/Loading";
import Error from "../components/Error";
import { getTrendingMovies, getPopularMovies, getTopRatedMovies, getUpcomingMovies } from "../services/api";
import { useEffect, useState } from "react";



function Home() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [popularMovies, setPopularMovies] = useState([]);
    const [topRatedMovies, setTopRatedMovies] = useState([]);
    const [upcomingMovies, setUpcomingMovies] = useState([]);
    useEffect(() => {
        async function loadMovies() {
            try {
                const trendingData = await getTrendingMovies();
                setTrendingMovies(trendingData);
                const popularData = await getPopularMovies();
                setPopularMovies(popularData);
                const topRatedData = await getTopRatedMovies();
                setTopRatedMovies(topRatedData);
                const upcomingData = await getUpcomingMovies();
                setUpcomingMovies(upcomingData);
                setError("");
            }catch(err){
                console.error(err);
            
                setError("Failed to load movies.");
            }finally{
                setLoading(false);
            }
        }
        loadMovies();
    }, [])
    if(loading){
        return(
            <>
            <Navbar/>
            <Loading />
            </>
        )
    }
    if (error){
        return(
            <>
            <Navbar/>
            <Error message={error} />
            <Footer/>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <Hero />


            <MovieSection
                title="Trending Movies"
                icon="fa-solid fa-fire trending-icon"
                movies={trendingMovies}
            />

            <MovieSection
                title="Popular Movies"
                icon="fa-solid fa-star popular-icon"
                movies={popularMovies}
            />

            <MovieSection
                title="Top Rated Movies"
                icon="fa-solid fa-trophy top-rated-icon"
                movies={topRatedMovies}
            />

            <MovieSection
                title="Upcoming Movies"
                icon="fa-solid fa-calendar upcoming-icon"
                movies={upcomingMovies}
            />

            <Footer />
        </>
    );
}

export default Home;
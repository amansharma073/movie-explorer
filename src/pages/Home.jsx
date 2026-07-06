import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MovieSection from "../components/MovieSection";
import Footer from "../components/Footer";
import { getTrendingMovies, getPopularMovies, getTopRatedMovies, getUpcomingMovies } from "../services/api";
import { useEffect, useState } from "react";



function Home() {

    const [trendingMovies, setTrendingMovies] = useState([]);
    const [popularMovies, setPopularMovies] = useState([]);
    const [topRatedMovies, setTopRatedMovies] = useState([]);
    const [upcomingMovies, setUpcomingMovies] = useState([]);
    useEffect(() => {
        async function loadMovies() {
            const trendingData = await getTrendingMovies();
            setTrendingMovies(trendingData);
            const popularData = await getPopularMovies();
            setPopularMovies(popularData);
            const topRatedData = await getTopRatedMovies();
            setTopRatedMovies(topRatedData);
            const upcomingData = await getUpcomingMovies();
            setUpcomingMovies(upcomingData);
        }
        loadMovies();
    }, [])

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
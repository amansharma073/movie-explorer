const TOKEN=import.meta.env.VITE_TMDB_TOKEN;

const BASE_URL= "https://api.themoviedb.org/3";

export async function getTrendingMovies(){
    const response=await fetch(`${BASE_URL}/trending/movie/week`,{
         headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    })
    const data= await response.json()
    return  data.results;
}
export async function getPopularMovies(){
    const response=await fetch(`${BASE_URL}/movie/popular`,{
         headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    })
    const data= await response.json()
    return  data.results;
}
export async function getTopRatedMovies(){
    const response=await fetch(`${BASE_URL}/movie/top_rated`,{
         headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    })
    const data= await response.json()
    return  data.results;
}
export async function getUpcomingMovies(){
    const response=await fetch(`${BASE_URL}/movie/upcoming`,{
         headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    })
    const data= await response.json()
    return  data.results;
}
export async function getSearchMovies(query) {
    const response=await fetch(`${BASE_URL}/search/movie?query=${query}`,{
        headers:{
            Authorization:`Bearer ${TOKEN}`,
            "Content-Type":"application/json",
        },
    })
    const data=await response.json();
    return data.results;
}
export async function getMovieDetails(id){
     const response=await fetch(`${BASE_URL}/movie/${id}`,{
        headers:{
            Authorization:`Bearer ${TOKEN}`,
            "Content-Type":"application/json",
        },
    })
    const data=await response.json();
    return data;
}
export async function getSimilarMovies(id){
    const response=await fetch(`${BASE_URL}/movie/${id}/similar`,{
        headers:{
            Authorization:`Bearer ${TOKEN}`,
            "Content-Type":"application/json",
        },
    })
    const data=await response.json();
    return data.results;
    
}
export async function getMoviesCredits(id){
    const response=await fetch(`${BASE_URL}/movie/${id}/credits`,{
        headers:{
            Authorization:`Bearer ${TOKEN}`,
            "Content-Type":"application/json",
        },
    })
    const data=await response.json();
    return data.cast;
    
}

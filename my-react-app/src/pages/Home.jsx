import MovieCard from '../Components/MovieCard';
import { useState, useEffect } from 'react';
import '../css/Home.css';
import {searchMovies, getPopularMovies} from '../services/api';

function Home() {

    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
            const popularMovies = await getPopularMovies();
            setMovies(popularMovies);
            } catch (error) {
                console.error("Error fetching popular movies:", error);
                setError(error);
            } finally { 
                setLoading(false);
            }
        }
            loadPopularMovies();
    }, [])

    const handleSearch = async (event) => {
        event.preventDefault();
        if (!searchQuery.trim() ) return            
        if (loading) return
        
        setLoading(true);
        
        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            sertError(null);
        } catch (error) {
            console.error("Error searching for movies:", error);
            setError("Error searching for movies. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

  return (
    <div className="home">
        <form onSubmit={handleSearch} className = "search-form">
            <input type="text" 
                placeholder="Search for a movie..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-button">Search</button>
        </form>
        <div className="movie-grid">
            {movies.map(
                (movie) => (                
                <MovieCard key={movie.id} movie={movie} />)
            )}
        </div>
    </div>
  );
}

export default Home;

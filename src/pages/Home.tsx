import MovieCard from '../components/MovieCard';
import { useState, useEffect } from 'react';
import { searchMovie, getPopularMovies } from '../services/MoviesAPI';

function Home() {

    const [searchText, setSearchText] = useState('');
    const [searchedMovies, setSearchedMovies] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const handleSearch = () => {
        alert(searchText);
    };




    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies()
                setSearchedMovies(popularMovies)
            }
            catch (err) {
                console.log(err)
                error == err
                setError(error)
            }
            finally {
                loading == false
                setLoading(loading)
            }
        }

        loadPopularMovies()
    }, [])
    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search movies..." className="search-input" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
                <button type="submit" className="search-button">Search</button>
            </form>
            <div className="movies-grid">
                {searchedMovies.map(movie => {
                    return <MovieCard key={movie.id} movie={movie} />
                })}
            </div>
        </div>
    )
}

export default Home;
import MovieCard from '../components/MovieCard';
import { useState, useEffect } from 'react';
import { getPopularMovies, searchMovie, mapMovie } from '../services/MoviesAPI';

type Movie = ReturnType<typeof mapMovie>;

function Home() {

    const [searchText, setSearchText] = useState('');
    const [searchedMovies, setSearchedMovies] = useState<Movie[]>([])
    const [_, setError] = useState<unknown>(null)
    const [loading, setLoading] = useState(true)
    const handleSearch = async (e) => {
        e.preventDefault()
        if (!searchText.trim() || loading) return
        setLoading(true)
        try {
            const searchResults = await searchMovie(searchText)
            setSearchedMovies(searchResults)
            setError(null)
        }
        catch (err) {
            setError(err)
        }
        finally {
            setLoading(false)
        }
    };




    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies()
                setSearchedMovies(popularMovies)
            }
            catch (err) {
                console.log(err)
                setError(err)
            }
            finally {
                setLoading(false)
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
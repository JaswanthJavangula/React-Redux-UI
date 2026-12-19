import MovieCard from '../components/MovieCard';
import { useState } from 'react';


function Home() {

    const [searchText, setSearchText] = useState('');
    const handleSearch = () => {
        alert(searchText);
    };
    const movies = [
        { id: 1, title: "Titanic", release_date: "2024-06-01", image: "Titanic.jpg" },
        { id: 2, title: "Avatar", release_date: "2024-06-11", image: "Avatar.jpg" },
        { id: 3, title: "Grinch", release_date: "2021-06-11", image: "Grinch.jpg" },
        { id: 4, title: "Inception", release_date: "2010-07-16", image: "Inception.jpg" },
        { id: 5, title: "The Matrix", release_date: "1999-03-31", image: "TheMatrix.jpg" },
        { id: 6, title: "Interstellar", release_date: "2014-11-07", image: "Interstellar.jpg" }
    ];
    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search movies..." className="search-input" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
                <button type="submit" className="search-button">Search</button>
            </form>
            <div className="movies-grid">
                {movies.map(movie => {
                    return <MovieCard key={movie.id} movie={movie} />
                })}
            </div>
        </div>
    )
}

export default Home;
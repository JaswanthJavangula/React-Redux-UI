import '../css/MovieCard.css';

function MovieCard({ movie }: MovieCardProps) {

    return (
        <div className="movie-card">
            <div className="movie-image">
                <img src={movie.image} alt={movie.title} />
            </div>
            <div className="movie-overlay-heart">
                <button className="favorite-btn" onClick={() => { onHeartClick }}>❤️</button>
            </div>
            <div>{movie.title}</div>
            <p>{movie.release_date}</p>
        </div>
    );

    function onHeartClick() {
        console.log('Heart clicked for movie:', movie.title);
    }
}

type MovieCardProps = {
    movie: {
        title: string,
        release_date: string,
        image: string
    }
}
export default MovieCard;
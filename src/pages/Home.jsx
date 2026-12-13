import MovieCard from '../components/MovieCard'

function Home() {
    const movies = [
        {id: 1, title: "The Matrix", release_date: "1999-03-31"},
        {id: 2, title: "Inception", release_date: "2010-07-16"},
        {id: 3, title: "Interstellar", release_date: "2014-11-07"},
    ];

    return (
        <div className="home">
            <div className="movie-grid">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}

export default Home
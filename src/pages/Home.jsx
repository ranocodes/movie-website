import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import {
  getSearchMovies,
  getPopularMovies,
  getGenres,
  getDiscoverMovies,
} from "../services/api";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [genres, setGenres] = useState([]);
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("popularity.desc");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGenres().then(setGenres).catch(console.log);
  }, []);

  useEffect(() => {
    let ignore = false;

    const loadMovies = async () => {
      try {
        let results;
        if (activeQuery) results = await getSearchMovies(activeQuery);
        else if (genre || sort !== "popularity.desc")
          results = await getDiscoverMovies(genre, sort);
        else results = await getPopularMovies();

        if (ignore) return;
        setMovies(results || []);
        setError(null);
      } catch (err) {
        console.log(err);
        if (!ignore) setError("Failed to load movies...");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadMovies();
    return () => {
      ignore = true;
    };
  }, [activeQuery, genre, sort]);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query || query === activeQuery) return;
    setLoading(true);
    setActiveQuery(query); // the effect above does the fetching
  };

  const handleTyping = (e) => {
    setSearchQuery(e.target.value);
    if (!e.target.value && activeQuery) {
      setLoading(true);
      setActiveQuery("");
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for a movie..."
          className="search-input"
          value={searchQuery}
          onChange={handleTyping}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <div className="filters">
        <select
          value={genre}
          disabled={activeQuery !== ""}
          onChange={(e) => {
            setLoading(true);
            setGenre(e.target.value);
          }}
        >
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <select
          value={sort}
          disabled={activeQuery !== ""}
          onChange={(e) => {
            setLoading(true);
            setSort(e.target.value);
          }}
        >
          <option value="popularity.desc">Most popular</option>
          <option value="vote_average.desc">Highest rated</option>
          <option value="primary_release_date.desc">Newest</option>
        </select>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;

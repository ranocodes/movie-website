import MovieCard from "../components/MovieCard";
import { useState } from "react";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const movies = [
    { id: 1, title: "The Matrix", release_date: "1999-03-31" },
    { id: 2, title: "Inception", release_date: "2010-07-16" },
    { id: 3, title: "Interstellar", release_date: "2014-11-07" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    alert(searchQuery);
    setSearchQuery("Hello, World!");
  };

  return (
    <>
      <div className="home">
        <form onSubmit={handleSearch} className="search-from">
          <input
            type="text"
            placeholder="Search for a movie..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>

        <div className="movie-grid">
          {movies.map(
            (movie) =>
              movie.title
                .toLowerCase()
                .startsWith(searchQuery.toLowerCase()) && (
                <MovieCard key={movie.id} movie={movie} />
              ),
          )}
        </div>
      </div>
    </>
  );
}

export default Home;

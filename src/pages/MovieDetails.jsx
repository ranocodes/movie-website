import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import { useMovieContext } from "../contexts/MovieContext";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(null);
  const { addToFavorites, removeFromFavorites, isFavorite } = useMovieContext();

  useEffect(() => {
    getMovieDetails(id)
      .then(setMovie)
      .catch(() => setError("Failed to load this movie..."));
  }, [id]);

  if (error) return <div className="error-message">{error}</div>;
  if (!movie) return <div className="loading">Loading</div>;

  const trailer = movie.videos?.results.find(
    (video) => video.site === "YouTube" && video.type == "Trailer",
  );

  const cast = movie.credits?.cast.slice(0, 6) || [];
  const favorite = isFavorite(movie.id);

  return (
    <div className="details">
      <Link to="/">Back to Home</Link>

      <div className="details-top">
        {movie.poster_path && (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        )}
        <div>
          <h2>{movie.title}</h2>
          <p>
            {movie.release_date?.split("-")[0]} | {movie.runtime} min | Rating:{" "}
            {movie.vote_average?.toFixed(1)}/10
          </p>
          <p>{movie.genres.map((genre) => genre.name).join(", ")}</p>
          <p>{movie.overview}</p>
          <button
            onClick={() =>
              favorite ? removeFromFavorites(movie.id) : addToFavorites(movie)
            }
          ></button>
        </div>
      </div>
      {cast.length > 0 && (
        <>
          <h3>Cast</h3>
          <p>{cast.map((actor) => actor.name).join(",")}</p>
        </>
      )}
      {trailer && (
        <>
          <h3>Trailer</h3>
          <iframe
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title={`${movie.title} trailer`}
            allowFullScreen
          />
        </>
      )}
    </div>
  );
}

export default MovieDetails;

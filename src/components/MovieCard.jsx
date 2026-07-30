import { IMAGE_BASE_URL } from "../constants";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useFavorites } from "../context/FavoritesContext";

import "../styles/moviecard.css";

export default function MovieCard({ movie }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const poster = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "https://placehold.co/500x750?text=No+Image";

  return (
    <div className="movie-card">

      <button
        className="favorite-btn"
        onClick={() => toggleFavorite(movie)}
      >
        {isFavorite(movie.id) ? (
          <FaHeart color="red" />
        ) : (
          <FaRegHeart />
        )}
      </button>

      <img
        loading="lazy"
        src={poster}
        alt={movie.title}
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <p>{movie.release_date?.slice(0, 4)}</p>

        <span>⭐ {movie.vote_average.toFixed(1)}</span>
      </div>
    </div>
  );
}
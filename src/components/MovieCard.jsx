import "../styles/MovieCard.css";
import { Link } from "react-router-dom";

function MovieCard({ movie, onDelete }) {
  if (!movie) return null; // 🔥 VERY IMPORTANT SAFETY

  return (
    <div
      className="movie-card"
      style={{ backgroundImage: `url(${movie.image})` }}
    >
      <div className="movie-content">
        <h3>{movie.title}</h3>
        <p>🎭 {movie.genre}</p>
        <p>⏱ {movie.duration}</p>

        <Link to={`/booking/${movie.id}`}>
          <button>Book Seats</button>
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(movie.id)}
            style={{ marginTop: "10px", background: "red", color: "white" }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

export default MovieCard;



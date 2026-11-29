import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMovie, getMovies, deleteMovie } from "../services/movieApi";
import collections from "../data/collections";
import MovieGrid from "../components/MovieGrid";
import "../styles/movie-details.css";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [movie, setMovie] = useState(null);
  const [relatedMovies, setRelatedMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadMovie() {
      setLoading(true);
      setError("");
      setDeleteError("");
      setRelatedMovies([]);

      try {
        const data = await getMovie(id);

        if (!active) return;

        setMovie(data);

        if (data.collection) {
          const movies = await getMovies().catch(() => []);

          if (active) {
            setRelatedMovies(
              movies.filter(
                (item) =>
                  item.collection === data.collection &&
                  item._id !== data._id
              )
            );
          }
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMovie();

    return () => {
      active = false;
    };
  }, [id]);

  const collection = collections.find(
    (item) => item.id === movie?.collection
  );

  const isOwner =
    user && movie?.owner && String(user.id) === String(movie.owner);

  const handleDelete = async () => {
    if (!isOwner || deleting) return;

    if (!window.confirm("Are you sure you want to delete this movie?")) {
      return;
    }

    setDeleting(true);
    setDeleteError("");

    try {
      await deleteMovie(id);
      navigate("/", { replace: true });
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <main className="movie-details-page">
        <p>Loading movie...</p>
      </main>
    );
  }

  if (error || !movie) {
    return (
      <main className="movie-details-page">
        <div className="movie-not-found">
          <h1>Unable to Load Movie</h1>
          <p role="alert">{error || "Movie not found"}</p>

          <Link to="/" className="details-button">
            ← Back to Explore
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="movie-details-page">
      <Link to="/" className="back-link">
        ← Back to Explore
      </Link>

      <section className="movie-details-hero">
        <div className="details-poster">
          <img
            src={movie.poster || "/default-poster.svg"}
            alt={`Poster of ${movie.title}`}
            onError={(e) => {
              if (!e.currentTarget.src.endsWith("/default-poster.svg")) {
                e.currentTarget.src = "/default-poster.svg";
              }
            }}
          />
        </div>

        <div className="details-content">
          <span className="details-label">
            CINEVERSE MOVIES
          </span>

          <h1>{movie.title}</h1>

          <div className="details-meta">
            <span>{movie.releaseYear}</span>
            <span>{movie.genre}</span>
            <span>⭐ {movie.rating}/10</span>
          </div>

          <h2>About This Movie</h2>

          <p className="details-description">
            {movie.description}
          </p>

          {collection && (
            <div className="details-collection-info">
              <span>🎬 Part of</span>
              <strong>{collection.title}</strong>
              <p>
                Explore all {relatedMovies.length + 1} movies
                in this franchise.
              </p>
            </div>
          )}

          {isOwner && (
            <div className="movie-actions">
              <Link
                to={`/movies/${movie._id}/edit`}
                className="details-button"
              >
                Edit Movie
              </Link>

              <button
                type="button"
                className="delete-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete Movie"}
              </button>
            </div>
          )}

          {deleteError && (
            <p role="alert">{deleteError}</p>
          )}

          <Link to="/" className="details-button">
            Explore More Movies →
          </Link>
        </div>
      </section>

      {collection && relatedMovies.length > 0 && (
        <section className="related-movies">
          <h2>More From This Collection</h2>

          <p>
            Continue exploring the story with other movies
            from {collection.title}.
          </p>

          <MovieGrid movies={relatedMovies} />
        </section>
      )}
    </main>
  );
}
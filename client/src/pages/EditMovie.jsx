import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import MovieForm from "../components/MovieForm";
import { getMovie, updateMovie } from "../services/movieApi";

export default function EditMovie() {
  const { id } = useParams();

  return <EditMovieContent key={id} id={id} />;
}

function EditMovieContent({ id }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getMovie(id)
      .then((data) => {
        if (active) setMovie(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleUpdate = async (data) => {
    await updateMovie(id, data);
    navigate(`/movie/${id}`);
  };

  if (loading) {
    return <p>Loading movie...</p>;
  }

  if (error || !movie) {
    return (
      <main className="movie-form-page">
        <p role="alert">{error || "Movie not found"}</p>

        <Link to="/" className="back-link">
          Back to Explore
        </Link>
      </main>
    );
  }

  if (!user || !movie.owner ||
      String(user.id) !== String(movie.owner)) {
    return (
      <main className="movie-form-page">
        <h1>Access Denied</h1>

        <p>You can only edit your own movies.</p>

        <Link to={`/movie/${id}`} className="back-link">
          Back to Movie
        </Link>
      </main>
    );
  }

  return (
    <main className="movie-form-page">
      <Link to={`/movie/${id}`} className="back-link">
        ← Back to Movie
      </Link>

      <h1>Edit Movie</h1>

      <p>Update your movie information.</p>

      <MovieForm
        key={movie._id}
        movie={movie}
        onSubmit={handleUpdate}
        buttonText="Save Changes"
      />
    </main>
  );
}

import { Link, useNavigate } from "react-router-dom";
import MovieForm from "../components/MovieForm";
import { createMovie } from "../services/movieApi";

export default function AddMovie() {
  const navigate = useNavigate();

  const handleAdd = async (movie) => {
    const newMovie = await createMovie(movie);
    navigate(`/movie/${newMovie._id}`);
  };

  return (
    <main className="movie-form-page">
      <Link to="/" className="back-link">
        ← Back to Explore
      </Link>

      <h1>Add Movie</h1>

      <p>Add a new movie to CineVerse.</p>

      <MovieForm
        onSubmit={handleAdd}
        buttonText="Add Movie"
      />
    </main>
  );
}

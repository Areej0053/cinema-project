
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { getMovies } from "../services/movieApi";
import collections from "../data/collections";
import MovieFilters from "../components/MovieFilters";
import MovieGrid from "../components/MovieGrid";
import MovieCollection from "../components/MovieCollection";
import "../styles/explore.css";

export default function Explore() {
  const { user } = useAuth();

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("rating");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    getMovies()
      .then((data) => {
        if (active) setMovies(data);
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
  }, [retry]);

  const loadMovies = () => {
    setLoading(true);
    setError("");
    setRetry((previous) => previous + 1);
  };

  const genres = [
    "All",
    ...new Set(movies.map((movie) => movie.genre))
  ];

  const searchText = search.trim().toLowerCase();

  const filteredMovies = movies.filter((movie) => {
    const collection = collections.find(
      (item) => item.id === movie.collection
    );

    const matchesSearch =
      movie.title.toLowerCase().includes(searchText) ||
      collection?.title.toLowerCase().includes(searchText);

    const matchesGenre =
      genre === "All" || movie.genre === genre;

    return matchesSearch && matchesGenre;
  });

  const sortMovies = (items) => {
    return [...items].sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "year") return b.releaseYear - a.releaseYear;
      return a.title.localeCompare(b.title);
    });
  };

  const visibleCollections = collections
    .map((collection) => ({
      ...collection,
      movies: sortMovies(
        filteredMovies.filter(
          (movie) => movie.collection === collection.id
        )
      )
    }))
    .filter((collection) => collection.movies.length > 0);

  const standaloneMovies = sortMovies(
    filteredMovies.filter(
      (movie) =>
        !collections.some(
          (collection) => collection.id === movie.collection
        )
    )
  );

  const sortedCollections = [...visibleCollections].sort((a, b) => {
    if (sort === "rating") {
      return b.movies[0].rating - a.movies[0].rating;
    }

    if (sort === "year") {
      return b.movies[0].releaseYear - a.movies[0].releaseYear;
    }

    return a.title.localeCompare(b.title);
  });

  const resetFilters = () => {
    setSearch("");
    setGenre("All");
    setSort("rating");
  };

  return (
    <main className="explore">
      <h1>Explore CineVerse</h1>

      {user && (
        <Link to="/movies/add" className="details-button">
          + Add Movie
        </Link>
      )}

      <MovieFilters
        search={search}
        setSearch={setSearch}
        genre={genre}
        setGenre={setGenre}
        sort={sort}
        setSort={setSort}
        genres={genres}
      />

      {loading ? (
        <div className="empty-state">
          <p>Loading movies...</p>
        </div>
      ) : error ? (
        <div className="empty-state">
          <p role="alert">{error}</p>
          <button onClick={loadMovies}>Try Again</button>
        </div>
      ) : (
        <>
          <p className="result-count">
            {filteredMovies.length} movies found
          </p>

          {filteredMovies.length === 0 ? (
            <div className="empty-state">
              <p>No movies found.</p>
              <button onClick={resetFilters}>
                Reset filters
              </button>
            </div>
          ) : (
            <>
              {sortedCollections.length > 0 && (
                <section className="collections-section">
                  <h2>Movie Collections</h2>

                  <p className="section-subtitle">
                    Discover your favorite movie franchises
                    and explore every chapter.
                  </p>

                  <div className="collections-grid">
                    {sortedCollections.map((collection) => (
                      <MovieCollection
                        key={collection.id}
                        collection={collection}
                        movies={collection.movies}
                      />
                    ))}
                  </div>
                </section>
              )}

              {standaloneMovies.length > 0 && (
                <section className="standalone-section">
                  <h2>More Movies to Explore</h2>
                  <MovieGrid movies={standaloneMovies} />
                </section>
              )}
            </>
          )}
        </>
      )}
    </main>
  );
}

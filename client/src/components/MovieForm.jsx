import { useState } from "react";
import collections from "../data/collections";

export default function MovieForm({
  movie,
  onSubmit,
  buttonText = "Save Movie",
}) {
  const [form, setForm] = useState({
    title: movie?.title || "",
    description: movie?.description || "",
    genre: movie?.genre || "",
    releaseYear: movie?.releaseYear ?? "",
    rating: movie?.rating ?? "",
    poster: movie?.poster || "",
    collection: movie?.collection || "",
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim() ||
        !form.description.trim() ||
        !form.genre.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    setSaving(true);

    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        genre: form.genre.trim(),
        releaseYear: Number(form.releaseYear),
        rating: Number(form.rating),
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <label>
        Movie Title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Genre
        <input
          name="genre"
          value={form.genre}
          onChange={handleChange}
          placeholder="Action, Comedy, Drama..."
          required
        />
      </label>

      <label>
        Release Year
        <input
          type="number"
          name="releaseYear"
          value={form.releaseYear}
          onChange={handleChange}
          min="1888"
          max="2100"
          required
        />
      </label>

      <label>
        Rating
        <input
          type="number"
          name="rating"
          value={form.rating}
          onChange={handleChange}
          min="0"
          max="10"
          step="0.1"
          required
        />
      </label>

      <label>
        Poster URL
        <input
          type="url"
          name="poster"
          value={form.poster}
          onChange={handleChange}
          placeholder="https://example.com/poster.jpg"
        />
      </label>

      <label>
        Movie Collection
        <select
          name="collection"
          value={form.collection}
          onChange={handleChange}
        >
          <option value="">No Collection</option>

          {collections.map((collection) => (
            <option
              key={collection.id}
              value={collection.id}
            >
              {collection.title}
            </option>
          ))}
        </select>
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="5"
          required
        />
      </label>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="details-button"
        disabled={saving}
      >
        {saving ? "Saving..." : buttonText}
      </button>
    </form>
  );
}
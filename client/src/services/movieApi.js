const API = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message || "Something went wrong");
  }

  return data;
}

export async function getMovies() {
  const data = await request("/movies");

  if (!Array.isArray(data)) {
    throw new Error("Invalid movie list");
  }

  return data;
}

export const getMovie = (id) =>
  request(`/movies/${id}`);

export const createMovie = (movie) =>
  request("/movies", {
    method: "POST",
    body: JSON.stringify(movie),
  });

export const updateMovie = (id, movie) =>
  request(`/movies/${id}`, {
    method: "PUT",
    body: JSON.stringify(movie),
  });

export const deleteMovie = (id) =>
  request(`/movies/${id}`, {
    method: "DELETE",
  });
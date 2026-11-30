
require("dotenv").config();

const mongoose = require("mongoose");
const Movie = require("./models/Movie");
const User = require("./models/User");

const collections = {
  "john-wick": [1, 23, 24, 25],
  "maze-runner": [2, 26, 27],
  "harry-potter": [4, 28, 29, 30, 31, 32, 33, 34],
  "pirates-caribbean": [6, 35, 36, 37, 38],
  "avatar": [11, 39, 40],
  "toy-story": [19, 41, 42, 43]
};

async function seedMovies() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.SEED_OWNER_EMAIL
      ?.trim()
      .toLowerCase();

    if (!email) {
      throw new Error("Owner email is required");
    }

    const owner = await User.findOne({ email });

    if (!owner) {
      throw new Error("Owner account not found");
    }

    const count = await Movie.countDocuments();

    if (count > 0) {
      console.log("Movies already exist. Import cancelled.");
      return;
    }

    const { default: movies } = await import(
      "../client/src/data/movies.js"
    );

    const movieData = movies.map((movie) => ({
      title: movie.title,
      description: movie.description,
      genre: movie.genre,
      releaseYear: movie.releaseYear,
      rating: movie.rating,
      poster: movie.poster,
      collection:
        Object.keys(collections).find((key) =>
          collections[key].includes(movie.id)
        ) || "",
      owner: owner._id
    }));

    await Movie.insertMany(movieData);

    console.log(
      `${movieData.length} movies imported successfully`
    );
  } catch (error) {
    console.error("Import failed:", error.name);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedMovies();

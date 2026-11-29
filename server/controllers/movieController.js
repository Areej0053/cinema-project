const mongoose = require('mongoose');
const Movie = require('../models/Movie');

const allowedFields = [
  'title',
  'description',
  'genre',
  'releaseYear',
  'rating',
  'poster',
  'collection',
];


const getMovieData = (body) => {
  const data = {};

  for (const field of allowedFields) {
    if (Object.hasOwn(body, field)) {
      data[field] = body[field];
    }
  }

  return data;
};

const isValidId = (id) => {
  return mongoose.isObjectIdOrHexString(id);
};

const handleError = (res, error) => {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid movie data' });
  }

  console.error(error);

  return res.status(500).json({ message: 'Internal server error' });
};

// Get all movies
const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });

    res.status(200).json(movies);
  } catch (error) {
    return handleError(res, error);
  }
};

// Get one movie
const getMovieById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid movie ID' });
    }

    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.status(200).json(movie);
  } catch (error) {
    return handleError(res, error);
  }
};

// Add a movie
const createMovie = async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Invalid request body' });
    }

    const movie = await Movie.create({
      ...getMovieData(req.body),
      owner: req.session.userId,
    });

    res.status(201).json(movie);
  } catch (error) {
    return handleError(res, error);
  }
};

// Update a movie
const updateMovie = async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid movie ID' });
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Invalid request body' });
    }

    const data = getMovieData(req.body);

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ message: 'No valid fields to update' });
    }

    const movie = await Movie.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.session.userId,
      },
      { $set: data },
      { new: true, runValidators: true }
    );

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.status(200).json(movie);
  } catch (error) {
    return handleError(res, error);
  }
};

// Delete a movie
const deleteMovie = async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid movie ID' });
    }

    const movie = await Movie.findOneAndDelete({
      _id: req.params.id,
      owner: req.session.userId,
    });

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.status(200).json({ message: 'Movie deleted successfully' });
  } catch (error) {
    return handleError(res, error);
  }
};

module.exports = {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
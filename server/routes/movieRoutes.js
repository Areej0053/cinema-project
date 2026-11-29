const express = require('express');
const router = express.Router();

const requireAuth = require('../middleware/requireAuth');
const requireOwner = require('../middleware/requireOwner');

const {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} = require('../controllers/movieController');

router.route('/')
  .get(getMovies)
  .post(requireAuth, createMovie);

router.route('/:id')
  .get(getMovieById)
  .put(requireAuth, requireOwner, updateMovie)
  .delete(requireAuth, requireOwner, deleteMovie);

module.exports = router;
const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Movie title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Movie description is required'],
      trim: true,
    },
    genre: {
      type: String,
      required: [true, 'Movie genre is required'],
      trim: true,
    },
 releaseYear: {
  type: Number,
  required: [true, 'Release year is required'],
  min: 1888,
  max: 2100,
  validate: {
    validator: Number.isInteger,
    message: 'Release year must be a whole number',
  },
},
    rating: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },
    poster: {
      type: String,
      trim: true,
      default: '',
    },

    collection: {
  type: String,
  trim: true,
  default: '',
},
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Movie', movieSchema);
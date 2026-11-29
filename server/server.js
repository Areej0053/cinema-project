require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    if (!process.env.MONGO_URI ||
        !process.env.SESSION_SECRET ||
        !process.env.CLIENT_URL) {
      throw new Error('Missing environment variables');
    }

    await connectDB();

    const corsConfig = require('./config/cors');
    const { sessionConfig } = require('./config/session');
    const csrfProtection = require('./middleware/csrfProtection');

    if (process.env.NODE_ENV === 'production') {
      app.set('trust proxy', 1);
    }

    app.use(corsConfig);
    app.use(express.json());
    app.use(sessionConfig);
    app.use(csrfProtection);

    app.use('/api/auth', require('./routes/authRoutes'));
    app.use('/api/movies', require('./routes/movieRoutes'));

    app.get('/', (req, res) => {
      res.json({ message: 'CineVerse backend server is running' });
    });

    app.get('/api/health', (req, res) => {
      res.json({ status: 'ok' });
    });

    app.use((req, res) => {
      res.status(404).json({ message: 'Route not found' });
    });

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Server startup failed:', error.name);
    process.exit(1);
  }
};

startServer();
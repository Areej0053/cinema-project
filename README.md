# 🎬 CineVerse — Movie Discovery Web Application

CineVerse is a responsive full-stack movie discovery web application developed as a university group project using the MERN stack.

The application allows users to explore movies, search by title, filter by genre, sort results, discover movie collections, create accounts, and manage their own movies.

## 📚 Project Milestones

- [Milestone 1 — Frontend Development](./README-MILESTONE-1.md)
- Milestone 2 — Full-Stack MERN Development (this document)

The original Milestone 1 documentation has been preserved to demonstrate the development and progress of the project.

## 🌐 Live Website

### React Frontend

https://cinema-project-axjy.onrender.com/

### Express Backend

https://cineverse-api-z96l.onrender.com/

### REST API Base URL

https://cineverse-api-z96l.onrender.com/api

### API Health Check

https://cineverse-api-z96l.onrender.com/api/health

The application is deployed using Render and MongoDB Atlas.

## 💻 GitHub Repository

https://github.com/Areej0053/cinema-project

## 👥 Team Members

- Areej — Authentication, security, project integration, database setup, testing, and deployment.
- Waed — Movie discovery, frontend development, movie management interfaces, and API integration.
- Sara — Backend development, MongoDB models, movie CRUD operations, navigation, and About page.

## ✨ Features

### Movie Discovery

- Browse movies stored in MongoDB.
- Initial catalog of 43 movies.
- Search movies by title.
- Filter movies by genre.
- Sort movie results.
- Combine search, filtering, and sorting.
- Responsive movie cards.

### Movie Collections

- Six original movie collections.
- Expand collections using "View All Parts".
- Explore sequels and related movies.

### Movie Details

- Dedicated page for each movie.
- Movie poster and description.
- Genre, release year, and rating.
- Related movies from the same collection.

### User Authentication

- User registration.
- User login and logout.
- Email and password validation.
- Password visibility toggle.
- Password hashing using bcrypt.
- Session-based authentication.
- HTTP-only session cookies.
- Persistent login after refreshing the page.
- Protected application routes.

### Movie Management (CRUD)

Authenticated users can:

- Create new movies.
- Read movie information.
- Update their own movies.
- Delete their own movies.

Guests can browse movies without creating an account.

### Ownership and Authorization

- Every movie belongs to a registered user.
- Movie ownership is stored in MongoDB.
- Users can only update or delete movies they own.
- Ownership is verified on the backend.
- Unauthorized requests are rejected.
- Edit and delete controls are restricted to movie owners.

### About Page

- Project introduction.
- Feature descriptions.
- Dynamic movie statistics retrieved from the API.
- Team member information.
- Responsive cinematic design.

### User Experience

- Responsive layouts.
- Loading indicators.
- Error messages.
- Empty-state messages.
- Form validation.
- Delete confirmation.
- Protected navigation.

## 🛠️ Technologies Used

### Frontend

- React
- JavaScript
- HTML5
- CSS3
- React Router
- Vite
- React Context API
- Fetch API

### Backend

- Node.js
- Express.js
- Mongoose
- bcrypt
- express-session
- connect-mongo
- CORS
- dotenv

### Database

- MongoDB
- MongoDB Atlas

### Development and Deployment

- Git
- GitHub
- Visual Studio Code
- ESLint
- Nodemon
- Render

## 📁 Project Structure

```text
cinema-project/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seedMovies.js
│   ├── server.js
│   └── package.json
├── .gitignore
├── AI-USE.md
├── AI-USE-MILESTONE-1.md
├── README-MILESTONE-1.md
└── README.md
```

## 🏗️ Application Architecture

```text
React Frontend
      |
      | HTTP Requests / JSON
      |
Express REST API
      |
      | Mongoose
      |
MongoDB Atlas
```

The frontend communicates with the Express REST API.

The backend handles authentication, authorization, validation, and database operations.

MongoDB stores users, movies, and authentication sessions.

The frontend and backend are deployed separately on Render and communicate through HTTPS.

## 🚀 How to Run Locally

### Prerequisites

- Node.js 24 LTS
- npm
- Git
- MongoDB Atlas account
- MongoDB database connection string

### 1. Clone the Repository

```bash
git clone https://github.com/Areej0053/cinema-project.git
cd cinema-project
```

The Milestone 2 integration branch is:

```bash
git checkout milestone-2-integration
```

### 2. Install Dependencies

From the project root:

```bash
npm --prefix client ci
npm --prefix server ci
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_secure_random_session_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Replace the placeholder values with your own configuration.

Never commit database credentials or session secrets to GitHub.

### 4. Configure Frontend Environment Variables

Create a `.env` file inside the `client` directory if a custom API URL is required.

```env
VITE_API_URL=http://localhost:5000/api
```

The frontend uses this local API URL by default.

### 5. Start the Backend

Open a terminal from the project root:

```bash
cd server
npm start
```

Backend URL:

http://localhost:5000

API health check:

http://localhost:5000/api/health

### 6. Start the Frontend

Open a separate terminal from the project root:

```bash
cd client
npm run dev
```

Frontend URL:

http://localhost:5173/

Both servers must remain running during local development.

## 🌱 Database Seeding

The original Milestone 1 movie dataset is retained for database seeding.

The seed script imports the original 43 movies into MongoDB and assigns them to an existing registered user.

Before running the script:

- Register the intended movie owner.
- Make sure the movie collection is empty.
- Set the SEED_OWNER_EMAIL environment variable.

PowerShell example from the server directory:

```powershell
$env:SEED_OWNER_EMAIL="your_registered_email"
node seedMovies.js
```

The script refuses to import movies when the database already contains movie records, preventing duplicate imports.

Seeding is only required for an empty database.

The original catalog has already been imported into the project database.

The running application retrieves movies from MongoDB rather than the original local dataset.

## 🧭 Application Routes

| Route | Description | Access |
|---|---|---|
| `/` | Explore movies | Public |
| `/login` | User login | Public |
| `/register` | User registration | Public |
| `/about` | About CineVerse | Public |
| `/movie/:id` | Movie details | Public |
| `/movies/add` | Add a movie | Authenticated |
| `/movies/:id/edit` | Edit a movie | Owner only |

## 🔌 REST API Endpoints

Production API base URL:

https://cineverse-api-z96l.onrender.com/api

### Authentication API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | Retrieve the current user |

### Movies API

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/movies` | Public |
| GET | `/api/movies/:id` | Public |
| POST | `/api/movies` | Authenticated |
| PUT | `/api/movies/:id` | Owner only |
| DELETE | `/api/movies/:id` | Owner only |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend availability |

The public movie catalog can be accessed at:

https://cineverse-api-z96l.onrender.com/api/movies

## 🗄️ Database Models

### User

Stores registered user information:

- Name
- Email address
- Hashed password

Passwords are hashed before being stored in the database.

### Movie

Stores:

- Title
- Description
- Genre
- Release year
- Rating
- Poster
- Collection
- Owner reference
- Creation and update timestamps

The owner field references a registered user.

Movie ratings must be between 0 and 10.

Movie release years must be integers between 1888 and 2100.

### Sessions

Authentication sessions are stored in MongoDB using connect-mongo.

This allows authenticated users to remain logged in after refreshing the application.

## 🔐 Security

CineVerse implements:

- Password hashing with bcrypt.
- Session-based authentication.
- HTTP-only session cookies.
- Secure cookies in production.
- Backend authentication middleware.
- Backend movie ownership verification.
- CORS configuration.
- Request origin validation for CSRF protection.
- Server-side input validation.
- Environment variables for sensitive configuration.
- Git ignore rules for private environment files.
- Restricted MongoDB database permissions.
- MongoDB network access restrictions.

Movie ownership is assigned by the server using the authenticated user's identity.

Hiding frontend controls is not the only authorization mechanism. The backend independently verifies permissions.

### Authorization Rules

| Operation | Guest | Authenticated User | Movie Owner |
|---|---|---|---|
| Browse movies | Yes | Yes | Yes |
| View movie details | Yes | Yes | Yes |
| Create movies | No | Yes | Yes |
| Edit a specific movie | No | No, unless owner | Yes |
| Delete a specific movie | No | No, unless owner | Yes |

## 🧪 Testing and Verification

### Local Authentication Testing

- User registration.
- User login.
- User logout.
- Session persistence after refreshing.
- Incorrect password rejection.
- Duplicate email rejection.
- Protected route navigation.

### Local Movie Management Testing

- Movie creation.
- Movie retrieval.
- Movie editing.
- Movie deletion.
- Database persistence after refreshing.
- Movie ownership restrictions.
- Unauthorized update and delete requests using separate user accounts.

### Frontend Testing

- Movie catalog retrieval.
- Movie search.
- Genre filtering.
- Movie sorting.
- Movie collections.
- Related movies.
- Dynamic About page statistics.

### Code Verification

| Check | Result |
|---|---|
| Frontend ESLint | Passed |
| Production frontend build | Passed |
| Frontend dependency audit | 0 reported vulnerabilities |
| Backend dependency audit | 0 reported vulnerabilities |
| Git whitespace verification | Passed |
| MongoDB connection | Passed |
| Local CRUD testing | Passed |
| Local authentication testing | Passed |
| Local ownership testing | Passed |
| Invalid movie ID handling | Verified |

### Additional Security Testing

Additional direct API testing was performed for:

- Unauthenticated movie creation.
- Requests from unauthorized origins.
- Invalid movie IDs.
- Invalid movie release years.

Some exact HTTP response codes were not retained in the testing records.

### Production Verification

Both the React frontend and Express backend were successfully deployed on Render.

The deployed application was manually checked for:

- Retrieval of the original 43 movies.
- Movie search, filtering, and sorting.
- Movie details and collections.
- User registration.
- User login and logout.
- Session persistence.
- Movie creation, editing, and deletion.
- Ownership-based interface restrictions.
- Navigation and direct route refresh.

Production test completion was reported during manual testing. No automated end-to-end test suite is included.

## 🏗️ Production Build

From the project root:

```bash
npm --prefix client run lint
npm --prefix client run build
```

Production frontend files are generated inside:

```text
client/dist/
```

## ☁️ Deployment

CineVerse is deployed using Render for application hosting and MongoDB Atlas for cloud database storage.

### Frontend — Render Static Site

Live URL:

https://cinema-project-axjy.onrender.com/

Deployment configuration:

- Root directory: `client`
- Build command: `npm ci && npm run build`
- Publish directory: `dist`

Production environment variable:

```env
VITE_API_URL=https://cineverse-api-z96l.onrender.com/api
```

React Router uses the following rewrite rule:

- Source: `/*`
- Destination: `/index.html`
- Action: `Rewrite`

### Backend — Render Web Service

Live URL:

https://cineverse-api-z96l.onrender.com/

Deployment configuration:

- Root directory: `server`
- Build command: `npm ci`
- Start command: `npm start`
- Health check endpoint: `/api/health`

Production environment variables:

```env
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_secure_random_session_secret
CLIENT_URL=https://cinema-project-axjy.onrender.com
NODE_ENV=production
NODE_VERSION=24
```

The backend uses the port provided by Render.

Database credentials and session secrets are configured privately in the Render dashboard.

### Database — MongoDB Atlas

MongoDB Atlas provides persistent cloud storage for:

- User accounts.
- Movies.
- Authentication sessions.

Render outbound IP address ranges are authorized through MongoDB Atlas Network Access.

The database is not configured to allow unrestricted network access.

## 🔧 Deployment Troubleshooting

During development and deployment, several technical issues were encountered and resolved.

### Local MongoDB DNS Resolution

The local development environment experienced MongoDB Atlas SRV DNS resolution errors.

The following temporary command can be used from the server directory when the normal startup command fails specifically because of DNS resolution:

```bash
node -e "require('dns').setServers(['8.8.8.8','8.8.4.4']); require('./server.js')"
```

This is a local troubleshooting workaround, not a required production configuration.

### Production MongoDB Connection String

The initial backend deployment encountered a MongoParseError.

The issue was resolved by copying the correctly formatted MongoDB connection string into the Render environment configuration.

### Production Database Network Access

The backend subsequently encountered a MongooseServerSelectionError.

The issue was resolved by authorizing the Render outbound IP address ranges in MongoDB Atlas.

The backend deployment succeeded after these configuration corrections.

### React Production Build

React ESLint issues were resolved by improving authentication context organization and asynchronous state handling.

The final frontend lint and production build completed successfully.

## ⚠️ Known Limitations

- Render Free services may require additional startup time after periods of inactivity.
- The local development network may require the temporary MongoDB DNS workaround.
- The project uses manual functional testing rather than an automated end-to-end test suite.
- Administrator roles, password reset, email verification, and file uploads are outside the required project scope.

## 📌 Project Development Progress

### Milestone 1 — Frontend Development

- React frontend.
- Responsive movie discovery interface.
- Movie collections.
- Search, filtering, and sorting.
- Login and registration interfaces.
- Local movie dataset.
- Frontend deployment.

Full documentation:

[Read Milestone 1 Documentation](./README-MILESTONE-1.md)

### Milestone 2 — Full-Stack Development

- Full-stack MERN integration.
- MongoDB Atlas database.
- Express REST API.
- Real user registration and authentication.
- Persistent sessions.
- Movie CRUD operations.
- Server-side ownership authorization.
- Dynamic movie catalog.
- Database seeding.
- Improved validation and error handling.
- Frontend and backend integration.
- Backend cloud deployment.
- Frontend cloud deployment.
- Manual production verification.

## 🔄 Milestone Comparison

| Feature | Milestone 1 | Milestone 2 |
|---|---|---|
| React frontend | Yes | Yes |
| Responsive design | Yes | Yes |
| Movie search | Yes | Yes |
| Genre filtering | Yes | Yes |
| Movie sorting | Yes | Yes |
| Movie collections | Yes | Yes |
| Movie data source | Local JavaScript | MongoDB Atlas |
| Express backend | No | Yes |
| REST API | No | Yes |
| Real authentication | No | Yes |
| Password hashing | No | Yes |
| Persistent sessions | No | Yes |
| Movie creation | No | Yes |
| Movie editing | No | Yes |
| Movie deletion | No | Yes |
| Ownership authorization | No | Yes |
| Cloud database | No | Yes |
| Dynamic About statistics | No | Yes |
| Frontend deployment | Yes | Yes |
| Backend deployment | No | Yes |

## 🤖 AI Assistance

AI tools were used to support development, code generation, debugging, code improvements, testing guidance, database configuration, deployment troubleshooting, and documentation.

See [AI-USE.md](./AI-USE.md) for the complete AI usage declaration.

Previous AI usage documentation:

[AI-USE-MILESTONE-1.md](./AI-USE-MILESTONE-1.md)

## 🎓 Project Information

- Project Name: CineVerse
- Project Type: University Group Project
- Current Milestone: 2
- Architecture: MERN Stack
- Frontend Hosting: Render Static Site
- Backend Hosting: Render Web Service
- Database Hosting: MongoDB Atlas
- Team: Areej, Waed, and Sara
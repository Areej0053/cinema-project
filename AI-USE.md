# AI Usage Documentation — CineVerse

## 1. Project Information

- **Project Name:** CineVerse — Movie Discovery Web Application
- **Project Type:** University Group Project
- **Milestones:** 1 and 2
- **Team Members:** Areej, Waed, and Sara
- **AI Tool:** ChatGPT (OpenAI)
- **Technology Stack:** MERN
- **Deployment Platforms:** Render and MongoDB Atlas

## 2. Previous AI Usage Documentation

The earlier AI usage documentation has been preserved,
including Milestone 1 and the initial stages of Milestone 2.

[View Previous AI Usage Documentation](./AI-USE-MILESTONE-1.md)

This document provides an updated record of AI assistance
throughout the project, including development, integration,
database configuration, debugging, testing, deployment,
and documentation.

## 3. Purpose of AI Assistance

ChatGPT was used as a learning and development assistant
throughout the development of CineVerse.

AI assistance supported:

- Understanding programming concepts.
- Generating and reviewing code.
- Troubleshooting technical problems.
- Improving user interfaces.
- Integrating frontend and backend functionality.
- Understanding authentication and authorization.
- Configuring databases.
- Reviewing security considerations.
- Managing Git and GitHub.
- Preparing testing scenarios.
- Deploying the application.
- Writing project documentation.

AI-generated code and suggestions were manually
incorporated into the project.

The team remains responsible for understanding, reviewing,
testing, and maintaining the final application.

## 4. Milestone 1 — Frontend Development

### 4.1 Project Setup

ChatGPT provided guidance for:

- Creating a React application using Vite.
- Organizing the project structure.
- Understanding React components.
- Managing GitHub branches.
- Combining team members' contributions.
- Resolving merge conflicts.

### 4.2 Movie Discovery

AI assistance was used for:

- Movie cards.
- Movie details pages.
- Movie collections.
- Search functionality.
- Genre filtering.
- Movie sorting.
- Component reusability.
- Navigation between pages.

### 4.3 Authentication Interfaces

AI provided explanations and code suggestions for:

- Login forms.
- Registration forms.
- Email validation.
- Password validation.
- Password visibility controls.
- Form feedback.

Authentication in Milestone 1 was frontend-only.

### 4.4 User Interface

AI assistance supported:

- Responsive page layouts.
- CSS styling.
- Navigation header.
- About page.
- Movie discovery interface.
- Consistent cinematic visual design.

### 4.5 Deployment

AI provided guidance for:

- Render Static Site configuration.
- GitHub integration.
- Production build commands.
- React Router rewrite rules.
- Deployment troubleshooting.

### 4.6 Milestone 1 Team Responsibilities

| Team Member | Responsibilities |
|---|---|
| Areej | Login and registration interfaces, validation, integration, testing, and deployment |
| Waed | Explore page, movie cards, movie data, search, filtering, and sorting |
| Sara | Navigation header and About page |

### 4.7 Milestone 1 Limitations

At the end of Milestone 1, CineVerse used a local
JavaScript movie dataset.

Authentication interfaces performed frontend validation only.

Real authentication, backend functionality, database
integration, and authorization were implemented in
Milestone 2.

## 5. Milestone 2 — Full-Stack Development

Milestone 2 extended CineVerse into a full-stack application
using MongoDB, Express.js, React, and Node.js.

### 5.1 Team Responsibilities

| Team Member | Main Responsibilities |
|---|---|
| Areej | Authentication, authorization, security, system integration, database setup, testing, and deployment |
| Sara | Backend development, MongoDB models, and movie CRUD API operations |
| Waed | Frontend development, movie components, dynamic movie data, and API integration |

AI assistance was used to support the integration and
improvement of the team members' contributions.

### 5.2 Authentication

ChatGPT provided explanations, implementation guidance,
and generated code for:

- Creating the User model.
- User registration.
- Password hashing using bcrypt.
- User login.
- User logout.
- Retrieving the currently authenticated user.
- Express session configuration.
- MongoDB session storage.
- HTTP-only cookies.
- Authentication middleware.
- React authentication context.
- Protected routes.
- Authentication-related validation.
- Navigation based on authentication status.

### 5.3 Authorization and Ownership

AI assistance supported the implementation of:

- Movie ownership references.
- Backend ownership verification.
- Authentication requirements for movie creation.
- Owner-only movie updates.
- Owner-only movie deletion.
- Frontend ownership checks.
- Conditional display of movie management controls.

AI also explained the difference between authentication
and authorization.

Authentication determines the identity of a user.

Authorization determines which operations that user
is permitted to perform.

### 5.4 Backend Integration

ChatGPT assisted with:

- Reviewing the Express server structure.
- Integrating the authentication and backend branches.
- Reviewing database configuration.
- Updating the Movie model.
- Improving movie CRUD controllers.
- Protecting movie routes.
- Configuring middleware.
- Improving error handling.
- Improving server-side validation.
- Reviewing package dependencies.
- Resolving compatibility issues.
- Resolving connect-mongo compatibility issues.

### 5.5 Frontend API Integration

AI assistance was used for:

- Connecting React to the Express API.
- Creating and improving API request functions.
- Fetching movie records from MongoDB.
- Replacing local movie data with API responses.
- Updating the Explore page.
- Updating the Movie Details page.
- Supporting MongoDB document IDs.
- Preserving movie collections.
- Preserving search, filtering, and sorting.
- Implementing loading, error, and empty states.

### 5.6 Movie CRUD Interfaces

AI-generated code and suggestions supported:

- Add Movie page.
- Edit Movie page.
- Reusable MovieForm component.
- Delete Movie functionality.
- Delete confirmation.
- Form validation.
- Error feedback.
- Navigation after successful operations.
- Ownership-based movie management controls.

Server-side authentication and authorization were
implemented to prevent unauthorized movie management.

### 5.7 Database Configuration

ChatGPT provided step-by-step guidance for:

- Creating a MongoDB Atlas project.
- Creating a cloud database cluster.
- Configuring a database user.
- Restricting database permissions.
- Configuring network access.
- Preparing the database connection string.
- Configuring backend environment variables.
- Verifying the MongoDB connection.
- Troubleshooting database authentication errors.

Database credentials are stored privately and are
not included in this documentation.

### 5.8 MongoDB Connection Troubleshooting

During local development, MongoDB Atlas SRV DNS
resolution failed.

ChatGPT assisted with:

- Understanding DNS resolution errors.
- Checking MongoDB Atlas SRV records.
- Testing alternative DNS servers.
- Reviewing the connection string configuration.
- Troubleshooting database authentication.
- Providing a temporary local DNS workaround.

The backend successfully connected to MongoDB Atlas
using the temporary workaround.

The workaround is documented in README.md and is
not hard-coded into the production application.

### 5.9 Database Seeding

The original Milestone 1 dataset contained 43 movies.

ChatGPT generated and helped integrate the
`server/seedMovies.js` script to:

- Read the original movie dataset.
- Preserve movie information.
- Preserve the six original movie collections.
- Assign movies to an existing registered user.
- Import movie records into MongoDB.
- Prevent repeated imports when records already exist.

The script was executed locally, and the imported
movies were verified through the application.

The deployed application retrieves movies from
MongoDB instead of using the original local dataset.

### 5.10 Dynamic About Page

AI-generated code was used to update the About page.

The updated implementation:

- Retrieves movie records from the backend API.
- Calculates movie statistics dynamically.
- Displays loading and error states.
- Reflects the full-stack application architecture.
- Preserves the existing application design.

### 5.11 Security

ChatGPT provided security-related explanations and
implementation suggestions for:

- Password hashing.
- Session-based authentication.
- HTTP-only cookies.
- Production secure cookie settings.
- Cross-Origin Resource Sharing (CORS).
- Request origin validation for CSRF protection.
- Server-side authorization.
- Movie ownership verification.
- Sensitive environment variables.
- Git ignore configuration.
- Restricted MongoDB database permissions.
- MongoDB network access restrictions.
- Rotating sensitive credentials when necessary.
- Dependency vulnerability review.

These measures require continued human review and testing.

### 5.12 Code Quality and ESLint

ChatGPT assisted with identifying and resolving ESLint errors.

The main improvements included:

- Separating the authentication hook from the provider.
- Creating `client/src/context/useAuth.js`.
- Updating authentication imports.
- Improving asynchronous authentication checks.
- Correcting React effect-related state updates.
- Improving the Explore page data-loading process.
- Refactoring Edit Movie state handling.
- Removing trailing whitespace.
- Updating release year validation.
- Correcting the browser page title.

The final frontend ESLint command completed successfully.

### 5.13 Dependency Management

AI provided guidance for:

- Installing project dependencies.
- Reviewing npm audit results.
- Identifying vulnerable dependencies.
- Reviewing development and production dependencies separately.
- Updating the Nodemon development dependency.
- Avoiding unnecessary forced dependency updates.
- Running final dependency audits.
- Verifying the production build.

The frontend and backend dependency audits reported
zero known vulnerabilities at the time of final local testing.

### 5.14 Git and GitHub Integration

ChatGPT assisted with:

- Fetching team branches.
- Creating the Milestone 2 integration branch.
- Integrating authentication, backend, and frontend contributions.
- Resolving merge conflicts.
- Reviewing modified files.
- Identifying accidentally created duplicate files.
- Removing an obsolete Git repository reference.
- Checking that sensitive environment files were ignored.
- Preparing Git commits.
- Pushing the integration branch to GitHub.
- Preserving previous milestone documentation.

The Milestone 2 integration branch is:

`milestone-2-integration`

### 5.15 Documentation

AI-generated documentation drafts were used for:

- README.md.
- AI-USE.md.
- Installation instructions.
- Environment variable configuration.
- Application architecture.
- API endpoint documentation.
- Security documentation.
- Testing summaries.
- Deployment configuration.
- Milestone comparison.
- Final submission preparation.

The original Milestone 1 README was preserved separately as:

`README-MILESTONE-1.md`

The previous AI usage documentation was preserved as:

`AI-USE-MILESTONE-1.md`

## 6. Main Files Affected by AI Assistance

The following files were created, modified, reviewed,
or integrated with AI assistance.

### 6.1 Backend Files

- `server/server.js`
- `server/package.json`
- `server/package-lock.json`
- `server/config/db.js`
- `server/config/cors.js`
- `server/config/session.js`
- `server/models/User.js`
- `server/models/Movie.js`
- `server/controllers/authController.js`
- `server/controllers/movieController.js`
- `server/routes/authRoutes.js`
- `server/routes/movieRoutes.js`
- `server/middleware/requireAuth.js`
- `server/middleware/requireOwner.js`
- `server/middleware/csrfProtection.js`
- `server/seedMovies.js`

### 6.2 Frontend Files

- `client/index.html`
- `client/src/App.jsx`
- `client/src/main.jsx`
- `client/src/context/AuthContext.jsx`
- `client/src/context/useAuth.js`
- `client/src/components/Header.jsx`
- `client/src/components/ProtectedRoute.jsx`
- `client/src/components/MovieCard.jsx`
- `client/src/components/MovieCollection.jsx`
- `client/src/components/MovieForm.jsx`
- `client/src/pages/Login.jsx`
- `client/src/pages/Register.jsx`
- `client/src/pages/Explore.jsx`
- `client/src/pages/MovieDetails.jsx`
- `client/src/pages/AddMovie.jsx`
- `client/src/pages/EditMovie.jsx`
- `client/src/pages/About.jsx`
- `client/src/services/movieApi.js`
- `client/src/data/collections.js`
- `client/src/styles/movie-form.css`
- `client/public/default-poster.svg`

### 6.3 Configuration and Documentation

- `.gitignore`
- Environment variable configuration.
- `README.md`
- `README-MILESTONE-1.md`
- `AI-USE.md`
- `AI-USE-MILESTONE-1.md`

## 7. Examples of AI Assistance

The following are representative examples of tasks
for which AI assistance was requested.

| Task | AI Assistance |
|---|---|
| User authentication | Implementation guidance and generated code |
| Password hashing | Explanation and bcrypt integration |
| Session management | Configuration guidance and debugging |
| Movie ownership | Middleware implementation and explanations |
| Movie CRUD | Code suggestions and integration |
| React API integration | Request functions and component updates |
| MongoDB Atlas | Database configuration guidance |
| MongoDB DNS errors | Troubleshooting and temporary workaround |
| Movie seeding | Generated import script |
| ESLint errors | Error analysis and corrected React code |
| Dependency vulnerabilities | Audit analysis and dependency update commands |
| GitHub integration | Branch management and Git commands |
| Render deployment | Configuration and troubleshooting |
| Documentation | Generated and revised Markdown documentation |
| Testing | Manual test scenarios and verification guidance |

## 8. Human Review and Testing

AI-generated suggestions were manually applied
to the project.

Manual testing was performed using the application,
browser developer tools, VS Code, PowerShell,
MongoDB Atlas, and Render.

### 8.1 Completed Local Testing

| Test | Reported Result |
|---|---|
| MongoDB Atlas connection | Passed using local DNS workaround |
| Backend health endpoint | Passed |
| Initial movie import | Passed |
| Retrieval of 43 movies | Passed |
| User registration | Passed |
| User login | Passed |
| User logout | Passed |
| Session persistence after refresh | Passed |
| Incorrect password rejection | Passed |
| Duplicate email rejection | Passed |
| Movie creation | Passed |
| Movie retrieval | Passed |
| Movie editing | Passed |
| Movie deletion | Passed |
| Protected route navigation | Passed |
| Ownership restrictions | Passed |
| Unauthorized update rejection | Passed |
| Unauthorized delete rejection | Passed |
| Movie search | Passed |
| Genre filtering | Passed |
| Movie sorting | Passed |
| Movie collections | Passed |
| Related movies | Passed |
| Dynamic About page | Passed |
| Invalid movie ID handling | Verified |

Ownership testing was performed using two separate
registered accounts to verify that one user could
not modify another user's movie.

### 8.2 Code Verification

| Verification | Result |
|---|---|
| Frontend ESLint | Passed |
| Frontend production build | Passed |
| Frontend npm audit | 0 reported vulnerabilities |
| Backend npm audit | 0 reported vulnerabilities |
| Git whitespace verification | Passed |
| Sensitive backend environment file ignored by Git | Verified |

### 8.3 Additional Security Testing

ChatGPT provided testing instructions for:

- Unauthenticated movie creation.
- Unauthorized movie updates.
- Unauthorized movie deletion.
- Invalid movie IDs.
- Requests from unauthorized origins.
- Invalid movie release years.
- Server-side ownership enforcement.

Additional direct API tests were attempted.

Some exact HTTP response codes were not retained
in the testing records.

The application has not undergone a comprehensive
professional security audit.

## 9. Render Deployment

Milestone 2 required deployment of the React frontend
and Express backend, together with a hosted MongoDB database.

ChatGPT provided step-by-step deployment guidance.

### 9.1 Backend Deployment

The Express backend was deployed as a Render Web Service.

Deployment configuration:

- Root directory: `server`
- Build command: `npm ci`
- Start command: `npm start`
- Node.js version: 24
- Instance type: Free

AI assistance included:

- Selecting the correct GitHub repository.
- Selecting the Milestone 2 integration branch.
- Configuring the server root directory.
- Configuring build and start commands.
- Configuring production environment variables.
- Generating a secure session secret.
- Understanding production cookie settings.
- Reviewing deployment logs.
- Troubleshooting startup failures.

### 9.2 Frontend Deployment

The React frontend was deployed using the existing
Render Static Site.

Deployment configuration:

- Root directory: `client`
- Build command: `npm ci && npm run build`
- Publish directory: `dist`

AI assistance included:

- Selecting the Milestone 2 integration branch.
- Configuring the production API URL.
- Connecting the frontend to the deployed Express API.
- Reviewing React Router rewrite configuration.
- Preparing production verification steps.

### 9.3 Database Hosting

MongoDB Atlas is used to store:

- User accounts.
- Movie records.
- Authentication sessions.

AI provided guidance for configuring database permissions,
environment variables, and production network access.

Render outbound IP address ranges were added to the
MongoDB Atlas IP access list.

Unrestricted network access was not required.

### 9.4 Deployment Troubleshooting

During deployment, several technical issues
were encountered and resolved.

#### Issue 1: MongoParseError

The initial backend deployment failed because
the MongoDB connection string could not be parsed.

ChatGPT assisted with:

- Reviewing the connection string format.
- Identifying possible environment variable formatting problems.
- Copying the working local connection string.
- Updating the Render environment configuration.

The MongoParseError was resolved.

#### Issue 2: MongooseServerSelectionError

After correcting the connection string, the backend
could not establish a connection to MongoDB Atlas.

ChatGPT provided guidance for:

- Identifying a possible database network access issue.
- Locating Render outbound IP address ranges.
- Adding the required IP ranges to MongoDB Atlas.
- Redeploying the backend.

The backend deployment succeeded after the required
network access was configured.

#### Issue 3: Frontend and Backend Integration

ChatGPT assisted with configuring the frontend
environment variable:

```env
VITE_API_URL=https://cineverse-api-z96l.onrender.com/api
```

The deployed frontend successfully retrieved the
movie catalog from the deployed backend.

### 9.5 Deployment Results

| Service | Status |
|---|---|
| MongoDB Atlas | Connected |
| Express backend | Deployed |
| React frontend | Deployed |
| Frontend and backend integration | Working |
| Movie catalog retrieval | Verified |

## 10. Production URLs

### React Frontend

https://cinema-project-axjy.onrender.com/

### Express Backend

https://cineverse-api-z96l.onrender.com/

### REST API Base URL

https://cineverse-api-z96l.onrender.com/api

### API Health Check

https://cineverse-api-z96l.onrender.com/api/health

### GitHub Repository

https://github.com/Areej0053/cinema-project

## 11. Manual Production Testing

ChatGPT provided manual testing instructions
for the deployed CineVerse application.

### 11.1 Movie Discovery Testing

- Retrieval of the original 43 movies.
- Movie search.
- Genre filtering.
- Movie sorting.
- Movie details.
- Movie collections.
- Related movies.

### 11.2 Authentication Testing

- User registration.
- User login.
- User logout.
- Session persistence after refreshing.
- Authentication-based navigation.

### 11.3 Movie Management Testing

- Movie creation.
- Movie editing.
- Movie deletion.
- Database persistence.
- Ownership-based interface restrictions.

### 11.4 Navigation Testing

- Navigation between application pages.
- Direct route refresh.
- React Router navigation.

### 11.5 Production Testing Summary

The frontend and backend were successfully deployed.

Movie catalog retrieval was confirmed on the live website.

Completion of the remaining manual production
testing checklist was reported during the development process.

No automated end-to-end testing suite was used.

The team remains responsible for demonstrating the
required functionality during the final presentation.

## 12. Final Documentation and Submission Preparation

ChatGPT assisted with preparing:

- Final project README.md.
- Final AI-USE.md declaration.
- Previous milestone documentation.
- Live application URLs.
- API endpoint documentation.
- Installation instructions.
- Deployment configuration.
- Git commands for the final release.
- Submission requirements.
- Source-code archive preparation instructions.

The previous milestone documentation remains
available in the repository.

## 13. Nature of AI Assistance

ChatGPT provided:

- Technical explanations.
- Implementation guidance.
- Code generation.
- Code suggestions.
- Code review recommendations.
- Debugging assistance.
- Security recommendations.
- Database configuration guidance.
- Git and terminal commands.
- Deployment instructions.
- Testing scenarios.
- Documentation drafts.

AI-generated code was incorporated into the
application through the team's manual development workflow.

AI assistance was not limited to grammar correction
or documentation.

It also contributed directly to implementation,
integration, debugging, and technical problem-solving.

## 14. Limitations of AI Assistance

AI-generated code and suggestions may contain errors,
security issues, or compatibility problems.

A successful production build does not guarantee
that every application feature works correctly.

A dependency audit reporting zero vulnerabilities
does not guarantee that the application is completely secure.

Successful manual testing does not replace
comprehensive automated testing or security assessment.

The team remains responsible for:

- Understanding the submitted code.
- Reviewing AI-generated implementations.
- Correcting errors.
- Testing application functionality.
- Verifying security requirements.
- Maintaining the deployed application.
- Explaining individual contributions.
- Explaining application architecture.
- Presenting the project.
- Submitting the final application.

## 15. AI Usage Declaration

ChatGPT was used as a supporting learning and
development resource throughout Milestones 1 and 2
of the CineVerse project.

AI contributed technical explanations, generated code,
code corrections, implementation suggestions,
debugging assistance, database configuration guidance,
security recommendations, testing instructions,
deployment troubleshooting, and documentation drafts.

AI-generated code was incorporated into the application
through the team's manual development workflow.

The team acknowledges the use of AI-generated code
and remains responsible for understanding, reviewing,
testing, maintaining, presenting, and submitting
the final application.

Any additional AI assistance used during final submission
or further development should be documented.

---

## Project Summary

- **Project:** CineVerse
- **Milestones:** 1 and 2
- **Team:** Areej, Waed, and Sara
- **Architecture:** MERN Stack
- **Database:** MongoDB Atlas
- **Frontend Hosting:** Render Static Site
- **Backend Hosting:** Render Web Service
- **Deployment Status:** Completed
- **AI Tool:** ChatGPT (OpenAI)

### Live Application

https://cinema-project-axjy.onrender.com/

### Backend API

https://cineverse-api-z96l.onrender.com/api

### Source Code

https://github.com/Areej0053/cinema-project
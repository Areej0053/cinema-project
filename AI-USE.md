# AI Usage Documentation — CineVerse

## 1. Project Information

- **Project Name:** CineVerse — Movie Discovery Web Application
- **Project Type:** University Group Project
- **Milestones:** 1 and 2
- **Team Members:** Areej, Waed, and Sara
- **AI Tool:** ChatGPT (OpenAI)

## 2. Previous AI Usage Documentation

The earlier AI usage documentation has been preserved, including Milestone 1 and the initial stages of Milestone 2.

[View Previous AI Usage Documentation](./AI-USE-MILESTONE-1.md)

This updated document describes AI assistance throughout the project, including the latest integration, database setup, debugging, and testing activities.

## 3. Purpose of AI Assistance

ChatGPT was used as a learning and development assistant throughout the development of CineVerse.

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
- Writing project documentation.

AI-generated code and suggestions were manually incorporated into the project.

The team remains responsible for understanding, reviewing, testing, and maintaining the final application.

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

## 5. Milestone 2 — Full-Stack Development

Milestone 2 extended CineVerse into a MERN application using MongoDB, Express.js, React, and Node.js.

### 5.1 Team Responsibilities

| Team Member | Main Responsibilities |
|---|---|
| Areej | Authentication, authorization, security, system integration, database setup, testing, and deployment |
| Sara | Backend development, MongoDB models, and movie CRUD API operations |
| Waed | Frontend development, movie components, dynamic movie data, and API integration |

AI assistance was used to support the integration and improvement of the team members' contributions.

### 5.2 Authentication

ChatGPT provided explanations, implementation guidance, and generated code for:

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

AI also explained the difference between authentication and authorization.

Authentication determines the identity of a user.

Authorization determines which operations that user is permitted to perform.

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

Database credentials are stored privately and are not included in the repository.

### 5.8 MongoDB Connection Troubleshooting

During local development, MongoDB Atlas SRV DNS resolution failed.

ChatGPT assisted with:

- Understanding DNS resolution errors.
- Checking MongoDB Atlas SRV records.
- Testing alternative DNS servers.
- Reviewing the connection string configuration.
- Troubleshooting database authentication.
- Providing a temporary local DNS workaround.

The backend successfully connected to MongoDB Atlas using the temporary workaround.

The workaround is documented in README.md and is not hard-coded into the production application.

### 5.9 Database Seeding

The original Milestone 1 dataset contained 43 movies.

ChatGPT generated and helped integrate the `server/seedMovies.js` script to:

- Read the original movie dataset.
- Preserve movie information.
- Preserve the six original movie collections.
- Assign movies to an existing registered user.
- Import movie records into MongoDB.
- Prevent repeated imports when records already exist.

The script was executed locally, and the imported movies were verified through the application.

### 5.10 Dynamic About Page

AI-generated code was used to update the About page.

The updated implementation:

- Retrieves movie records from the backend API.
- Calculates movie statistics dynamically.
- Displays loading and error states.
- Reflects the full-stack application architecture.
- Preserves the existing application design.

### 5.11 Security

ChatGPT provided security-related explanations and implementation suggestions for:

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
- Rotating sensitive credentials when necessary.
- Dependency vulnerability review.

These measures require continued human review and testing.

### 5.12 Code Quality and ESLint

ChatGPT assisted with identifying and resolving ESLint errors.

The main improvements included:

- Separating the authentication hook from the authentication provider.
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

The final frontend and backend dependency audits reported zero known vulnerabilities at the time of testing.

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
- Preserving previous milestone documentation.

The main integration branch is:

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

The original Milestone 1 README was preserved separately as:

`README-MILESTONE-1.md`

The previous AI usage documentation was preserved as:

`AI-USE-MILESTONE-1.md`

## 6. Main Files Affected by AI Assistance

The following files were created, modified, reviewed, or integrated with AI assistance.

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

The following are representative examples of tasks for which AI assistance was requested:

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
| Documentation | Generated and revised Markdown documentation |
| Testing | Manual test scenarios and verification guidance |

## 8. Human Review and Testing

AI-generated suggestions were manually applied to the project.

Manual testing was performed using the application, browser developer tools, VS Code, PowerShell, and MongoDB Atlas.

### 8.1 Completed Local Testing

| Test | Result |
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

Ownership testing was performed using two separate registered accounts to verify that one user could not modify another user's movie.

### 8.2 Code Verification

| Verification | Result |
|---|---|
| Frontend ESLint | Passed |
| Frontend production build | Passed |
| Frontend npm audit | 0 reported vulnerabilities |
| Backend npm audit | 0 reported vulnerabilities |
| Git whitespace verification | Passed |
| Sensitive backend environment file ignored by Git | Verified |

### 8.3 Pending Verification

The following activities remain pending:

- Additional direct API security tests.
- CSRF request origin testing.
- Invalid movie ID testing.
- Additional server-side input validation testing.
- Final responsive design verification.
- Full-stack deployment on Render.
- Production authentication testing.
- Production cookie behavior verification.
- Production movie CRUD testing.
- Final submission preparation.

This section will be updated after the remaining activities are completed.

## 9. Deployment Assistance

ChatGPT provided guidance for preparing the deployment of CineVerse using:

- Render Static Sites for the React frontend.
- Render Web Services for the Express backend.
- MongoDB Atlas for cloud database storage.
- Production environment variables.
- Frontend API URL configuration.
- CORS configuration.
- Production cookie configuration.
- React Router rewrite rules.
- Backend health checks.

Milestone 2 production deployment and verification are pending at the time of this update.

## 10. Limitations of AI Assistance

AI-generated code and suggestions may contain errors, security issues, or compatibility problems.

A successful production build does not guarantee that all application functionality works correctly.

A dependency audit reporting zero vulnerabilities does not guarantee that the application is completely secure.

The team remains responsible for:

- Understanding the submitted code.
- Reviewing AI-generated implementations.
- Correcting errors.
- Testing application functionality.
- Verifying security requirements.
- Completing production deployment.
- Explaining the application during the project presentation.

## 11. AI Usage Declaration

ChatGPT was used as a supporting learning and development resource throughout Milestones 1 and 2 of CineVerse.

AI contributed technical explanations, generated code, code corrections, implementation suggestions, debugging assistance, database configuration guidance, security recommendations, testing instructions, and documentation drafts.

AI-generated code was incorporated into the application through the team's manual development workflow.

The team acknowledges the use of AI-generated code and remains responsible for understanding, reviewing, testing, maintaining, presenting, and submitting the final application.

This documentation will be updated if additional AI assistance is used during deployment, testing, or final submission.

---

**Project:** CineVerse

**Milestones:** 1 and 2

**Team:** Areej, Waed, and Sara

**AI Tool:** ChatGPT (OpenAI)
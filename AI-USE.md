# AI Usage Documentation — CineVerse

## 1. Project Information

- **Project Name:** CineVerse — Movie Discovery Web Application
- **Project Type:** University Group Project
- **Milestones:** 1 and 2
- **Team Members:** Areej, Waed, and Sara
- **AI Tool:** ChatGPT (OpenAI)

## 2. Purpose of AI Assistance

During the development of CineVerse, ChatGPT was used as a learning and development assistant to support problem-solving, code implementation, debugging, user interface improvements, system integration, and project documentation.

AI assistance helped the team understand development concepts, troubleshoot technical issues, and improve the overall quality of the application.

---

## 3. Milestone 1 — Frontend Development

### 3.1 Project Setup and GitHub

AI assistance was used for:

- Understanding React and Vite project structure.
- Managing GitHub repositories and branches.
- Creating commits and pull requests.
- Combining work from multiple team members.
- Resolving merge conflicts.
- Running development and production builds.

### 3.2 React Development

AI provided explanations and code suggestions for:

- React components and JSX.
- React Router navigation.
- Movie cards and movie details pages.
- Movie collections and expandable sections.
- Search, filtering, and sorting functionality.
- Component organization and reusability.
- Login and registration form validation.

### 3.3 User Interface and Design

AI assisted with:

- Explore page layout.
- About page design.
- CineVerse header and branding.
- Login and registration interfaces.
- Responsive layouts for mobile devices.
- CSS styling and visual consistency.

### 3.4 Debugging and Testing

AI was used to assist with:

- Identifying and fixing React development errors.
- Understanding terminal messages.
- Reviewing frontend validation.
- Testing application navigation.
- Running production builds.
- Troubleshooting Git and deployment issues.

### 3.5 Deployment

AI provided guidance for deploying CineVerse using Render, including:

- Build and publish settings.
- React Router rewrite configuration.
- GitHub integration.
- Deployment verification.

### 3.6 Team Responsibilities

| Team Member | Main Responsibilities |
|---|---|
| Areej | Login and registration interfaces, validation, project integration, testing, and deployment |
| Waed | Explore page, movie cards, movie data, searching, filtering, and sorting |
| Sara | Navigation header and About page |

### 3.7 Verification and Testing

Milestone 1 testing included:

- Navigation between application pages.
- Movie search, filtering, and sorting.
- Expandable movie collections.
- Movie details and related movie navigation.
- Login and registration form validation.
- Responsive page layouts.
- Production build verification.
- Deployment checks.

### 3.8 Milestone 1 Limitations

At the end of Milestone 1, CineVerse used a local JavaScript movie dataset. Authentication interfaces performed frontend validation only.

Real authentication, database integration, and backend functionality were planned for Milestone 2.

---

## 4. Milestone 2 — Full-Stack Development

Milestone 2 focused on extending the existing CineVerse application into a full-stack application using MongoDB, Express.js, React, and Node.js.

### 4.1 Team Responsibilities

| Team Member | Main Responsibilities |
|---|---|
| Areej | Authentication, authorization, session management, security, and system integration |
| Sara | Backend development, MongoDB integration, Movie model, and CRUD API operations |
| Waed | Frontend API integration, movie components, and dynamic movie data |

Additional improvements were integrated with AI assistance.

### 4.2 Authentication and Authorization

**Team Member:** Areej

ChatGPT was used to provide implementation guidance, code suggestions, and explanations for:

- Creating the Mongoose User model.
- Implementing user registration.
- Password hashing using bcrypt.
- Implementing login and logout.
- Retrieving the currently authenticated user.
- Configuring session-based authentication.
- Configuring MongoDB session storage.
- Configuring CORS and HTTP cookies.
- Developing authentication middleware.
- Developing movie ownership middleware.
- Implementing CSRF protection.
- Creating the React authentication context.
- Connecting login and registration pages to the authentication API.
- Updating navigation based on authentication status.
- Implementing protected routes.
- Configuring environment variables.
- Preparing authentication and security testing scenarios.

### 4.3 Backend Integration

ChatGPT was used to review Sara's backend implementation and assist with integrating it with the authentication and authorization features.

Areas of assistance included:

- Reviewing the Express server structure.
- Reviewing the MongoDB connection configuration.
- Integrating backend and authentication branches.
- Resolving Git merge conflicts.
- Installing authentication dependencies.
- Fixing connect-mongo compatibility.
- Updating the Movie model.
- Adding the movie ownership field.
- Improving movie CRUD operations.
- Protecting movie routes using authentication and ownership middleware.
- Improving input validation and error handling.
- Configuring CORS, sessions, and CSRF protection.
- Adding support for movie collections.
- Simplifying code and comments.
- Checking JavaScript syntax and module imports.

### 4.4 Frontend Integration

ChatGPT assisted with reviewing Waed's frontend implementation and connecting the existing React application to the backend API.

Areas of assistance included:

- Integrating the frontend branch.
- Updating the movie API service.
- Retrieving movie data from the backend.
- Replacing static movie data with API requests.
- Updating the Explore page.
- Updating the Movie Details page.
- Connecting movie collections to database records.
- Preserving search, filtering, and sorting functionality.
- Updating movie navigation to use MongoDB document IDs.
- Implementing loading, error, and empty states.
- Displaying movie management actions according to ownership.

### 4.5 Movie CRUD Interfaces

AI-generated code suggestions and implementation guidance were used to develop:

- Add Movie page.
- Edit Movie page.
- Reusable MovieForm component.
- Delete Movie functionality.
- Movie deletion confirmation.
- Movie form validation.
- Form submission feedback.
- Protected movie management routes.
- Frontend ownership checks.
- Navigation after successful movie creation, updating, or deletion.

Server-side authentication and authorization were also implemented to prevent unauthorized movie management.

### 4.6 User Interface Improvements

AI assistance was used for:

- Styling the Add Movie and Edit Movie pages.
- Improving movie management buttons.
- Styling form inputs and validation messages.
- Creating a default movie poster.
- Handling missing or unavailable movie images.
- Maintaining the existing CineVerse dark theme.
- Adding responsive CSS rules.

### 4.7 Git and System Integration

AI provided step-by-step guidance for:

- Fetching team members' branches.
- Creating the milestone-2-integration branch.
- Merging authentication, backend, and frontend implementations.
- Resolving integration conflicts.
- Reviewing modified and newly created files.
- Preparing Git commits.
- Troubleshooting PowerShell commands.
- Protecting sensitive environment variables from Git tracking.

### 4.8 Debugging and Dependency Management

ChatGPT assisted with:

- Resolving backend dependency compatibility issues.
- Identifying missing frontend files.
- Resolving unresolved module imports.
- Troubleshooting Vite production build errors.
- Reviewing npm security audit results.
- Providing commands to address dependency vulnerabilities.
- Preparing build verification steps.

---

## 5. Files Affected by AI Assistance

The following lists include the main files created or modified with AI assistance during Milestone 2.

### 5.1 Backend

- server/server.js
- server/package.json
- server/package-lock.json
- server/config/db.js
- server/config/session.js
- server/models/User.js
- server/models/Movie.js
- server/controllers/authController.js
- server/controllers/movieController.js
- server/routes/authRoutes.js
- server/routes/movieRoutes.js
- Authentication and authorization middleware files.

### 5.2 Frontend

- client/src/App.jsx
- client/src/main.jsx
- client/src/context/AuthContext.jsx
- client/src/components/Header.jsx
- client/src/components/ProtectedRoute.jsx
- client/src/components/MovieCard.jsx
- client/src/components/MovieCollection.jsx
- client/src/components/MovieForm.jsx
- client/src/pages/Login.jsx
- client/src/pages/Register.jsx
- client/src/pages/Explore.jsx
- client/src/pages/MovieDetails.jsx
- client/src/pages/AddMovie.jsx
- client/src/pages/EditMovie.jsx
- client/src/services/movieApi.js
- client/src/data/collections.js
- client/src/styles/movie-form.css
- client/public/default-poster.svg

### 5.3 Configuration and Documentation

- .gitignore
- Environment variable configuration.
- README.md
- AI-USE.md

---

## 6. Nature of AI Assistance

ChatGPT provided:

- Technical explanations.
- Implementation guidance.
- Code generation and suggestions.
- Code review recommendations.
- Debugging assistance.
- Security recommendations.
- Git and terminal commands.
- Documentation drafts.
- Testing and deployment guidance.

AI-generated code was used and adapted within the project, including integration with the existing CineVerse application.

The team manually incorporated the changes into the project through its development workflow.

---

## 7. Human Review and Testing

The team remains responsible for reviewing the generated code, understanding its functionality, identifying errors, and verifying the final implementation.

### 7.1 Completed Verification

- Frontend dependency installation.
- Backend JavaScript syntax checks.
- Backend module import checks.
- Git branch integration.
- Resolution of frontend build errors.
- Successful frontend production build.
- Review of npm security audit results.

### 7.2 Pending Verification

The following testing activities remain pending:

- MongoDB Atlas connection verification.
- User registration and password storage.
- Login and logout functionality.
- Session persistence.
- Authentication cookie behavior.
- Movie creation, retrieval, updating, and deletion.
- Movie ownership enforcement.
- Unauthorized access prevention.
- CSRF protection testing.
- Combined search, filtering, and sorting with live data.
- Responsive interface verification.
- Final dependency audit verification.
- Full-stack deployment on Render.
- Production environment testing.

This section will be updated after the remaining testing and deployment activities are completed.

---

## 8. Limitations

AI-generated suggestions and code may contain errors, security issues, or compatibility problems that require human review and modification.

Although authentication, authorization, database integration, and movie CRUD functionality have been implemented for Milestone 2, their complete runtime behavior has not yet been verified against the team's MongoDB Atlas database.

A successful frontend production build does not guarantee that all backend and database operations work correctly.

The team is responsible for completing the required testing before submitting the application.

---

## 9. AI Usage Declaration

ChatGPT was used as a supporting learning and development resource throughout Milestones 1 and 2 of the CineVerse project.

AI contributed technical explanations, generated code, implementation suggestions, debugging assistance, interface improvements, security recommendations, and documentation drafts.

The team acknowledges the use of AI-generated code and remains responsible for understanding, reviewing, testing, maintaining, and submitting the final application.

This documentation will be updated if additional AI assistance is used during testing, deployment, or final submission.

---

**Project:** CineVerse

**Milestones:** 1 and 2

**Team:** Areej, Waed, and Sara

**AI Tool:** ChatGPT (OpenAI)

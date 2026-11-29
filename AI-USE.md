# AI Usage Documentation — CineVerse

## 1. Project Information

**Project Name:** CineVerse — Movie Discovery Web Application

**Project Type:** University Group Project

**Milestone:** 1

**Team Members:** Areej, Waed, and Sara

## 2. Purpose of AI Assistance

During the development of CineVerse, AI tools were used as development assistants to support learning, problem-solving, code implementation, debugging, user interface improvements, and project documentation.

AI assistance helped the team understand development concepts, troubleshoot technical issues, and improve the overall quality of the application.

## 3. AI Tools Used

**ChatGPT (OpenAI)**

ChatGPT was used to provide explanations, code suggestions, debugging guidance, UI/UX recommendations, and documentation support.

## 4. Areas Where AI Was Used

### 4.1 Project Setup and GitHub

AI assistance was used to explain:

- React and Vite project structure.
- GitHub repositories, branches, commits, and pull requests.
- How to combine work from multiple team members.
- How to resolve merge conflicts.
- How to test and build the application.

### 4.2 React Development

AI provided guidance and code suggestions for:

- React components and JSX.
- React Router navigation.
- Movie cards and movie details pages.
- Movie collections and expandable sections.
- Search, filtering, and sorting functionality.
- Component organization and reusable interfaces.

### 4.3 User Interface and Design

AI helped improve:

- The Explore page layout.
- The About page design.
- The CineVerse header and branding.
- Login and registration interfaces.
- Responsive layouts for mobile devices.
- CSS styling and visual consistency.

### 4.4 Debugging and Testing

AI was used to assist with:

- Identifying and fixing React development errors.
- Understanding terminal messages.
- Reviewing frontend validation.
- Testing application navigation.
- Running production builds.
- Troubleshooting Git and deployment issues.

### 4.5 Deployment

AI provided step-by-step guidance for deploying CineVerse using Render, including:

- Build and publish settings.
- React Router rewrite configuration.
- GitHub integration.
- Deployment verification.

### 4.6 Documentation

AI assisted with preparing project documentation, including:

- README.md
- AI-USE.md
- Development and setup instructions
- Submission preparation

## 5. Team Responsibilities

| Team Member | Main Responsibilities |
|---|---|
| Areej | Login and registration interfaces, validation, project integration, testing, and deployment |
| Waed | Explore page, movie cards, movie data, searching, filtering, and sorting |
| Sara | Navigation header and About page |

Additional application improvements were integrated during the project development process with AI assistance.

## 6. Human Review and Testing

AI-generated suggestions and code were incorporated into the project through the development workflow.

The team remained responsible for reviewing the application, testing its functionality, resolving integration issues, and verifying the final results.

Testing included:

- Navigation between application pages.
- Movie search, filtering, and sorting.
- Expandable movie collections.
- Movie details and related movie navigation.
- Login and registration form validation.
- Responsive page layouts.
- Production build verification.
- Deployment checks.

## 7. Limitations

AI-generated suggestions may contain errors or require modifications before use.

CineVerse currently uses a local JavaScript movie dataset, and authentication interfaces perform frontend validation only.

Real authentication, database integration, and additional backend functionality are not part of the current implementation.

## 8. AI Usage Declaration

AI tools were used as supporting resources during the development of CineVerse Milestone 1.

AI contributed explanations, code suggestions, interface improvements, troubleshooting assistance, and documentation drafts.

The team is responsible for the final submitted project and its functionality.


---

**Project:** CineVerse

**Milestone:** 1

**Team:** Areej, Waed, Sara



# AI Usage Documentation – CineVerse

## Milestone 2 – Authentication and Authorization

**Team Member:** Areej  
**AI Tool:** OpenAI ChatGPT

### Purpose of AI Usage

ChatGPT was used as a learning and development assistant during the implementation of authentication and authorization features for the CineVerse project.

### Areas of AI Assistance

- Creating the Mongoose User model.
- Implementing user registration and password hashing using bcrypt.
- Implementing login, logout, and current user functionality.
- Configuring session-based authentication.
- Configuring MongoDB session storage and CORS.
- Developing authentication and movie ownership middleware.
- Preparing CSRF protection.
- Implementing the React authentication context.
- Connecting the login and registration pages to the authentication API.
- Updating navigation based on authentication status.
- Creating a protected route component.
- Configuring environment variables.
- Troubleshooting Git and PowerShell commands.
- Preparing authentication and security testing scenarios.

### Nature of AI Assistance

ChatGPT provided code examples, implementation guidance, technical explanations, troubleshooting suggestions, and security recommendations.

AI-generated code was used and adapted within the project, including integration with the existing CineVerse frontend structure.

### Verification and Testing

Frontend production builds were executed successfully during development.

Full backend authentication, session persistence, authorization, and security testing remain pending until the backend and database integration are available.

### Responsibility

The team member is responsible for reviewing, understanding, testing, and maintaining the submitted implementation.

This documentation will be updated if additional AI assistance is used during system integration, deployment, or final testing.

---

### Purpose of AI Usage

ChatGPT was used to help review Sara's backend code and integrate it with the authentication and authorization features.

### Areas of AI Assistance

- Reviewing the Express server and MongoDB connection.
- Integrating the backend and authentication branches.
- Resolving Git merge conflicts.
- Installing authentication dependencies.
- Fixing connect-mongo compatibility.
- Updating the Movie model and ownership field.
- Improving movie CRUD operations.
- Protecting movie routes using authentication and ownership middleware.
- Improving input validation and error handling.
- Configuring CORS, sessions, and CSRF protection.
- Simplifying code and comments.
- Checking JavaScript syntax and module imports.

### Affected Files

- `.gitignore`
- `server/server.js`
- `server/package.json`
- `server/package-lock.json`
- `server/config/db.js`
- `server/config/session.js`
- `server/models/Movie.js`
- `server/controllers/movieController.js`
- `server/routes/movieRoutes.js`

### Verification and Testing

The backend changes were applied manually. Syntax and import checks were performed during development.

Full authentication, movie CRUD, session persistence, and ownership testing are still pending access to the team's MongoDB Atlas database.

### Responsibility

The team remains responsible for understanding the code, testing its functionality, and fixing any issues before the final submission.
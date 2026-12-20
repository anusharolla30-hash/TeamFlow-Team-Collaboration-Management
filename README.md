# TeamFlow – Team Collaboration and Task Management System

## 1. Project Overview

TeamFlow is a full-stack web application designed to help teams organize projects, assign tasks, monitor progress and collaborate efficiently.

The application provides role-based access for three types of users: Administrators, Managers and Team Members.

It offers project management, task assignment, progress tracking, dashboard statistics and administrative monitoring through a responsive user interface.

## 2. Technology Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios
- React Router DOM
- Lucide React

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB
- Mongoose

**Authentication and Security**
- JSON Web Token (JWT)
- bcryptjs
- Helmet
- CORS

**Development and Testing Tools**
- Visual Studio Code
- Postman
- Git and GitHub
- MongoDB

## 3. User Roles

### Administrator
- View all projects and application users.
- Access the Administrator Panel.
- Monitor total users, projects and tasks.
- View registered users and their roles.
- Manage projects and tasks.

### Manager
- Create, view, edit and delete their own projects.
- Add team members to projects.
- View project members.
- Create and assign tasks to project members.
- Monitor task progress.
- Search, filter and sort projects and tasks.

### Team Member
- View projects they are associated with.
- View tasks assigned to them.
- Update the status of assigned tasks.
- Track personal work progress.

## 4. Main Features

### Authentication and Authorization
- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Protected application routes.
- Role-based access control.

### Project Management
- Create new projects.
- View project details and project lists.
- Edit existing projects.
- Delete projects.
- Assign team members to projects.
- Track project status and deadlines.
- Search projects by name.
- Filter projects by status.
- Sort projects by name and deadline.

### Task Management
- Create and assign tasks.
- Associate tasks with projects.
- Set task priority and due dates.
- View assigned tasks.
- Update task status.
- Search tasks by title.
- Filter tasks by status and priority.
- Sort tasks by due date.

### Dashboard
- Display project statistics.
- Display total and categorized task statistics.
- Provide an overview of project and task progress.

### Administrator Panel
- Separate Admin-only application section.
- Display total registered users.
- Display total projects and tasks.
- Show a list of registered users with their names, email addresses and roles.

### User Interface
- Responsive application layout.
- Role-based navigation.
- Reusable frontend components.
- Form validation.
- Success and error messages.
- Search, filtering and sorting controls.

## 5. Project Structure

```text
Task-Team-Collaboration-Management/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   ├── package-lock.json
│   └── index.html
│
├── ER Diagram/
│   └── database-er-diagram.png
│
├── screenshots/
│   ├── 01-login.png
│   ├── 02-manager-dashboard.png
│   ├── 03-projects.png
│   ├── 04-manager-tasks.png
│   ├── 05-team-member-tasks.png
│   ├── 06-register.png
│   ├── 07-api-testing.png
│   ├── 08-mongodb-database.png
│   └── 09-admin-panel.png
│
├── API_DOCUMENTATION.md
├── DATABASE_ER_DIAGRAM.md
├── DATABASE_SCHEMA.md
├── PROJECT_REQUIREMENTS_AND_USER_FLOW.md
├── SITEMAP_AND_WIREFRAMES.md
├── TEST_CASES.md
├── README.md
└── .gitignore
```

**Note:** The backend `.env` file contains local environment variables and is excluded from GitHub using `.gitignore`. Local helper scripts are also excluded.

## 6. Database Collections

The application uses MongoDB with three main collections.

### Users
Stores:
- Name
- Email
- Hashed password
- User role

### Projects
Stores:
- Project name
- Description
- Manager reference
- Project members
- Project status
- Deadline

### Tasks
Stores:
- Task title
- Description
- Project reference
- Assigned user reference
- Assigned-by user reference
- Priority
- Status
- Due date

MongoDB ObjectId references are used to establish relationships between users, projects and tasks.

Refer to `DATABASE_SCHEMA.md` and `DATABASE_ER_DIAGRAM.md` for the database design.

## 7. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB
- Visual Studio Code or another code editor
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/anusharolla30-hash/TeamFlow-Team-Collaboration-Management.git
cd TeamFlow-Team-Collaboration-Management
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder with the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/teamFlowDB
JWT_SECRET=replace_with_a_long_random_secret
```

Use your own strong secret value for JWT_SECRET.

Start the backend server:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### Step 3: Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

Make sure MongoDB is running before starting the backend.

## 8. API Endpoints

Base URL:

`http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /auth/register | Register a user |
| POST | /auth/login | Authenticate a user |
| GET | /users | Retrieve users according to role permissions |
| GET | /projects | Retrieve accessible projects |
| POST | /projects | Create a project |
| GET | /projects/:id | Retrieve project details |
| PUT | /projects/:id | Update a project |
| DELETE | /projects/:id | Delete a project |
| GET | /tasks | Retrieve accessible tasks |
| POST | /tasks | Create and assign a task |
| GET | /tasks/:id | Retrieve task details |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |
| GET | /dashboard | Retrieve dashboard statistics |

Protected endpoints require a valid JWT Bearer token.

For detailed request formats, responses and authorization information, refer to `API_DOCUMENTATION.md`.

## 9. Testing Performed

The following application workflows and checks have been performed:

- Manager and Team Member registration.
- User login and authentication.
- Invalid login handling.
- Duplicate email validation.
- Role-based access verification.
- Project creation and listing.
- Project editing.
- Adding team members to projects.
- Task creation and assignment.
- Team Member task visibility.
- Task status updates.
- Manager verification of updated task status.
- Project search, filtering and sorting.
- Task search, filtering and sorting.
- Administrator login and Admin Panel access.
- Protected route verification.
- Invalid JWT handling.
- Required-field validation.
- Frontend production build.
- Backend JavaScript syntax checks.

Detailed test cases and results are available in `TEST_CASES.md`.

## 10. Documentation

The project includes the following supporting documents:

| Document | Description |
|---|---|
| `PROJECT_REQUIREMENTS_AND_USER_FLOW.md` | Requirements analysis, user roles and user flows |
| `SITEMAP_AND_WIREFRAMES.md` | Application sitemap and screen wireframes |
| `API_DOCUMENTATION.md` | REST API endpoints and usage |
| `DATABASE_SCHEMA.md` | Database collections, fields and relationships |
| `DATABASE_ER_DIAGRAM.md` | Database ER diagram reference |
| `TEST_CASES.md` | Application testing and results |

## 11. Limitations and Future Enhancements

- Complete user-management operations for administrators.
- Task editing and deletion interface.
- Pagination for large project and task lists.
- Notifications and real-time collaboration.
- Advanced reporting and analytics.
- Cloud deployment and production configuration.

## 12. AI Assistance Disclosure

AI assistance was used during development for guidance, code suggestions, debugging and documentation preparation.

The application code, design decisions and implemented workflows should be reviewed and understood by the project developer. Third-party libraries are used according to their respective licenses.

## 13. Developer

**Project:** TeamFlow – Team Collaboration and Task Management System

**Repository:**  
https://github.com/anusharolla30-hash/TeamFlow-Team-Collaboration-Management

## 14. Application Screenshots

The following screenshots demonstrate the application's interface, role-based functionality, API testing and database connectivity.

### 14.1 Login Page

![Login Page](screenshots/01-login.png)

[View Login Screenshot](screenshots/01-login.png)

### 14.2 Manager Dashboard

![Manager Dashboard](screenshots/02-manager-dashboard.png)

[View Manager Dashboard Screenshot](screenshots/02-manager-dashboard.png)

### 14.3 Projects Page

This screenshot demonstrates project listing, search, filtering, sorting and project management actions.

![Projects Page](screenshots/03-projects.png)

[View Projects Screenshot](screenshots/03-projects.png)

### 14.4 Manager Tasks Page

This screenshot demonstrates task creation, assignment, search, filtering and sorting.

![Manager Tasks](screenshots/04-manager-tasks.png)

[View Manager Tasks Screenshot](screenshots/04-manager-tasks.png)

### 14.5 Team Member Tasks Page

This screenshot demonstrates assigned tasks and task status tracking from the Team Member account.

![Team Member Tasks](screenshots/05-team-member-tasks.png)

[View Team Member Tasks Screenshot](screenshots/05-team-member-tasks.png)

### 14.6 Registration Page

![Registration Page](screenshots/06-register.png)

[View Registration Screenshot](screenshots/06-register.png)

### 14.7 API Testing Evidence

![API Testing](screenshots/07-api-testing.png)

[View API Testing Screenshot](screenshots/07-api-testing.png)

### 14.8 MongoDB Database

![MongoDB Database](screenshots/08-mongodb-database.png)

[View MongoDB Database Screenshot](screenshots/08-mongodb-database.png)

### 14.9 Administrator Panel

This screenshot demonstrates the administrator dashboard, application statistics and registered users list.

![Administrator Panel](screenshots/09-admin-panel.png)

[View Administrator Panel Screenshot](screenshots/09-admin-panel.png)

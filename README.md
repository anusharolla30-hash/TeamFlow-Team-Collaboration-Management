# TeamFlow – Team Collaboration and Task Management System

## 1. Project Overview

TeamFlow is a full-stack web application designed to help teams organize projects, assign tasks, monitor progress and collaborate efficiently.

The application provides role-based access for Administrators, Managers and Team Members.

## 2. Technology Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios
- React Router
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

## 3. User Roles

### Administrator
- View all projects and users.
- Access application management functions.

### Manager
- Create and manage projects.
- View team members.
- Assign tasks to project members.
- Monitor task progress.

### Team Member
- View assigned tasks.
- Update task status.
- Track personal work progress.

## 4. Main Features

- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Role-based authorization.
- Project creation and listing.
- Task creation and assignment.
- Task priority and due dates.
- Task status updates.
- Dashboard statistics.
- Project and task search.
- Responsive user interface.

## 5. Project Structure

```text
Task-Team-Collaboration-Management/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## 6. Database Collections

### Users
Stores user name, email, hashed password and role.

### Projects
Stores project name, description, manager, members, status and deadline.

### Tasks
Stores task title, description, project reference, assigned user, assigning user, priority, status and due date.

## 7. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB
- Code editor such as Visual Studio Code

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/teamFlowDB
JWT_SECRET=replace_with_a_long_random_secret
```

Start the backend:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## 8. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | User login |
| GET | /api/users | Get users |
| GET | /api/projects | Get projects |
| POST | /api/projects | Create project |
| GET | /api/projects/:id | Get project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |
| GET | /api/tasks | Get tasks |
| POST | /api/tasks | Create task |
| GET | /api/tasks/:id | Get task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/dashboard | Dashboard statistics |

Protected endpoints require a JWT Bearer token.

## 9. Testing Performed

- User registration and login.
- Manager and Team Member role verification.
- Project creation.
- Adding team members to projects.
- Task creation and assignment.
- Team Member task visibility.
- Task status update.
- Manager verification of updated task status.
- Frontend production build.
- Backend syntax checks.

## 10. Limitations and Future Enhancements

- Complete administrator user-management interface.
- Project editing and deletion interface.
- Task editing and deletion interface.
- Advanced filtering, sorting and pagination.
- Notifications and real-time collaboration.
- Cloud deployment and production configuration.

## 11. AI Assistance Disclosure

AI assistance was used during development for guidance, code suggestions, debugging and documentation preparation. The application code and workflows should be reviewed and understood by the project developer.

## 12. Developer

TeamFlow – Task and Team Collaboration Management Web Application.

## 13. Application Screenshots

This section contains screenshots demonstrating the TeamFlow application's interface, functionality, API testing, and database connectivity.

### 13.1 Login Page

![Login Page](screenshots/01-login.png)

[View Login Screenshot](screenshots/01-login.png)

### 13.2 Manager Dashboard

![Manager Dashboard](screenshots/02-manager-dashboard.png)

[View Manager Dashboard Screenshot](screenshots/02-manager-dashboard.png)

### 13.3 Projects Page

![Projects Page](screenshots/03-projects.png)

[View Projects Screenshot](screenshots/03-projects.png)

### 13.4 Manager Tasks Page

![Manager Tasks](screenshots/04-manager-tasks.png)

[View Manager Tasks Screenshot](screenshots/04-manager-tasks.png)

### 13.5 Team Member Tasks Page

![Team Member Tasks](screenshots/05-team-member-tasks.png)

[View Team Member Tasks Screenshot](screenshots/05-team-member-tasks.png)

### 13.6 Registration Page

![Registration Page](screenshots/06-register.png)

[View Registration Screenshot](screenshots/06-register.png)

### 13.7 API Testing Evidence

![API Testing](screenshots/07-api-testing.png)

[View API Testing Screenshot](screenshots/07-api-testing.png)

### 13.8 MongoDB Database

![MongoDB Database](screenshots/08-mongodb-database.png)

[View MongoDB Database Screenshot](screenshots/08-mongodb-database.png)

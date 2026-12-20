# TeamFlow – Project Requirements and User Flow

## 1. Project Overview

TeamFlow is a full-stack web application designed to help teams organize projects, assign tasks, monitor progress, and collaborate efficiently. It provides role-based access for Administrators, Managers, and Team Members.

## 2. User Roles

### Administrator
- Has administrative access to the application.
- Can access protected administrative API operations.

### Manager
- Can register and log in.
- Can create and view projects.
- Can assign tasks to project members.
- Can monitor task progress.
- Can view dashboard statistics.

### Team Member
- Can register and log in.
- Can view assigned tasks.
- Can update the status of assigned tasks.
- Can track task progress.

## 3. Functional Requirements

1. User registration and login.
2. Secure password hashing and JWT authentication.
3. Role-based access control.
4. Project creation and project listing.
5. Task creation and assignment.
6. Task status updates.
7. Dashboard displaying project and task statistics.
8. Protected application routes.
9. Search functionality for projects and tasks.
10. API-based communication between frontend and backend.

## 4. Non-Functional Requirements

- **Security:** Password hashing and JWT-based authentication.
- **Usability:** Simple and user-friendly interface.
- **Performance:** Efficient API communication and database queries.
- **Maintainability:** Reusable React components and organized backend modules.
- **Responsiveness:** Interface adapts to different screen sizes.
- **Reliability:** Input validation and error handling.

## 5. User Flow

### Manager Flow

1. Open the TeamFlow application.
2. Register or log in.
3. Access the Manager Dashboard.
4. View project and task statistics.
5. Open the Projects page.
6. Create a new project.
7. Open the Tasks page.
8. Create a task and assign it to a project member.
9. Monitor the task status and progress.

### Team Member Flow

1. Open the TeamFlow application.
2. Register or log in.
3. Access the application dashboard.
4. Open the Tasks page.
5. View assigned tasks.
6. Update the status of a task.
7. The updated status becomes visible to the Manager.

### Authentication Flow

1. User opens the application.
2. User enters login credentials.
3. Backend validates the credentials.
4. Backend returns a JWT token after successful authentication.
5. Frontend stores the token and uses it for protected API requests.
6. Unauthorized users are redirected to the login page.

## 6. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT |
| Password Security | bcryptjs |
| API Testing | Postman |
| Version Control | Git and GitHub |

## 7. Database Overview

The application uses three main MongoDB collections:

- **Users:** Stores user details, email, hashed password, and role.
- **Projects:** Stores project information, manager, members, status, and deadline.
- **Tasks:** Stores task details, project reference, assigned user, priority, status, and due date.

## 8. Project Limitations

- A complete Administrator user interface is not implemented.
- Project editing and deletion are not available through the current frontend.
- Advanced filtering, sorting, and pagination can be added in future versions.
- Real-time notifications are not implemented.
- Deployment is not configured; the application currently runs locally.

## 9. Future Enhancements

- Complete Administrator dashboard.
- Project editing and member management interface.
- Advanced task filtering and pagination.
- Real-time notifications.
- Cloud deployment and automated testing.

## 10. Conclusion

TeamFlow provides a practical solution for managing projects and tasks through a role-based web application. It demonstrates frontend development, REST API integration, database management, authentication, authorization, and task progress tracking.
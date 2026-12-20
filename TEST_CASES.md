# TeamFlow – Test Cases and Results

## 1. Introduction

Testing was performed to verify the main functionality of the TeamFlow application, including authentication, project creation, task assignment, role-based access, and task progress updates.

## 2. Functional Test Cases

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC01 | Register a Manager account | Account created successfully | Manager account registered | PASS |
| TC02 | Register a Team Member account | Account created successfully | Team Member account registered | PASS |
| TC03 | Login with valid credentials | User redirected to dashboard | Login successful | PASS |
| TC04 | Login with incorrect credentials | Error message displayed | Incorrect login rejected | PASS |
| TC05 | Create a project as Manager | Project created successfully | Website Redesign created | PASS |
| TC06 | Display project list | Accessible projects displayed | Project displayed successfully | PASS |
| TC07 | Assign a task to a project member | Task created and assigned | Design Homepage assigned to Priya | PASS |
| TC08 | View assigned tasks as Team Member | Assigned tasks displayed | Task displayed successfully | PASS |
| TC09 | Update task status | Status updated successfully | Status changed to In Progress | PASS |
| TC10 | View updated task as Manager | Latest status displayed | In Progress displayed | PASS |
| TC11 | Frontend production build | Build completes successfully | Vite build completed | PASS |
| TC12 | Backend controller syntax checks | No syntax errors | Controller syntax checks completed | PASS |
| TC13 | Access protected page without login | Redirect to login | Redirected to Login page | PASS |
| TC14 | Team Member attempts to create a task | Task creation option restricted | New Task button hidden | PASS |
| TC15 | Register with an existing email | Duplicate account rejected | Email already registered message displayed | PASS |
| TC16 | Submit an empty task form | Required field validation displayed | Application requested required fields | PASS |
| TC17 | Access API with an invalid JWT token | Unauthorized response | HTTP 401 Unauthorized returned | PASS |

## 3. Security Testing

The application includes the following security measures:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected frontend routes.
- Role-based authorization.
- Server-side request validation.
- Helmet security middleware.

Invalid JWT token testing was performed successfully. The backend returned HTTP 401 Unauthorized with an appropriate error message.

## 4. Testing Conclusion

The main TeamFlow workflows were tested successfully using Manager and Team Member accounts.

Testing confirmed successful authentication, project creation, task assignment, task progress updates, protected route access, duplicate email prevention, empty form validation, and invalid token rejection.

The frontend production build and backend controller syntax checks were also completed successfully.


# TeamFlow – API Documentation

## 1. Introduction

TeamFlow provides REST APIs for user authentication, project management, task management, dashboard statistics, and user listing.

**Base URL:** `http://localhost:5000/api`

**Content-Type:** `application/json`

Most endpoints require a JWT access token.

### Authentication Header

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## 2. Authentication APIs

### Register User

- **Method:** POST
- **Endpoint:** `/auth/register`
- **Authentication:** Not required

Request body:

```json
{
  "name": "Priya Patil",
  "email": "priya@example.com",
  "password": "Password@123"
}
```

### Login User

- **Method:** POST
- **Endpoint:** `/auth/login`
- **Authentication:** Not required

Request body:

```json
{
  "email": "priya@example.com",
  "password": "Password@123"
}
```

The response contains a JWT token and user information.

## 3. Project APIs

All project endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/projects` | Get accessible projects |
| GET | `/projects/:id` | Get project details |
| POST | `/projects` | Create a project |
| PUT | `/projects/:id` | Update a project |
| DELETE | `/projects/:id` | Delete a project |

Project creation is restricted to Admin and Manager roles.

Example request:

```json
{
  "name": "Website Redesign",
  "description": "Redesign the company website.",
  "deadline": "2026-12-25",
  "status": "Active"
}
```

## 4. Task APIs

All task endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get accessible tasks |
| GET | `/tasks/:id` | Get task details |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

Task creation and deletion are restricted to Admin and Manager roles. Team Members can update their assigned task status.

Example request:

```json
{
  "title": "Design Homepage",
  "description": "Create a responsive homepage design.",
  "project": "PROJECT_ID",
  "assignedTo": "USER_ID",
  "priority": "High",
  "dueDate": "2026-12-25"
}
```

## 5. Dashboard API

### Get Dashboard Statistics

- **Method:** GET
- **Endpoint:** `/dashboard`
- **Authentication:** Required

Returns project and task statistics based on the logged-in user's role.

## 6. User API

### Get
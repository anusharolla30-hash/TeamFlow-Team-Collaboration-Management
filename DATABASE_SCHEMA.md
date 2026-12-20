# TeamFlow – Database Schema Documentation

## 1. Database Overview

TeamFlow uses MongoDB as its database and Mongoose as its Object Data Modeling (ODM) library.

**Database Name:** `teamFlowDB`

The database contains three main collections:

1. Users
2. Projects
3. Tasks

## 2. Users Collection

Stores information about registered users.

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique user ID |
| name | String | User's full name |
| email | String | Unique email address |
| password | String | Hashed password |
| role | String | Admin, Manager, or Team Member |
| createdAt | Date | Account creation date |
| updatedAt | Date | Last update date |

**Relationships:**
- A user can manage multiple projects.
- A user can belong to multiple projects.
- A user can be assigned multiple tasks.

## 3. Projects Collection

Stores project information.

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique project ID |
| name | String | Project name |
| description | String | Project description |
| manager | ObjectId | Reference to Users |
| members | Array of ObjectId | References to Users |
| status | String | Planning, Active, On Hold, Completed |
| deadline | Date | Project deadline |
| createdAt | Date | Project creation date |
| updatedAt | Date | Last update date |

**Relationships:**
- Each project has one manager.
- Each project can have multiple team members.
- Each project can contain multiple tasks.

## 4. Tasks Collection

Stores task information and assignments.

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique task ID |
| title | String | Task title |
| description | String | Task description |
| project | ObjectId | Reference to Projects |
| assignedTo | ObjectId | Reference to Users |
| assignedBy | ObjectId | Reference to Users |
| status | String | To Do, In Progress, Completed |
| priority | String | Low, Medium, High |
| dueDate | Date | Task deadline |
| createdAt | Date | Task creation date |
| updatedAt | Date | Last update date |

**Relationships:**
- Each task belongs to one project.
- Each task is assigned to one user.
- Each task records the user who assigned it.

## 5. Database Relationships

The database uses MongoDB ObjectId references to connect collections.

- Users and Projects: One-to-Many relationship through the manager field.
- Users and Projects: Many-to-Many relationship through the members array.
- Projects and Tasks: One-to-Many relationship.
- Users and Tasks: One-to-Many relationship through assignedTo.
- Users and Tasks: One-to-Many relationship through assignedBy.

## 6. Indexing

The application defines indexes to improve query performance:

- User email: Unique index.
- Project manager: Index.
- Project members: Index.
- Task project: Index.
- Task assignedTo: Index.
- Task status: Index.

## 7. Database Security

- Passwords are stored as bcrypt hashes.
- Password fields are excluded from normal user queries.
- MongoDB connection details are stored in environment variables.
- Mongoose schemas define validation rules and allowed values.

## 8. Conclusion

The TeamFlow database structure supports user authentication, project management, team membership, task assignment, and task progress tracking. MongoDB references maintain relationships between the collections.

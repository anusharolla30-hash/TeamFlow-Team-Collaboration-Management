

\# TeamFlow – Sitemap and Wireframes



\## 1. Sitemap



The sitemap represents the navigation structure of the TeamFlow application.



```text

TeamFlow Application

|

|-- Login

|   |-- User Authentication

|   |-- Registration Link

|

|-- Register

|   |-- Create User Account

|

|-- Protected Application

&#x20;   |

&#x20;   |-- Dashboard

&#x20;   |   |-- Project Statistics

&#x20;   |   |-- Task Statistics

&#x20;   |   |-- Progress Overview

&#x20;   |

&#x20;   |-- Projects

&#x20;   |   |-- View Projects

&#x20;   |   |-- Search Projects

&#x20;   |   |-- Filter and Sort

&#x20;   |   |-- Create Project

&#x20;   |   |-- Edit Project

&#x20;   |   |-- Delete Project

&#x20;   |

&#x20;   |-- Tasks

&#x20;   |   |-- View Tasks

&#x20;   |   |-- Search Tasks

&#x20;   |   |-- Filter and Sort

&#x20;   |   |-- Create and Assign Tasks

&#x20;   |   |-- Update Task Status

&#x20;   |

&#x20;   |-- Admin Panel (Admin Only)

&#x20;   |   |-- Total Users

&#x20;   |   |-- Total Projects

&#x20;   |   |-- Total Tasks

&#x20;   |   |-- Registered Users

&#x20;   |

&#x20;   |-- Logout

```



\## 2. User Roles and Navigation



| Role | Accessible Sections | Main Permissions |

|---|---|---|

| Administrator | Dashboard, Projects, Tasks, Admin Panel | View system information and manage projects and tasks |

| Manager | Dashboard, Projects, Tasks | Manage own projects and assign tasks |

| Team Member | Dashboard, Projects, Tasks | View assigned tasks and update task status |



\## 3. Login Page Wireframe



\*\*Purpose:\*\* Allow registered users to securely access the application.



```text

+--------------------------------------+

|               TEAMFLOW               |

|       Task \& Team Collaboration      |

|                                      |

|             Welcome Back             |

|                                      |

|           Email Address              |

|       \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]         |

|                                      |

|              Password                |

|       \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]         |

|                                      |

|          \[      Login      ]         |

|                                      |

|        Don't have an account?        |

|               Register               |

+--------------------------------------+

```



\## 4. Manager Dashboard Wireframe



\*\*Purpose:\*\* Provide an overview of projects and task progress.



```text

+------------------------------------------------+

| TEAMFLOW                   Manager    Logout   |

+-------------------+----------------------------+

| Dashboard         |          Dashboard          |

| Projects          |                            |

| Tasks             |  +----------+ +----------+ |

|                   |  | Projects | | Open     | |

|                   |  |    05    | | Tasks 08 | |

|                   |  +----------+ +----------+ |

|                   |                            |

|                   |  +----------+ +----------+ |

|                   |  | In       | | Completed| |

|                   |  | Progress | | Tasks    | |

|                   |  |    04    | |    10    | |

|                   |  +----------+ +----------+ |

|                   |                            |

|                   |       Recent Projects      |

+-------------------+----------------------------+

```



\## 5. Projects Page Wireframe



\*\*Purpose:\*\* Allow users to view projects and authorized users to manage them.



```text

+------------------------------------------------+

| TEAMFLOW                   Manager    Logout   |

+-------------------+----------------------------+

| Dashboard         |           Projects         |

| Projects          |                            |

| Tasks             |  \[ + New Project ]         |

|                   |                            |

|                   |  \[ Search Projects\_\_\_\_ ]   |

|                   |  \[ Status Filter ]         |

|                   |  \[ Sort By       ]         |

|                   |                            |

|                   |  Project Name | Status     |

|                   |  Website      | Active     |

|                   |  Mobile App   | Planning   |

|                   |                            |

|                   |  \[Edit] \[Delete]           |

+-------------------+----------------------------+

```



\## 6. Tasks Page Wireframe



\*\*Purpose:\*\* Support task assignment and progress tracking.



```text

+------------------------------------------------+

| TEAMFLOW                   Manager    Logout   |

+-------------------+----------------------------+

| Dashboard         |             Tasks          |

| Projects          |                            |

| Tasks             |  \[ + New Task ]            |

|                   |                            |

|                   |  \[ Search Tasks\_\_\_\_\_\_\_ ]   |

|                   |  \[ Status ] \[ Priority ]   |

|                   |  \[ Sort By ]               |

|                   |                            |

|                   |  Task Name | Priority      |

|                   |  Homepage  | High          |

|                   |  Testing   | Medium        |

|                   |                            |

|                   |  Assigned To | Status      |

+-------------------+----------------------------+

```



\## 7. Administrator Panel Wireframe



\*\*Purpose:\*\* Give administrators an overview of users and application activity.



```text

+------------------------------------------------+

| TEAMFLOW                    Admin     Logout   |

+-------------------+----------------------------+

| Dashboard         |      Administrator Panel   |

| Projects          |                            |

| Tasks             |  +----------+ +----------+ |

| Admin Panel       |  | Total    | | Total    | |

|                   |  | Users    | | Projects | |

|                   |  +----------+ +----------+ |

|                   |                            |

|                   |  +----------------------+  |

|                   |  | Total Tasks          |  |

|                   |  +----------------------+  |

|                   |                            |

|                   |       Registered Users     |

|                   |  Name | Email | Role       |

+-------------------+----------------------------+

```



\## 8. Responsive Design Considerations



\- Desktop: Sidebar navigation and multi-column dashboard cards.

\- Tablet: Flexible content layout and adjusted card arrangement.

\- Mobile: Adapted navigation, stacked dashboard cards and horizontally scrollable tables.

\- Forms and controls adjust to available screen width.



\## 9. Conclusion



The sitemap defines the application's navigation structure, while the wireframes describe the basic layout and placement of important interface elements. These designs provide a reference for the implemented TeamFlow application and its role-based user experience.




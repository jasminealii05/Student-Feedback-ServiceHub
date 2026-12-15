# Student Feedback ServiceHub

## 1. Project Description
Student Feedback ServiceHub is a web application that allows university students to submit feedback about courses, facilities, staff, and other university services. Administrators can review submitted feedback and update its status.

## 2. Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- SQLite
- bcrypt
- express-session

## 3. User Roles
### Student
- Register and log in.
- Submit feedback.
- View submitted feedback.
- Search and filter feedback.
- Log out.

### Admin
- Log in.
- View all submitted feedback.
- Search and filter feedback.
- Update feedback status.
- Delete feedback.
- Log out.

## 4. Main Project Journeys

### J1 – Browse and Discover
Students can view their submitted feedback and search or filter records. Administrators can view and search all feedback records and filter them by status.

### J2 – Create and Submit
Students submit feedback using a form containing a title, category, description, and optional rating. The server validates the submitted information and stores valid records in the SQLite database.

### J3 – Review and Update
Administrators review submitted feedback and update its status to Pending, In Progress, or Resolved. Administrators can also delete feedback records.

## 5. Installation and Setup

### Prerequisites
- Node.js
- npm
- Visual Studio Code

### Steps
1. Clone or download the project repository.
2. Open the project folder in Visual Studio Code.
3. Install dependencies:

   `npm.cmd install`

4. Create a `.env` file in the project root and add:

   `SESSION_SECRET=your_secret_here`

5. Start the server:

   `node backend/server.js`

6. Open the application:

   `http://localhost:3000/login.html`

### Admin Account Setup

To create an administrator account, configure the following environment variables in the `.env` file:
```env
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

Then run:
```bash
node backend/create-admin.js
```

## 6. Database
The application uses SQLite to store:
- User accounts.
- Feedback records.

Passwords are hashed using bcrypt before being stored.

## 7. API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register a student |
| POST | /api/auth/login | Log in |
| POST | /api/auth/logout | Log out |
| GET | /api/feedback | View student's feedback |
| POST | /api/feedback | Submit feedback |
| GET | /api/admin/feedback | View all feedback |
| PATCH | /api/admin/feedback/:id/status | Update feedback status |
| DELETE | /api/admin/feedback/:id | Delete feedback |

## 8. Validation and Security
- Server-side validation is applied to submitted feedback.
- Passwords are hashed using bcrypt.
- Session-based authentication is used.
- Student and administrator routes are protected by role-based authorization.
- The `.env` file is excluded from Git using `.gitignore`.

## 9. Course Information
**Course:** CSE362c / CSE5531  
**Semester:** Fall 2026  
**Project:** Student Feedback ServiceHub

## 10. Project Evidence

The evidence folder contains screenshots and test results for:

- User interface
- HTTP requests and responses
- Input validation
- Security and authorization
- Quality testing and defect diagnosis

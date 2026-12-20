# Cloud Incident Management System

A MERN stack web application for reporting, managing, assigning, tracking, and resolving technical incidents through a centralized dashboard.

## Project Overview

The Cloud Incident Management System helps teams manage technical incidents in an organized way. Users can report incidents, assign them to team members, update their status, and document resolution and post-mortem notes.

## Features

- **User Authentication:** Register and login using JWT authentication.
- **Incident Management:** Create, view, update, and delete incidents.
- **Severity Levels:** Low, Medium, High, and Critical.
- **Incident Status:** Open, Investigating, and Resolved.
- **Team Assignment:** Assign incidents to registered team members.
- **Resolution Notes:** Record how an incident was resolved.
- **Post-Mortem Notes:** Document incident analysis and lessons learned.
- **Dashboard:** View incident statistics and recent incidents.
- **Search and Filtering:** Find incidents using search and status filters.
- **Protected Routes:** Restrict API and application access to authenticated users.

## Technology Stack

| Area           | Technologies                   |
| -------------- | ------------------------------ |
| Frontend       | React, Vite, CSS               |
| Backend        | Node.js, Express.js            |
| Database       | MongoDB, Mongoose              |
| Authentication | JSON Web Token (JWT), bcryptjs |
| API Requests   | Axios                          |
| Testing        | Jest, Supertest                |
| Icons          | Lucide React                   |

## Project Structure

```text
IncidentTracker/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sohaamm6/IncidentTracker.git
cd IncidentTracker
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder using `.env.example` as a template.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| POST   | `/api/auth/register` | Register a user    |
| POST   | `/api/auth/login`    | Login              |
| GET    | `/api/auth/me`       | Get logged-in user |
| POST   | `/api/auth/logout`   | Logout             |

### Incidents

| Method | Endpoint             | Description          |
| ------ | -------------------- | -------------------- |
| POST   | `/api/incidents`     | Create an incident   |
| GET    | `/api/incidents`     | Get all incidents    |
| GET    | `/api/incidents/:id` | Get incident details |
| PUT    | `/api/incidents/:id` | Update an incident   |
| DELETE | `/api/incidents/:id` | Delete an incident   |

All incident routes require authentication.

### Team Members

| Method | Endpoint     | Description      |
| ------ | ------------ | ---------------- |
| GET    | `/api/users` | Get team members |

This endpoint also requires authentication.

## Testing

Run backend tests:

```bash
cd server
npm test
```

Build the frontend for production:

```bash
cd client
npm run build
```

## AI Development Tool

CodeZero AI IDE was used during the project planning phase to create a phased development plan. Implementation was reviewed and tested during development.

## Future Enhancements

- Role-based access control for administrators and team members.
- Email notifications for incident assignments and status changes.
- Incident activity history and audit logs.
- Advanced analytics and reporting.
- Automated cloud monitoring integrations.

## Author

Developed as part of the Software Developer Intern assessment for Frigga Cloud.

**Project:** Cloud Incident Management System  
**Repository:** https://github.com/sohaamm6/IncidentTracker

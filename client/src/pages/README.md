# Cloud Incident Management System

A MERN stack web application for reporting, tracking, assigning, and managing cloud incidents.

## Features

- User registration and login with JWT authentication.
- Secure password hashing.
- Create, view, update, and delete incidents.
- Incident severity levels: Low, Medium, High, Critical.
- Incident status tracking: Open, Investigating, Resolved.
- Assign incidents to team members.
- Add and update resolution notes.
- Add post-mortem notes to document root causes and lessons learned.
- Dashboard with incident statistics and recent incidents.
- Search and filter incidents.
- MongoDB database integration.

## Technology Stack

**Frontend**

- React
- Vite
- React Router
- Axios
- Lucide React
- CSS

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Testing and Development**

- Jest
- Supertest
- ESLint
- CodeZero AI IDE for planning and development assistance

## Project Structure

```text
IncidentTracker/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── app.js
│   ├── server.js
│   └── .env.example
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sohaamm6/IncidentTracker.git
cd IncidentTracker
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder using `.env.example` as a template.

Configure your environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## Testing

Run backend tests:

```bash
cd server
npm test
```

Run frontend lint:

```bash
cd client
npm run lint
```

Build the frontend for production:

```bash
cd client
npm run build
```

## API Overview

| Method | Endpoint             | Description          |
| ------ | -------------------- | -------------------- |
| POST   | `/api/auth/register` | Register a user      |
| POST   | `/api/auth/login`    | Log in               |
| GET    | `/api/auth/me`       | Get current user     |
| POST   | `/api/auth/logout`   | Log out              |
| GET    | `/api/incidents`     | List incidents       |
| POST   | `/api/incidents`     | Create an incident   |
| GET    | `/api/incidents/:id` | Get incident details |
| PUT    | `/api/incidents/:id` | Update an incident   |
| DELETE | `/api/incidents/:id` | Delete an incident   |
| GET    | `/api/users`         | List team members    |

Protected endpoints require a valid authentication token.

## Security Notes

- Environment variables are stored in `.env`.
- `.env` files and `node_modules` are excluded from Git.
- Never publish database credentials or JWT secrets.
- Use `.env.example` as the configuration template.

## Future Enhancements

- Role-based access control.
- Email notifications.
- Incident activity history.
- Advanced analytics and reporting.
- Deployment to a cloud hosting platform.

## Author

Developed as a MERN stack software development internship assessment project.

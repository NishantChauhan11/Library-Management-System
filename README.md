# Library Management System

A full-stack Library Management System developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

This project was developed as a learning project to understand how a real-world library management application works, including authentication, book management, issue and return tracking, dashboards, and frontend-backend integration.

## Live Demo

**Frontend:** https://library-management-system-brown-delta.vercel.app

**Backend API:** https://library-management-backend-tayb.onrender.com

## Features

### Authentication
- User registration and login.
- Email OTP verification.
- JWT-based authentication.
- Role-based access for Admin and Users.
- Protected routes.

### Admin Dashboard
- Manage library books.
- Manage registered users.
- Monitor book issue and return activities.
- Manage library fines and fine settings.
- Access library management information through a dedicated dashboard.

### User Dashboard
- User registration and login.
- Access the user dashboard.
- View library-related information.
- Access book-related functionality.
- Manage personal library activities.

### Library Management
- Book management operations.
- Book issue and return tracking.
- Search and filtering functionality.
- Fine management.
- Database-backed information management.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT |
| Email Service | Nodemailer |
| API | REST API |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## Project Structure

```text
Library-Management-System/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── admin/
│   │   ├── user/
│   │   ├── pages/
│   │   └── shared/
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/NishantChauhan11/Library-Management-System.git
cd Library-Management-System
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` directory with the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
```

Start the backend server:

```bash
npm start
```

The backend will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at:

`http://localhost:5173`

## Deployment

The application is deployed using separate hosting platforms for the frontend and backend.

| Component | Hosting Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

**Frontend:** https://library-management-system-brown-delta.vercel.app

**Backend:** https://library-management-backend-tayb.onrender.com

## Learning Outcomes

Through this project, I gained practical exposure to:

- Understanding the MERN Stack development workflow.
- Building frontend interfaces using React.js.
- Developing backend APIs using Node.js and Express.js.
- Connecting frontend and backend applications.
- Working with MongoDB and Mongoose.
- Understanding REST API integration.
- Implementing authentication and authorization.
- Working with CRUD operations.
- Understanding book issue and return workflows.
- Deploying frontend and backend applications separately.

## License

This project is intended for educational and learning purposes.
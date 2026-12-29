# CareerTrack – Smart Job Application Tracker

A MERN Stack web application designed to manage job applications, track interview progress, organize career tasks, and analyze job search performance.

## Features

- **User Authentication** – Secure registration and login using JWT.
- **Dashboard** – View application statistics and recent activities.
- **Application Management** – Add, edit, delete, and track job applications.
- **Application Pipeline** – Manage application stages using a Kanban board.
- **Interview Management** – Schedule and manage interviews.
- **Calendar** – Track upcoming interviews.
- **Career Analytics** – View application statistics and company-wise performance.
- **Task Manager** – Create, edit, complete, delete, and filter tasks.
- **Account Settings** – Update profile and change password.

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- React Router
- Framer Motion

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```text
CareerTrack/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── pages/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── postman/
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/shenbamurugan-cyber/CareerTrack.git
cd CareerTrack
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Future Improvements

- AI-powered job recommendations
- Email notifications
- Advanced career analytics
- Deployment and production optimization

## Author

**Shenba Murugan**

GitHub: https://github.com/shenbamurugan5-coder

LinkedIn: https://www.linkedin.com/in/shenbamurugan

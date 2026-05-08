# Hacker News Scraper - MERN Stack Assignment

A full-stack web application that scrapes the top stories from Hacker News, allows users to register/login, and provides functionality to bookmark favorite stories.

## Features

- **Web Scraper**: Automatically scrapes the top 10 stories from Hacker News on server start.
- **Authentication**: Secure JWT-based registration and login system.
- **Story Feed**: Displays scraped stories with points, author, and posting time.
- **Manual Scrape**: Trigger fresh scraping via a "Refresh Feed" button.
- **Bookmarks**: Logged-in users can bookmark stories and view them on a dedicated protected page.
- **Pagination**: Browse through stories with a clean pagination system (Bonus feature).
- **Modern UI**: Built with React, Tailwind CSS, and Lucide icons for a clean, responsive experience.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Axios, Lucide React.
- **Backend**: Node.js, Express, MongoDB (Mongoose), Cheerio (for scraping), JWT (for auth), Bcryptjs.

## Folder Structure

```text
/
├── backend/            # Express server and API
│   ├── config/         # DB configuration
│   ├── controllers/    # Business logic
│   ├── middleware/     # Auth and other middlewares
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API endpoints
│   └── server.js       # Entry point
├── frontend/           # React application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── context/    # Auth state management
│   │   ├── pages/      # Application views
│   │   ├── utils/      # API helpers
│   │   └── App.jsx     # Main routing
```

## Setup Instructions

### Prerequisites

- Node.js installed
- MongoDB URI (local or Atlas)

### 1. Clone the repository

```bash
git clone <repository-url>
cd DACBY_Assignemnt
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### 4. Running the Project

Open two terminals:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:5000`.

## Deployment

### 1. Production Build
The project is configured to be easily deployed on platforms like **Render**, **Railway**, or **Heroku**.

- The backend serves the frontend build from the `frontend/dist` folder.
- Root `package.json` contains the necessary scripts for building and starting the entire app.

### 2. Deployment Steps (Render/Railway)
1. Connect your GitHub repository.
2. Set the build command: `npm run build`
3. Set the start command: `npm start`
4. Add environment variables in the platform's dashboard (same as in `.env`).
5. Ensure `NODE_ENV` is set to `production`.
6. Set `VITE_API_URL` to your backend URL (e.g., `https://your-app.onrender.com/api`).

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/stories` - Fetch stories (with `page` and `limit` query params)
- `GET /api/stories/:id` - Fetch single story
- `POST /api/stories/:id/bookmark` - Toggle bookmark (Auth required)
- `GET /api/stories/bookmarks` - Get user bookmarks (Auth required)
- `POST /api/scrape` - Manually trigger scraper

## Submission Requirements

- GitHub Repository with full commit history.
- Loom Video Walkthrough (to be recorded by user).
- Comprehensive README (this file).

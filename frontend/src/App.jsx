import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-orange-600">
          Hacker News Scraper
        </Link>
        <nav className="flex items-center space-x-4">
          <Link to="/" className="text-gray-600 hover:text-orange-600 font-medium">
            Home
          </Link>
          {user ? (
            <>
              <Link to="/bookmarks" className="text-gray-600 hover:text-orange-600 font-medium">
                Bookmarks
              </Link>
              <span className="text-gray-400">|</span>
              <span className="text-gray-800 font-semibold">{user.username}</span>
              <button
                onClick={logout}
                className="bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-orange-600 font-medium">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<div className="text-center py-20 text-gray-500">Welcome to Hacker News Scraper</div>} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/bookmarks" element={<div className="text-center py-20 text-gray-500">Bookmarks Page (Coming Soon)</div>} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

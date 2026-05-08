import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Bookmarks from './pages/Bookmarks';
import ProtectedRoute from './components/ProtectedRoute';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
        <Link to="/" className="text-xl sm:text-2xl font-bold text-orange-600">
          Hacker News Scraper
        </Link>
        <nav className="flex items-center space-x-3 sm:space-x-4">
          <Link to="/" className="text-sm sm:text-base text-gray-600 hover:text-orange-600 font-medium">
            Home
          </Link>
          {user ? (
            <>
              <Link to="/bookmarks" className="text-sm sm:text-base text-gray-600 hover:text-orange-600 font-medium">
                Bookmarks
              </Link>
              <span className="text-gray-300">|</span>
              <span className="text-sm sm:text-base text-gray-800 font-semibold truncate max-w-[80px] sm:max-w-none">
                {user.username}
              </span>
              <button
                onClick={logout}
                className="text-xs sm:text-sm bg-gray-100 text-gray-700 px-2 sm:px-3 py-1 rounded hover:bg-gray-200 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm sm:text-base text-gray-600 hover:text-orange-600 font-medium">
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm sm:text-base bg-orange-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded hover:bg-orange-700 transition shadow-sm"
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
          <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route 
                path="/bookmarks" 
                element={
                  <ProtectedRoute>
                    <Bookmarks />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

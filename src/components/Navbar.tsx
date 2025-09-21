import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="w-full bg-gray-600 px-6 py-3">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0 flex items-center text-white mr-6">
          <img
            className="h-10 w-auto"
            src="https://baitussalam.org/images/logo-2.svg"
            alt="Your Company"
          />
        </div>

        {/* Navigation Links */}
        <div className="flex-grow text-sm">
          {isLoggedIn && (
            <Link
              to="/"
              className="mr-6 text-gray-300 hover:text-white transition-colors duration-200"
            >
              Home
            </Link>
          )}
        </div>

        {/* Authentication Buttons */}
        <div className="flex items-center space-x-4 text-sm">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="rounded border border-gray-400 px-4 py-2 text-gray-300 hover:bg-gray-300 hover:text-gray-800 transition-colors duration-200"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

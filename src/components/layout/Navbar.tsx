import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Heart, LogOut, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) => 
    `px-3 py-2 rounded-md transition-colors ${
      isActive 
        ? 'text-white bg-blue-600' 
        : 'text-gray-700 hover:bg-blue-100'
    }`;

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">MediChat</span>
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/" className={navLinkClass} end>Home</NavLink>
            
            {isAuthenticated ? (
              <>
                <NavLink to="/chat" className={navLinkClass}>Chat</NavLink>
                <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
                {user?.role === 'admin' && (
                  <NavLink to="/admin" className={navLinkClass}>Admin</NavLink>
                )}
                <div className="ml-3 relative">
                  <div className="flex items-center">
                    <button
                      onClick={handleLogout}
                      className="ml-2 flex items-center text-sm font-medium text-gray-700 hover:text-blue-600"
                    >
                      <LogOut className="h-5 w-5 mr-1" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navLinkClass}>Login</NavLink>
                <NavLink to="/register" className={navLinkClass}>Register</NavLink>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-100 focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `block px-3 py-2 rounded-md ${
                  isActive 
                    ? 'text-white bg-blue-600' 
                    : 'text-gray-700 hover:bg-blue-100'
                }`
              }
              onClick={() => setIsMenuOpen(false)}
              end
            >
              Home
            </NavLink>
            
            {isAuthenticated ? (
              <>
                <NavLink 
                  to="/chat" 
                  className={({ isActive }) => 
                    `block px-3 py-2 rounded-md ${
                      isActive 
                        ? 'text-white bg-blue-600' 
                        : 'text-gray-700 hover:bg-blue-100'
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  Chat
                </NavLink>
                <NavLink 
                  to="/dashboard" 
                  className={({ isActive }) => 
                    `block px-3 py-2 rounded-md ${
                      isActive 
                        ? 'text-white bg-blue-600' 
                        : 'text-gray-700 hover:bg-blue-100'
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </NavLink>
                {user?.role === 'admin' && (
                  <NavLink 
                    to="/admin" 
                    className={({ isActive }) => 
                      `block px-3 py-2 rounded-md ${
                        isActive 
                          ? 'text-white bg-blue-600' 
                          : 'text-gray-700 hover:bg-blue-100'
                      }`
                    }
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin
                  </NavLink>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full text-left block px-3 py-2 rounded-md text-gray-700 hover:bg-blue-100"
                >
                  <span className="flex items-center">
                    <LogOut className="h-5 w-5 mr-2" />
                    Logout
                  </span>
                </button>
              </>
            ) : (
              <>
                <NavLink 
                  to="/login" 
                  className={({ isActive }) => 
                    `block px-3 py-2 rounded-md ${
                      isActive 
                        ? 'text-white bg-blue-600' 
                        : 'text-gray-700 hover:bg-blue-100'
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </NavLink>
                <NavLink 
                  to="/register" 
                  className={({ isActive }) => 
                    `block px-3 py-2 rounded-md ${
                      isActive 
                        ? 'text-white bg-blue-600' 
                        : 'text-gray-700 hover:bg-blue-100'
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
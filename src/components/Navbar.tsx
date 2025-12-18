import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Home,
  Gamepad2,
  User,
  Info,
  LogOut,
  Users,
  Bot,
  Database,
  Wrench,
  Menu,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/games', icon: Gamepad2, label: 'Games' },
    { path: '/profile', icon: User, label: 'Profile' },
    { path: '/about', icon: Info, label: 'About' },
    ...(user.role === 'admin'
      ? [
          { path: '/admin/users', icon: Users, label: 'Users' },
          { path: '/admin/assistant', icon: Bot, label: 'Assistant' },
          { path: '/admin/records', icon: Database, label: 'Records' },
          { path: '/admin/development', icon: Wrench, label: 'Development' },
        ]
      : []),
  ];

  return (
    <nav className="modern-navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="logo-icon"
          >
            <Gamepad2 className="w-8 h-8" />
          </motion.div>
          <span className="logo-text">SkillForge</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-menu desktop-menu">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`nav-item ${
                location.pathname === path ? 'active' : ''
              }`}
            >
              <Icon className="nav-icon" />
              <span className="nav-label">{label}</span>
            </Link>
          ))}
        </div>

        {/* User Profile & Actions */}
        <div className="navbar-actions desktop-actions">
          <div className="user-profile">
            <div className="user-avatar">
              <User className="w-5 h-5" />
            </div>
            <div className="user-info">
              <span className="user-name">{user.username}</span>
              <span className="user-level">
                Lv.{user.level} • {user.xp} XP
              </span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLogout}
            className="logout-btn"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="mobile-menu-toggle"
        >
          <motion.div
            animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </motion.div>
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mobile-menu"
          >
            <div className="mobile-menu-content">
              {/* Mobile User Profile */}
              <div className="mobile-user-profile">
                <div className="mobile-user-avatar">
                  <User className="w-8 h-8" />
                </div>
                <div className="mobile-user-info">
                  <span className="mobile-user-name">{user.username}</span>
                  <span className="mobile-user-level">
                    Level {user.level} • {user.xp} XP
                  </span>
                </div>
              </div>

              {/* Mobile Navigation Items */}
              <div className="mobile-nav-items">
                {navItems.map(({ path, icon: Icon, label }) => (
                  <motion.div
                    key={path}
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to={path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`mobile-nav-item ${
                        location.pathname === path ? 'active' : ''
                      }`}
                    >
                      <Icon className="mobile-nav-icon" />
                      <span className="mobile-nav-label">{label}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Mobile Logout */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="mobile-logout-btn"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

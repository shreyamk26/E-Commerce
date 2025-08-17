/**
 * @file ThemeSwitcher.jsx
 * @description A button component that allows the user to toggle between
 * light and dark themes for the application.
 */
import React from 'react';
import { Button } from 'react-bootstrap';
import { useTheme } from '../context/ThemeContext';
import { FaSun, FaMoon } from 'react-icons/fa';
import './ThemeSwitcher.css';

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="link"
      onClick={toggleTheme}
      className="theme-switcher-btn"
      aria-label="Toggle theme"
    >
      {/* Conditionally render the sun or moon icon based on the current theme. */}
      {theme === 'light' ? <FaMoon /> : <FaSun />}
    </Button>
  );
};

export default ThemeSwitcher;
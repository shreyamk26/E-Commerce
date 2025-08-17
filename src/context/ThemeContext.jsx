/**
 * @file ThemeContext.jsx
 * @description Manages the application's visual theme (light or dark).
 * Persists the selected theme in localStorage.
 */
import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ThemeContext = createContext();

/**
 * Custom hook to provide easy access to the ThemeContext.
 * @returns {object} The theme context value.
 */
export const useTheme = () => {
  return useContext(ThemeContext);
};

/**
 * Provider component that wraps the application to make theme state available.
 */
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  // This effect applies the current theme as a 'data-theme' attribute on the root HTML element.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  /**
   * Toggles the theme between 'light' and 'dark'.
   */
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const value = {
    theme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
/**
 * @file NotificationContext.jsx
 * @description Provides a global system for displaying temporary "toast" notifications.
 */
import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

/**
 * Custom hook to provide easy access to the NotificationContext.
 * @returns {object} The notification context value.
 */
export const useNotification = () => {
  return useContext(NotificationContext);
};

/**
 * Provider component that wraps the application to make the notification system available.
 */
export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  /**
   * Displays a notification with a message and type.
   * @param {string} message - The message to display.
   * @param {string} [type='success'] - The type of notification ('success', 'info', 'danger').
   */
  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type });
  }, []);

  /**
   * Hides the currently active notification.
   */
  const hideNotification = useCallback(() => {
    setNotification(null);
  }, []);

  const value = {
    notification,
    showNotification,
    hideNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
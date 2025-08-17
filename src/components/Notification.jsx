/**
 * @file Notification.jsx
 * @description Renders a toast notification for user feedback (e.g., item added to cart).
 * The component's visibility is controlled by the NotificationContext.
 */
import React from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useNotification } from '../context/NotificationContext';
import { FaCheckCircle, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';
import './Notification.css';

const Notification = () => {
  const { notification, hideNotification } = useNotification();

  // If there is no active notification, the component renders nothing.
  if (!notification) {
    return null;
  }

  /**
   * Selects an icon based on the notification type.
   * @returns {React.ReactElement} The icon component.
   */
  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <FaCheckCircle className="me-2 icon-success" />;
      case 'info':
        return <FaInfoCircle className="me-2 icon-info" />;
      case 'danger':
        return <FaExclamationTriangle className="me-2 icon-danger" />;
      default:
        return <FaCheckCircle className="me-2 icon-success" />;
    }
  };

  return (
    <ToastContainer position="top-end" className="p-3 notification-container">
      <Toast
        show={!!notification}
        onClose={hideNotification} // Hides the notification when the toast closes
        delay={3000}
        autohide
        bg="dark"
      >
        <Toast.Body className="d-flex align-items-center">
          {getIcon()}
          {notification.message}
        </Toast.Body>
      </Toast>
    </ToastContainer>
  );
};

export default Notification;
/**
 * @file EmptyState.jsx
 * @description A reusable component to display when a list or page has no content.
 * It provides a consistent and user-friendly message with a call to action.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import './EmptyState.css';

/**
 * A component for displaying a message when a section is empty (e.g., empty cart, no orders).
 * @param {object} props - The component props.
 * @param {React.ElementType} props.icon - The icon component to display (e.g., FaShoppingCart).
 * @param {string} props.title - The main heading text.
 * @param {string} props.message - The descriptive paragraph text.
 * @param {string} [props.buttonText="Continue Shopping"] - The text for the call-to-action button.
 * @param {string} [props.buttonLink="/"] - The link for the call-to-action button.
 */
const EmptyState = ({ icon: Icon, title, message, buttonText = "Continue Shopping", buttonLink = "/" }) => {
  return (
    <div className="empty-state-container">
      <div className="empty-state-icon">
        <Icon />
      </div>
      <h2>{title}</h2>
      <p>{message}</p>
      <Link to={buttonLink}>
        <Button className="btn-amazon-primary">{buttonText}</Button>
      </Link>
    </div>
  );
};

export default EmptyState;
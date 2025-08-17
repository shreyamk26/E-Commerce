/**
 * @file Rating.jsx
 * @description A reusable component to display a star rating.
 */
import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './Rating.css';

/**
 * Displays a 5-star rating based on a numeric value.
 * @param {object} props - The component props.
 * @param {number} props.value - The rating value (e.g., 4.5).
 * @param {string} props.text - Optional text to display next to the stars (e.g., "120 reviews").
 */
const Rating = ({ value, text }) => {
  return (
    <div className="rating">
      <span className="star-icons">
        {/* Each star is conditionally rendered based on the rating value. */}
        {value >= 1 ? <FaStar /> : value >= 0.5 ? <FaStarHalfAlt /> : <FaRegStar />}
        {value >= 2 ? <FaStar /> : value >= 1.5 ? <FaStarHalfAlt /> : <FaRegStar />}
        {value >= 3 ? <FaStar /> : value >= 2.5 ? <FaStarHalfAlt /> : <FaRegStar />}
        {value >= 4 ? <FaStar /> : value >= 3.5 ? <FaStarHalfAlt /> : <FaRegStar />}
        {value >= 5 ? <FaStar /> : value >= 4.5 ? <FaStarHalfAlt /> : <FaRegStar />}
      </span>
      <span className="rating-text">{text && text}</span>
    </div>
  );
};

export default Rating;
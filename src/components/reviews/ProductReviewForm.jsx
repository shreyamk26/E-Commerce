/**
 * @file ProductReviewForm.jsx
 * @description Renders a form for users to submit a product review,
 * including an interactive star rating system.
 */
import React, { useState } from 'react';
import { Form as BSForm, Button, Alert } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';
import './ProductReviewForm.css';

/**
 * A form component for submitting a star rating and a written comment.
 * @param {object} props - The component props.
 * @param {function(number, string): void} props.onSubmitReview - Callback function to handle the submission of the review.
 */
const ProductReviewForm = ({ onSubmitReview }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      setError('Please select a star rating.');
      return;
    }
    setError('');
    onSubmitReview(rating, comment);
    // Reset form fields after submission
    setRating(0);
    setComment('');
  };

  return (
    <BSForm onSubmit={handleSubmit} className="review-form">
      <h4>Write a customer review</h4>
      {error && <Alert variant="danger">{error}</Alert>}
      <BSForm.Group className="mb-3">
        <BSForm.Label>Overall rating</BSForm.Label>
        <div className="star-rating">
          {[...Array(5)].map((star, index) => {
            const ratingValue = index + 1;
            return (
              <label key={index}>
                <input
                  type="radio"
                  name="rating"
                  value={ratingValue}
                  onClick={() => setRating(ratingValue)}
                />
                <FaStar
                  className="star"
                  // The star is filled if its value is less than or equal to the hover state or the selected rating.
                  color={ratingValue <= (hover || rating) ? '#ffc107' : '#e4e5e9'}
                  onMouseEnter={() => setHover(ratingValue)}
                  onMouseLeave={() => setHover(0)}
                />
              </label>
            );
          })}
        </div>
      </BSForm.Group>
      <BSForm.Group className="mb-3">
        <BSForm.Label>Add a written review</BSForm.Label>
        <BSForm.Control
          as="textarea"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="What did you like or dislike? What did you use this product for?"
        />
      </BSForm.Group>
      <div className="text-end">
        <Button type="submit" className="btn-amazon-primary">
          Submit Review
        </Button>
      </div>
    </BSForm>
  );
};

export default ProductReviewForm;
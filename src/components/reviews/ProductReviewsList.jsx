/**
 * @file ProductReviewsList.jsx
 * @description Displays a list of customer reviews for a given product.
 */
import React from 'react';
import { ListGroup, Card } from 'react-bootstrap';
import Rating from '../Rating';
import './ProductReviewsList.css';

/**
 * A component that renders a list of product reviews.
 * @param {object} props - The component props.
 * @param {Array<object>} props.reviews - An array of review objects to display.
 */
const ProductReviewsList = ({ reviews }) => {
  return (
    <Card className="reviews-list-card mt-4">
      <Card.Header as="h4">Customer Reviews</Card.Header>
      <ListGroup variant="flush">
        {/* If there are no reviews, display a fallback message. */}
        {reviews.length === 0 ? (
          <ListGroup.Item>No reviews yet. Be the first!</ListGroup.Item>
        ) : (
          reviews.map(review => (
            <ListGroup.Item key={review.reviewId} className="review-item">
              <strong>{review.userName}</strong>
              <Rating value={review.rating} />
              <p className="review-date">{new Date(review.date).toLocaleDateString()}</p>
              <p className="mb-0">{review.comment}</p>
            </ListGroup.Item>
          ))
        )}
      </ListGroup>
    </Card>
  );
};

export default ProductReviewsList;
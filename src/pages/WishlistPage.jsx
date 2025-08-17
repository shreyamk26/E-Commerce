/**
 * @file WishlistPage.jsx
 * @description Displays the items saved in the user's wishlist, allowing them
 * to move items to the cart or remove them.
 */
import React from 'react';
import { Container, Row, Col, Card, Button, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import Rating from '../components/Rating';
import { FaHeart, FaTrash } from 'react-icons/fa';
import { useNotification } from '../context/NotificationContext';
import EmptyState from '../components/common/EmptyState';
import './WishlistPage.css';

const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showNotification } = useNotification();

  /**
   * Removes an item from the wishlist and shows a confirmation notification.
   * @param {object} item - The item to remove.
   */
  const handleRemove = (item) => {
    removeFromWishlist(item.id);
    showNotification(`${item.name} removed from wishlist.`, 'info');
  };

  /**
   * Adds an item to the cart and shows a confirmation notification.
   * @param {object} item - The item to add to the cart.
   */
  const handleAddToCart = (item) => {
    addToCart(item);
    showNotification(`${item.name} added to your cart.`);
  };

  // If the wishlist is empty, render the EmptyState component.
  if (wishlistItems.length === 0) {
    return (
      <Container className="mt-4">
        <EmptyState 
          icon={FaHeart}
          title="Your Wishlist is Empty"
          message="Add items you want to save by clicking the heart icon on a product."
          buttonText="Discover Items"
        />
      </Container>
    );
  }

  return (
    <Container className="wishlist-container mt-4">
      <h2 className="page-header">Your Wishlist</h2>
      {wishlistItems.map(item => (
        <Card key={item.id} className="wishlist-item-card mb-3">
          <Card.Body>
            <Row className="align-items-center">
              <Col md={2}>
                <Image src={item.image} alt={item.name} fluid rounded />
              </Col>
              <Col md={6}>
                <Link to={`/product/${item.id}`} className="wishlist-item-title">
                  <h5>{item.name}</h5>
                </Link>
                <p className="mb-1">${item.price.toFixed(2)}</p>
                <Rating value={item.rating} text={`${item.numReviews} reviews`} />
              </Col>
              <Col md={4} className="d-flex flex-column align-items-end justify-content-center">
                <Button className="btn-amazon-primary w-100 mb-2" onClick={() => handleAddToCart(item)}>
                  Add to Cart
                </Button>
                <Button variant="link" className="text-danger" onClick={() => handleRemove(item)}>
                  <FaTrash /> Remove
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      ))}
    </Container>
  );
};

export default WishlistPage;
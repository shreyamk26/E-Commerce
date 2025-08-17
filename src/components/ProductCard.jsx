/**
 * @file ProductCard.jsx
 * @description A reusable component that displays a single product in a card format,
 * including its image, name, price, rating, and action buttons.
 */
import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Rating from './Rating';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useNotification } from '../context/NotificationContext';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showNotification } = useNotification();

  /**
   * Toggles the product's presence in the wishlist and shows a notification.
   */
  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      showNotification(`${product.name} removed from wishlist.`, 'info');
    } else {
      addToWishlist(product);
      showNotification(`${product.name} added to wishlist!`);
    }
  };

  /**
   * Adds the product to the cart and shows a notification.
   */
  const handleAddToCart = () => {
    addToCart(product);
    showNotification(`${product.name} was added to your cart.`);
  };

  return (
    <Card className="product-card h-100">
      <Button
        variant="link"
        className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
        onClick={handleWishlistToggle}
      >
        {isInWishlist(product.id) ? <FaHeart /> : <FaRegHeart />}
      </Button>

      <Link to={`/product/${product.id}`}>
        <div className="product-card-image-wrapper">
          <Card.Img variant="top" src={product.image} className="product-card-image" />
        </div>
      </Link>
      
      <Card.Body className="d-flex flex-column">
        <Card.Title as="div" className="product-title">
          <Link to={`/product/${product.id}`}>
            <strong>{product.name}</strong>
          </Link>
        </Card.Title>
        <Card.Text as="div" className="my-2">
          <Rating value={product.rating} text={`${product.numReviews} reviews`} />
        </Card.Text>
        <Card.Text as="h3" className="product-price">
          ₹{product.price.toFixed(2)}
        </Card.Text>
        <div className="mt-auto">
          <Button
            className="w-100 btn-amazon-primary"
            type="button"
            disabled={product.countInStock === 0}
            onClick={handleAddToCart}
          >
            {product.countInStock > 0 ? 'Add to Cart' : 'Out Of Stock'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
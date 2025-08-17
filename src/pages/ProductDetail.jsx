/**
 * @file ProductDetail.jsx
 * @description Renders the detailed view for a single product. It includes product information,
 * options to add to cart/wishlist, and a section for customer reviews.
 */
import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Image, ListGroup, Card, Button, Alert, Form } from 'react-bootstrap';
import { products } from '../data/products';
import Rating from '../components/Rating';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useWishlist } from '../context/WishlistContext';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import ProductReviewForm from '../components/reviews/ProductReviewForm';
import ProductReviewsList from '../components/reviews/ProductReviewsList';
import { useNotification } from '../context/NotificationContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  
  // Hooks for various contexts
  const { addToCart } = useCart();
  const { currentUser } = useAuth();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showNotification } = useNotification();
  
  // State for this component
  const [quantity, setQuantity] = useState(1);
  const [allReviews, setAllReviews] = useLocalStorage('productReviews', []);

  // Memoized value to efficiently filter and sort reviews for the current product.
  const productReviews = useMemo(() => {
    return allReviews
      .filter(review => review.productId === product?.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [allReviews, product?.id]);

  // Memoized value to check if the current user has already reviewed this product.
  const hasUserReviewed = useMemo(() => {
    return productReviews.some(review => review.userEmail === currentUser?.email);
  }, [productReviews, currentUser]);

  // Fallback UI if the product ID from the URL is not found.
  if (!product) {
    return (
      <Container className="text-center my-5">
        <Alert variant="danger">
          <h2>Product Not Found</h2>
          <p>The product you are looking for does not exist.</p>
          <Link to="/" className="btn btn-amazon-secondary">Go Back to Home</Link>
        </Alert>
      </Container>
    );
  }

  /**
   * Handles adding the selected quantity of the product to the cart and shows a notification.
   */
  const handleAddToCart = () => {
    addToCart(product, quantity);
    showNotification(`${product.name} (x${quantity}) was added to your cart.`);
  };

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
   * Handles the submission of a new review, adding it to the global reviews state.
   * @param {number} rating - The star rating for the new review.
   * @param {string} comment - The text content of the new review.
   */
  const handleReviewSubmit = (rating, comment) => {
    const newReview = {
      reviewId: Date.now(),
      productId: product.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      rating,
      comment,
      date: new Date().toISOString(),
    };
    setAllReviews([...allReviews, newReview]);
  };

  return (
    <Container className="product-detail-container mt-4">
      <Link to="/" className="btn btn-amazon-secondary my-3">
        Go Back
      </Link>
      
      <div className="product-main-section">
        <Row>
          {/* Column 1: Product Image */}
          <Col md={5} className="mb-4">
            <Image src={product.image} alt={product.name} fluid className="product-detail-image" />
          </Col>

          {/* Column 2: Product Info */}
          <Col md={4} className="mb-4 product-info-col">
            <h3>{product.name}</h3>
            <Rating value={product.rating} text={`${product.numReviews} reviews`} />
            <hr />
            <div className="product-price">
              Price: <span>₹{product.price}</span>
            </div>
            <hr />
            <h5>About this item</h5>
            <p>{product.description}</p>
          </Col>

          {/* Column 3: Add to Cart "Buy Box" */}
          <Col md={3}>
            <Card className="buy-box-card">
              <Card.Body>
                <div className="buy-box-price">₹{product.price.toFixed(2)}</div>
                <div className="buy-box-status mb-3">
                  {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}
                </div>

                {product.countInStock > 0 && (
                  <Form.Group as={Row} className="mb-3 align-items-center">
                    <Form.Label column sm="2">Qty:</Form.Label>
                    <Col sm="10">
                      <Form.Select
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                      >
                        {[...Array(Math.min(product.countInStock, 10)).keys()].map(x => (
                          <option key={x + 1} value={x + 1}>{x + 1}</option>
                        ))}
                      </Form.Select>
                    </Col>
                  </Form.Group>
                )}
                
                <div className="d-grid gap-2">
                  <Button
                    className="btn-amazon-primary"
                    type="button"
                    disabled={product.countInStock === 0}
                    onClick={handleAddToCart}
                  >
                    Add to Cart
                  </Button>
                  <Button
                    className="btn-amazon-secondary"
                    type="button"
                    onClick={handleWishlistToggle}
                  >
                    {isInWishlist(product.id) ? <FaHeart /> : <FaRegHeart />} Add to Wishlist
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>

      {/* --- Reviews Section --- */}
      <div className="reviews-section mt-4">
        <Row>
          <Col md={8}>
            <ProductReviewsList reviews={productReviews} />
          </Col>
          <Col md={4}>
            {currentUser ? (
              hasUserReviewed ? (
                <Alert variant="info" className="mt-4">You've already reviewed this product.</Alert>
              ) : (
                <ProductReviewForm onSubmitReview={handleReviewSubmit} />
              )
            ) : (
              <Alert variant="warning" className="mt-4">
                Please <Link to="/login">sign in</Link> to write a review.
              </Alert>
            )}
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default ProductDetail;
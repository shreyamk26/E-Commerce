/**
 * @file CartPage.jsx
 * @description Displays items in the shopping cart and allows users to manage them
 * (update quantity, remove) or proceed to checkout.
 */
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Container, Row, Col, ListGroup, Image, Button, Card, FormControl } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaTrash } from 'react-icons/fa';
import { useNotification } from '../context/NotificationContext';
import ConfirmationModal from '../components/ConfirmationModal';
import EmptyState from '../components/common/EmptyState';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const { addToWishlist } = useWishlist();
  const { showNotification } = useNotification();
  
  // State for managing the confirmation modal
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [itemToRemove, setItemToRemove] = useState(null);

  // Calculate cart totals
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0);

  /**
   * Sets the item to be removed and opens the confirmation modal.
   * @param {object} item - The cart item to be removed.
   */
  const handleRemoveClick = (item) => {
    setItemToRemove(item);
    setShowConfirmModal(true);
  };

  /**
   * Confirms the removal of an item from the cart, shows a notification, and closes the modal.
   */
  const confirmRemove = () => {
    if (itemToRemove) {
      removeFromCart(itemToRemove.id);
      showNotification(`"${itemToRemove.name}" was removed from your cart.`, 'danger');
      setShowConfirmModal(false);
      setItemToRemove(null);
    }
  };

  /**
   * Moves the targeted item to the wishlist, removes it from the cart, shows a notification, and closes the modal.
   */
  const handleMoveToWishlist = () => {
    if (itemToRemove) {
      addToWishlist(itemToRemove);
      removeFromCart(itemToRemove.id);
      showNotification(`"${itemToRemove.name}" was moved to your wishlist.`, 'info');
      setShowConfirmModal(false);
      setItemToRemove(null);
    }
  };

  /**
   * Handles quantity changes from the input field and shows a notification.
   * @param {number} itemId - The ID of the item being updated.
   * @param {number} newQuantity - The new quantity value.
   */
  const handleQuantityChange = (itemId, newQuantity) => {
    updateQuantity(itemId, newQuantity);
    showNotification('Cart updated.', 'info');
  };

  // If the cart is empty, render the EmptyState component.
  if (cartItems.length === 0) {
    return (
      <Container className="mt-4">
        <EmptyState
          icon={FaShoppingCart}
          title="Your Cart is Empty"
          message="Looks like you haven't added anything to your cart yet. Let's find something for you!"
        />
      </Container>
    );
  }

  return (
    <>
      <Container className="cart-container mt-4">
        <Row>
          <Col md={8}>
            <Card className="cart-items-card">
              <Card.Header as="h1" className="cart-header">Shopping Cart</Card.Header>
              <ListGroup variant="flush">
                {cartItems.map((item, index) => (
                  <ListGroup.Item
                    key={item.id}
                    className="cart-item"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Row className="align-items-center">
                      <Col xs={12} md={6} className="d-flex align-items-center mb-3 mb-md-0">
                        <Image src={item.image} alt={item.name} fluid rounded className="cart-item-image" />
                        <Link to={`/product/${item.id}`} className="cart-item-title ms-3">{item.name}</Link>
                      </Col>
                      <Col xs={4} md={2} className="text-md-center">
                        <strong className="cart-item-price">₹{item.price.toFixed(2)}</strong>
                      </Col>
                      <Col xs={8} md={4}>
                        <div className="cart-item-controls">
                          <FormControl
                            type="number"
                            value={item.quantity}
                            min="1"
                            onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                            className="cart-quantity-input"
                          />
                          <Button variant="light" onClick={() => handleRemoveClick(item)} className="ms-2">
                            <FaTrash />
                          </Button>
                        </div>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card>
          </Col>

          <Col md={4} className="mt-4 mt-md-0">
            <Card className="summary-card">
              <Card.Body>
                <Card.Title className="subtotal-title">
                  Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'}): <strong>${subtotal.toFixed(2)}</strong>
                </Card.Title>
                <div className="d-grid">
                  <Link to="/checkout" className="btn btn-amazon-primary">
                    Proceed to Checkout
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <ConfirmationModal
        show={showConfirmModal}
        onHide={() => setShowConfirmModal(false)}
        onConfirm={confirmRemove}
        title={`Remove "${itemToRemove?.name}"?`}
        body={"You can also move this item to your wishlist to save it for later."}
        confirmText="Yes, Remove"
        showSecondaryConfirm={true}
        onSecondaryConfirm={handleMoveToWishlist}
        secondaryConfirmText="Move to Wishlist"
      />
    </>
  );
};

export default Cart;
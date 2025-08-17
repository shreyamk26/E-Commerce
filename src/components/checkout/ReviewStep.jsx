/**
 * @file ReviewStep.jsx
 * @description Renders the final review of the order, including shipping, payment,
 * and item details, before the user places the order.
 */
import React from 'react';
import { Button, Card, ListGroup, Image, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

/**
 * The ReviewStep component.
 * @param {object} props - The component props.
 * @param {function} props.onPlaceOrder - Callback to finalize and place the order.
 * @param {function} props.onBack - Callback to return to the previous step.
 * @param {object} props.checkoutData - Object containing shipping and payment info.
 * @param {Array} props.cartItems - Array of items in the cart.
 * @param {number} props.subtotal - The calculated subtotal of the cart.
 * @param {number} props.shippingCost - The calculated shipping cost.
 * @param {number} props.tax - The calculated tax.
 * @param {number} props.total - The final total cost.
 * @param {boolean} props.isSubmitting - Flag to disable button during submission.
 */
const ReviewStep = ({ onPlaceOrder, onBack, checkoutData, cartItems, subtotal, shippingCost, tax, total, isSubmitting }) => {
  return (
    <Row className="g-4">
      {/* Section for Shipping & Payment Details */}
      <Col md={7}>
        <div className="review-details-section">
          <Card className="review-details-card mb-3">
            <Card.Body>
              <Card.Title as="h5">Shipping Address</Card.Title>
              <Card.Text as="div">
                <strong>{checkoutData.shipping.name}</strong><br />
                {checkoutData.shipping.address}<br />
                {`${checkoutData.shipping.city}, ${checkoutData.shipping.postalCode}`}<br />
                {checkoutData.shipping.country}
              </Card.Text>
            </Card.Body>
          </Card>
          <Card className="review-details-card">
            <Card.Body>
              <Card.Title as="h5">Payment Method</Card.Title>
              <Card.Text as="div">
                <strong>Card ending in:</strong> ...{checkoutData.payment.cardNumber.slice(-4)}
              </Card.Text>
            </Card.Body>
          </Card>
           <Button variant="link" className="mt-3 px-0" onClick={onBack}>
             &larr; Back to Payment
            </Button>
        </div>
      </Col>

      {/* Section for Order Summary & Final Action */}
      <Col md={5}>
        <Card className="order-summary-box">
          <Card.Body>
            <div className="d-grid gap-2">
              <Button type="button" className="btn-amazon-primary" disabled={isSubmitting} onClick={onPlaceOrder}>
                {isSubmitting ? 'Placing Order...' : 'Place Your Order'}
              </Button>
            </div>
            <p className="summary-terms">
              By placing your order, you agree to Shopazon's privacy notice and conditions of use.
            </p>
            <hr />
            <h5 className="mb-3">Order Summary</h5>
            <ListGroup variant="flush" className="summary-list">
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Items:</span><span>₹{subtotal.toFixed(2)}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Shipping:</span><span>₹{shippingCost.toFixed(2)}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Tax:</span><span>₹{tax.toFixed(2)}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between summary-total-row">
                <strong>Order Total:</strong><strong>₹{total.toFixed(2)}</strong>
              </ListGroup.Item>
            </ListGroup>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default ReviewStep;
/**
 * @file OrderConfirmationPage.jsx
 * @description This page is displayed to the user immediately after they successfully place an order.
 */
import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, ListGroup } from 'react-bootstrap';
import { FaCheckCircle } from 'react-icons/fa';
import './OrderConfirmationPage.css';

const OrderConfirmationPage = () => {
  const location = useLocation();

  // Guard clause: If the page is accessed directly without order data in the router state,
  // redirect the user to the home page to prevent errors.
  if (!location.state?.order) {
    return <Navigate to="/" />;
  }

  const { order } = location.state;

  return (
    <Container className="confirmation-container mt-4">
      <Card className="confirmation-card">
        <Card.Body>
          <div className="confirmation-header">
            <FaCheckCircle className="success-icon" />
            <h2>Thank you for your order!</h2>
          </div>
          <p className="text-center text-secondary">
            Your order <strong>#{order.orderId}</strong> has been placed successfully.
          </p>
          <hr />
          <Row>
            <Col md={6}>
              <h5>Shipping To:</h5>
              <p>
                <strong>{order.shipping.name}</strong><br />
                {order.shipping.address}<br />
                {`${order.shipping.city}, ${order.shipping.postalCode}`}
              </p>
            </Col>
            <Col md={6}>
              <h5>Order Summary</h5>
              <ListGroup variant="flush">
                <ListGroup.Item className="d-flex justify-content-between">
                  <span>Total:</span>
                  <strong>₹{order.total.toFixed(2)}</strong>
                </ListGroup.Item>
              </ListGroup>
            </Col>
          </Row>
          <div className="text-center mt-4">
            <Link to="/orders">
              <Button className="btn-amazon-secondary me-2">View Your Orders</Button>
            </Link>
            <Link to="/">
              <Button className="btn-amazon-primary">Continue Shopping</Button>
            </Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default OrderConfirmationPage;
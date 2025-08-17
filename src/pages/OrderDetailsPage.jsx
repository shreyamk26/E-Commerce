/**
 * @file OrderDetailsPage.jsx
 * @description Renders a detailed view of a single past order, including shipping info,
 * all items purchased, and a full cost breakdown.
 */
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Alert, Image } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import './OrderDetailsPage.css';

const OrderDetailsPage = () => {
  const { orderId } = useParams();
  const { getOrdersForCurrentUser } = useAuth();
  
  // Find the specific order from the user's order history.
  const order = getOrdersForCurrentUser().find(o => o.orderId === orderId);

  // If order is not found, display an error message.
  if (!order) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">
          <h3>Order Not Found</h3>
          <p>We couldn't find an order with that ID.</p>
          <Link to="/orders" className="btn btn-amazon-secondary">
            Return to Your Orders
          </Link>
        </Alert>
      </Container>
    );
  }
  
  // Re-calculate totals for display consistency.
  const subtotal = order.orderItems.reduce((acc, item) => acc + item.quantity * item.price, 0);
  const shippingCost = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.15;

  return (
    <Container className="order-details-container mt-4">
      <Link to="/orders" className="btn btn-amazon-secondary mb-3">
        &larr; Back to Orders
      </Link>

      <h2 className="page-header">Order Details</h2>

      <Card className="mb-3 order-summary-header">
        <Card.Body className="d-flex justify-content-between flex-wrap">
          <div><strong>Order Placed:</strong> {new Date(order.orderDate).toLocaleDateString()}</div>
          <div><strong>Order ID:</strong> #{order.orderId}</div>
        </Card.Body>
      </Card>

      <Row>
        <Col md={8}>
          <Card className="mb-3">
            <Card.Header as="h5">Shipping Address</Card.Header>
            <Card.Body>
              <p className="mb-0">{order.shipping.name}</p>
              <p className="mb-0">{order.shipping.address}</p>
              <p className="mb-0">{`${order.shipping.city}, ${order.shipping.postalCode}`}</p>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header as="h5">Items in this order</Card.Header>
            <Card.Body>
              {order.orderItems.map(item => (
                <Row key={item.id} className="align-items-center mb-3 order-item-row">
                  <Col xs={3} md={2}>
                    <Image src={item.image} fluid rounded />
                  </Col>
                  <Col xs={9} md={7}>
                    <Link to={`/product/${item.id}`}>{item.name}</Link>
                    <div className="text-secondary">Quantity: {item.quantity}</div>
                  </Col>
                  <Col md={3} className="text-end item-price">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </Col>
                </Row>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="order-summary-card">
            <Card.Header as="h5">Order Summary</Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between"><span>Subtotal:</span> <span>${subtotal.toFixed(2)}</span></div>
              <div className="d-flex justify-content-between"><span>Shipping:</span> <span>${shippingCost.toFixed(2)}</span></div>
              <div className="d-flex justify-content-between mb-2"><span>Tax:</span> <span>${tax.toFixed(2)}</span></div>
              <hr/>
              <div className="d-flex justify-content-between summary-total-row"><strong>Order Total:</strong> <strong>${order.total.toFixed(2)}</strong></div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default OrderDetailsPage;
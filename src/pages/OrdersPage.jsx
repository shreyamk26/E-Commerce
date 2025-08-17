/**
 * @file OrdersPage.jsx
 * @description Displays a list of the current user's past orders.
 */
import React, { useState, useEffect } from 'react';
import { Container, Card, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/common/EmptyState';
import { FaBoxOpen } from 'react-icons/fa';
import './OrdersPage.css';

const OrdersPage = () => {
  const { getOrdersForCurrentUser } = useAuth();
  const [orders, setOrders] = useState([]);

  // Effect to fetch the user's orders when the component mounts.
  useEffect(() => {
    // Sorts orders to show the most recent first.
    const userOrders = getOrdersForCurrentUser().sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    setOrders(userOrders);
  }, [getOrdersForCurrentUser]);

  if (orders.length === 0) {
    return (
      <Container className="mt-4">
        <EmptyState 
          icon={FaBoxOpen}
          title="You Have No Past Orders"
          message="All your completed orders will be saved here for you to view."
        />
      </Container>
    );
  }

  return (
    <Container className="orders-container mt-4">
      <h2 className="page-header">Your Orders</h2>
      {orders.map(order => (
        <Card key={order.orderId} className="order-card mb-3">
          <Card.Header className="order-card-header">
            <Row>
              <Col>
                <div>ORDER PLACED</div>
                <div>{new Date(order.orderDate).toLocaleDateString()}</div>
              </Col>
              <Col className="text-end">
                <div>TOTAL</div>
                <div>₹{order.total.toFixed(2)}</div>
              </Col>
            </Row>
          </Card.Header>
          <Card.Body>
            {/* Displays the first item as a preview */}
            {order.orderItems.slice(0, 1).map((item) => (
              <Row key={item.id} className="align-items-center">
                <Col md={2}>
                  <img src={item.image} alt={item.name} className="img-fluid rounded" />
                </Col>
                <Col md={10}>
                  <Link to={`/orders/${order.orderId}`} className="order-item-link">
                    {item.name}
                  </Link>
                  {order.orderItems.length > 1 && (
                    <div className="text-secondary mt-1">
                      + {order.orderItems.length - 1} more item(s)
                    </div>
                  )}
                </Col>
              </Row>
            ))}
          </Card.Body>
        </Card>
      ))}
    </Container>
  );
};

export default OrdersPage;
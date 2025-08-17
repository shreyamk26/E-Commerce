/**
 * @file AppNavbar.jsx
 * @description Renders the main navigation bar for the application.
 * It displays navigation links, the cart status, and user authentication state.
 */
import React, { useState } from 'react';
import { Navbar, Nav, Container, Badge, NavDropdown } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ThemeSwitcher from './ThemeSwitcher';
import ConfirmationModal from './ConfirmationModal';
import './AppNavbar.css';

const AppNavbar = () => {
  const { cartItems } = useCart();
  const { currentUser, logout } = useAuth();
  
  // State to manage the visibility of the logout confirmation modal.
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Calculates the total number of items in the cart.
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  /**
   * Handles the final logout action after user confirmation.
   */
  const handleLogout = () => {
    logout();
    setShowLogoutModal(false);
  };

  return (
    <>
      <Navbar expand="lg" className="app-navbar" variant="dark">
        <Container>
          <LinkContainer to="/">
            <Navbar.Brand className="navbar-brand-custom">
              Amazo<span>n</span>
            </Navbar.Brand>
          </LinkContainer>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <LinkContainer to="/">
                <Nav.Link className="nav-link-custom">Home</Nav.Link>
              </LinkContainer>
              <LinkContainer to="/cart">
                <Nav.Link className="nav-link-custom">
                  <FaShoppingCart className="me-1" />
                  Cart
                  {totalItems > 0 && (
                    <Badge pill bg="warning" className="ms-1 cart-badge">
                      {totalItems}
                    </Badge>
                  )}
                </Nav.Link>
              </LinkContainer>

              {/* Conditionally render user dropdown or login link based on authentication state. */}
              {currentUser ? (
                <NavDropdown title={`Hello, ${currentUser.name}`} id="basic-nav-dropdown" menuVariant="dark">
                  <LinkContainer to="/orders">
                    <NavDropdown.Item>Your Orders</NavDropdown.Item>
                  </LinkContainer>
                  <LinkContainer to="/wishlist">
                    <NavDropdown.Item>Your Wishlist</NavDropdown.Item>
                  </LinkContainer>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={() => setShowLogoutModal(true)}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <LinkContainer to="/login">
                  <Nav.Link className="nav-link-custom">Login</Nav.Link>
                </LinkContainer>
              )}

              <ThemeSwitcher />
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <ConfirmationModal
        show={showLogoutModal}
        onHide={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        title="Confirm Logout"
        body="Are you sure you want to log out?"
        confirmText="Logout"
      />
    </>
  );
};

export default AppNavbar;
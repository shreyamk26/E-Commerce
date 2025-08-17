/**
 * @file AuthContext.jsx
 * @description Manages user authentication state (login, logout, signup) and order history.
 * All user and order data is persisted in localStorage.
 */
import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

/**
 * Custom hook to provide easy access to the AuthContext.
 * @returns {object} The authentication context value.
 */
export const useAuth = () => {
  return useContext(AuthContext);
};

/**
 * Provider component that wraps the application to make authentication state available.
 */
export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useLocalStorage('users', []);
  const [currentUser, setCurrentUser] = useLocalStorage('currentUser', null);
  const [orders, setOrders] = useLocalStorage('orders', []);
  const navigate = useNavigate();

  /**
   * Registers a new user, logs them in automatically, and redirects to the home page.
   * @param {string} name - The user's full name.
   * @param {string} email - The user's email address.
   * @param {string} password - The user's password.
   * @returns {object} The new user object.
   * @throws {Error} If a user with the same email already exists.
   */
  const signup = (name, email, password) => {
    const userExists = users.find((user) => user.email === email);
    if (userExists) {
      throw new Error('User with this email already exists.');
    }
    const newUser = { name, email, password };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    navigate('/');
    return newUser;
  };

  /**
   * Logs in an existing user and redirects to the home page.
   * @param {string} email - The user's email address.
   * @param {string} password - The user's password.
   * @returns {object} The logged-in user object.
   * @throws {Error} If the credentials are invalid.
   */
  const login = (email, password) => {
    const user = users.find(
      (user) => user.email === email && user.password === password
    );
    if (user) {
      setCurrentUser(user);
      navigate('/');
      return user;
    } else {
      throw new Error('Invalid email or password.');
    }
  };

  /**
   * Logs out the current user and redirects to the login page.
   */
  const logout = () => {
    setCurrentUser(null);
    navigate('/login');
  };

  /**
   * Creates a new order, saves it, and navigates to the confirmation page.
   * @param {object} orderData - The details of the order from checkout.
   * @returns {object} The newly created order object with ID and date.
   */
  const placeOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      orderId: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userEmail: currentUser.email,
      orderDate: new Date().toISOString(),
    };
    setOrders([...orders, newOrder]);
    
    navigate('/order-confirmation', { state: { order: newOrder } });
    return newOrder;
  };

  /**
   * Retrieves all orders placed by the currently logged-in user.
   * @returns {Array} An array of the user's orders.
   */
  const getOrdersForCurrentUser = () => {
    if (!currentUser) return [];
    return orders.filter(order => order.userEmail === currentUser.email);
  };

  const value = {
    currentUser,
    signup,
    login,
    logout,
    placeOrder,
    getOrdersForCurrentUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
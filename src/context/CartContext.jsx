/**
 * @file CartContext.jsx
 * @description Manages the state of the user's shopping cart.
 * Persists cart items in localStorage.
 */
import React, { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CartContext = createContext();

/**
 * Custom hook to provide easy access to the CartContext.
 * @returns {object} The cart context value.
 */
export const useCart = () => {
  return useContext(CartContext);
};

/**
 * Provider component that wraps the application to make cart state available.
 */
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useLocalStorage('cartItems', []);

  /**
   * Adds a product to the cart or updates the quantity of an existing item.
   * @param {object} product - The product object to add.
   * @param {number} [quantity=1] - The number of items to add.
   */
  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: quantity }];
      }
    });
  };

  /**
   * Removes a product entirely from the cart.
   * @param {number} productId - The ID of the product to remove.
   */
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  /**
   * Updates the quantity of a specific item in the cart.
   * @param {number} productId - The ID of the product to update.
   * @param {number} quantity - The new quantity for the item.
   */
  const updateQuantity = (productId, quantity) => {
    // Ensures quantity cannot be less than 1.
    const newQuantity = Math.max(1, quantity);
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  /**
   * Removes all items from the cart.
   */
  const clearCart = () => {
    setCartItems([]);
  };

  // Memoize the context value to prevent unnecessary re-renders of consuming components.
  const value = useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [cartItems]
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
};
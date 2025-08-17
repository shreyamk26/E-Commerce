/**
 * @file WishlistContext.jsx
 * @description Manages the state of the user's wishlist.
 * Persists wishlist items in localStorage.
 */
import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const WishlistContext = createContext();

/**
 * Custom hook to provide easy access to the WishlistContext.
 * @returns {object} The wishlist context value.
 */
export const useWishlist = () => {
  return useContext(WishlistContext);
};

/**
 * Provider component that wraps the application to make wishlist state available.
 */
export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useLocalStorage('wishlistItems', []);

  /**
   * Adds a product to the wishlist if it is not already present.
   * @param {object} product - The product to add.
   */
  const addToWishlist = (product) => {
    setWishlistItems((prevItems) => {
      if (!prevItems.find(item => item.id === product.id)) {
        return [...prevItems, product];
      }
      return prevItems;
    });
  };

  /**
   * Removes a product from the wishlist.
   * @param {number} productId - The ID of the product to remove.
   */
  const removeFromWishlist = (productId) => {
    setWishlistItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  /**
   * Checks if a product is currently in the wishlist.
   * @param {number} productId - The ID of the product to check.
   * @returns {boolean} True if the item is in the wishlist, otherwise false.
   */
  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  const value = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
};
/**
 * @file useLocalStorage.js
 * @description A custom React hook that uses the useState hook but persists
 * the state to the browser's localStorage.
 */
import { useState, useEffect } from 'react';

/**
 * A helper function to get a value from localStorage.
 * It safely parses the JSON and returns an initial value if no stored value is found or if an error occurs.
 * @param {string} key - The key to retrieve from localStorage.
 * @param {*} initialValue - The default value to return if the key is not found.
 * @returns {*} The stored value or the initial value.
 */
function getStoredValue(key, initialValue) {
  try {
    const savedValue = localStorage.getItem(key);
    // If a saved value exists, parse it from JSON. Otherwise, use the initial value.
    return savedValue ? JSON.parse(savedValue) : initialValue;
  } catch (error) {
    console.error('Error parsing JSON from localStorage', error);
    return initialValue;
  }
}

/**
 * A custom hook that provides a state variable that is automatically
 * synchronized with the browser's localStorage.
 * @param {string} key - The localStorage key to use for storing the value.
 * @param {*} initialValue - The initial value of the state if none is found in localStorage.
 * @returns {[*, function]} A stateful value, and a function to update it (similar to useState).
 */
export const useLocalStorage = (key, initialValue) => {
  // Use the lazy initializer form of useState.
  // This ensures getStoredValue is only called once on the initial render.
  const [value, setValue] = useState(() => {
    return getStoredValue(key, initialValue);
  });

  // This effect hook synchronizes the state with localStorage whenever the key or value changes.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage', error);
    }
  }, [key, value]);

  return [value, setValue];
};
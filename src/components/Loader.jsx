/**
 * @file Loader.jsx
 * @description A simple, centered loading spinner component to indicate
 * that data is being fetched or processed.
 */
import React from 'react';
import { Spinner } from 'react-bootstrap';
import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <Spinner animation="border" role="status" variant="warning">
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
  );
};

export default Loader;
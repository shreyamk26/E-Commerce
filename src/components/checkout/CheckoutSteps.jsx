/**
 * @file CheckoutSteps.jsx
 * @description Renders a visual indicator of the user's progress through the checkout flow.
 */
import React from 'react';
import { Nav, ProgressBar } from 'react-bootstrap';
import './CheckoutSteps.css';

/**
 * The CheckoutSteps component.
 * @param {object} props - The component props.
 * @param {number} props.currentStep - The current active step (e.g., 1, 2, or 3).
 */
const CheckoutSteps = ({ currentStep }) => {
  const steps = ['Shipping', 'Payment', 'Place Order'];
  
  // Calculate progress percentage based on the current step.
  const progress = Math.round((currentStep / steps.length) * 100);

  return (
    <div className="mb-4">
      <Nav className="checkout-steps-container justify-content-center">
        {steps.map((step, index) => (
          <Nav.Item key={step} className={index + 1 <= currentStep ? 'active' : ''}>
            <div className="step-number">{index + 1}</div>
            <div className="step-label">{step}</div>
          </Nav.Item>
        ))}
      </Nav>
      <ProgressBar 
        now={progress} 
        className="checkout-progress-bar mt-2"
      />
    </div>
  );
};

export default CheckoutSteps;
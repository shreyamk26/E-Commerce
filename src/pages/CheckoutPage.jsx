/**
 * @file CheckoutPage.jsx
 * @description Manages the multi-step checkout wizard, controlling the flow
 * between Shipping, Payment, and Review steps.
 */
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Container, Alert, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CheckoutSteps from '../components/checkout/CheckoutSteps';
import ShippingStep from '../components/checkout/ShippingStep';
import PaymentStep from '../components/checkout/PaymentStep';
import ReviewStep from '../components/checkout/ReviewStep';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const { placeOrder } = useAuth();
  
  // State to manage the current step of the checkout process.
  const [step, setStep] = useState(1);
  // State to store data collected from each step (shipping, payment).
  const [checkoutData, setCheckoutData] = useState({ shipping: {}, payment: {} });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Calculate order totals.
  const subtotal = cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0);
  const shippingCost = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.15;
  const total = subtotal + shippingCost + tax;

  /**
   * Saves data from the current step and advances to the next.
   * @param {object} data - The form data from the completed step.
   */
  const handleNextStep = (data) => {
    if (step === 1) {
      setCheckoutData({ ...checkoutData, shipping: data });
    } else if (step === 2) {
      setCheckoutData({ ...checkoutData, payment: data });
    }
    setStep(step + 1);
  };

  /**
   * Returns to the previous step in the checkout flow.
   */
  const handlePrevStep = () => {
    setStep(step - 1);
  };

  /**
   * Finalizes the order, saves it via the AuthContext, and clears the cart.
   */
  const handlePlaceOrder = () => {
    setIsSubmitting(true);
    const finalOrder = {
      shipping: checkoutData.shipping,
      payment: checkoutData.payment,
      orderItems: cartItems,
      total,
    };
    
    // Simulate an API call before placing the order.
    setTimeout(() => {
      placeOrder(finalOrder);
      clearCart();
      setIsSubmitting(false);
    }, 1500);
  };
  
  // Prevent access to checkout if the cart is empty.
  if (cartItems.length === 0) {
    return (
       <Container className="mt-4">
        <Alert variant="warning">
           Your cart is empty. <Link to="/">Go Shopping</Link>
        </Alert>
      </Container>
    );
  }

  // Render the current step component based on the `step` state.
  return (
    <Container className="checkout-container mt-4">
      <CheckoutSteps currentStep={step} />
      <Card className="p-4">
        {step === 1 && <ShippingStep onNext={handleNextStep} />}
        {step === 2 && <PaymentStep onNext={handleNextStep} onBack={handlePrevStep} />}
        {step === 3 && (
          <ReviewStep
            onPlaceOrder={handlePlaceOrder}
            onBack={handlePrevStep}
            checkoutData={checkoutData}
            cartItems={cartItems}
            subtotal={subtotal}
            shippingCost={shippingCost}
            tax={tax}
            total={total}
            isSubmitting={isSubmitting}
          />
        )}
      </Card>
    </Container>
  );
};

export default CheckoutPage;
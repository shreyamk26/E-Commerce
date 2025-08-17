/**
 * @file PaymentStep.jsx
 * @description Renders the payment method form for the checkout process.
 * This is a simulated form and does not handle real payment processing.
 */
import React from 'react';
import { Form as BSForm, Button } from 'react-bootstrap';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

// Validation schema for the payment fields.
const paymentSchema = Yup.object().shape({
  cardName: Yup.string().required('Name on card is required'),
  // Regex ensures exactly 16 digits for the card number.
  cardNumber: Yup.string().required('Card number is required').matches(/^\d{16}$/, 'Must be a 16-digit card number'),
});

/**
 * The PaymentStep component.
 * @param {object} props - The component props.
 * @param {function} props.onNext - Callback function to proceed to the next step with form data.
 * @param {function} props.onBack - Callback function to return to the previous step.
 */
const PaymentStep = ({ onNext, onBack }) => {
  return (
    <>
      <h4>Payment Method</h4>
      <Formik
        initialValues={{ cardName: '', cardNumber: '' }}
        validationSchema={paymentSchema}
        onSubmit={(values) => onNext(values)}
      >
        {({ isSubmitting }) => (
          <Form as={BSForm}>
            <BSForm.Group className="mb-3">
              <BSForm.Label>Name on Card</BSForm.Label>
              <Field name="cardName" type="text" as={BSForm.Control} />
              <ErrorMessage name="cardName" component="div" className="invalid-feedback d-block" />
            </BSForm.Group>
            <BSForm.Group className="mb-3">
              <BSForm.Label>Card Number</BSForm.Label>
              <Field name="cardNumber" type="text" placeholder="1111222233334444" as={BSForm.Control} />
              <ErrorMessage name="cardNumber" component="div" className="invalid-feedback d-block" />
            </BSForm.Group>
            <div className="d-flex justify-content-between mt-4">
              <Button type="button" className="btn-amazon-secondary" onClick={onBack}>
                Back to Shipping
              </Button>
              <Button type="submit" className="btn-amazon-primary" disabled={isSubmitting}>
                Continue to Review
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default PaymentStep;
/**
 * @file ShippingStep.jsx
 * @description Renders the shipping address form for the checkout process.
 * Uses Formik for form state management and Yup for validation.
 */
import React from 'react';
import { Form as BSForm, Button, Row, Col } from 'react-bootstrap';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

// Validation schema for the shipping address fields.
const shippingSchema = Yup.object().shape({
  name: Yup.string().required('Full Name is required'),
  email: Yup.string().email('Must be a valid email').required('Email is required'),
  address: Yup.string().required('Street Address is required'),
  city: Yup.string().required('City is required'),
  // Regex ensures a 5 or 6 digit postal code.
  postalCode: Yup.string().required('Postal Code is required').matches(/^[0-9]{5,6}$/, 'Must be a valid postal code'),
  country: Yup.string().required('Country is required'),
});

/**
 * The ShippingStep component.
 * @param {object} props - The component props.
 * @param {function} props.onNext - Callback function to proceed to the next step with form data.
 */
const ShippingStep = ({ onNext }) => {
  return (
    <>
      <h4>Shipping Address</h4>
      <Formik
        initialValues={{ name: '', email: '', address: '', city: '', postalCode: '', country: '' }}
        validationSchema={shippingSchema}
        onSubmit={(values) => onNext(values)}
      >
        {({ isSubmitting }) => (
          <Form as={BSForm}>
             <Row>
              <Col md={6}>
                <BSForm.Group className="mb-3">
                  <BSForm.Label>Full Name</BSForm.Label>
                  <Field name="name" type="text" as={BSForm.Control} />
                  <ErrorMessage name="name" component="div" className="invalid-feedback d-block" />
                </BSForm.Group>
              </Col>
              <Col md={6}>
                 <BSForm.Group className="mb-3">
                  <BSForm.Label>Email</BSForm.Label>
                  <Field name="email" type="email" as={BSForm.Control} />
                  <ErrorMessage name="email" component="div" className="invalid-feedback d-block" />
                </BSForm.Group>
              </Col>
            </Row>
            <BSForm.Group className="mb-3">
              <BSForm.Label>Street Address</BSForm.Label>
              <Field name="address" type="text" as={BSForm.Control} />
              <ErrorMessage name="address" component="div" className="invalid-feedback d-block" />
            </BSForm.Group>
            <Row>
              <Col md={6}>
                <BSForm.Group className="mb-3">
                  <BSForm.Label>City</BSForm.Label>
                  <Field name="city" type="text" as={BSForm.Control} />
                  <ErrorMessage name="city" component="div" className="invalid-feedback d-block" />
                </BSForm.Group>
              </Col>
              <Col md={6}>
                <BSForm.Group className="mb-3">
                  <BSForm.Label>Postal Code</BSForm.Label>
                  <Field name="postalCode" type="text" as={BSForm.Control} />
                  <ErrorMessage name="postalCode" component="div" className="invalid-feedback d-block" />
                </BSForm.Group>
              </Col>
            </Row>
            <BSForm.Group className="mb-3">
              <BSForm.Label>Country</BSForm.Label>
              <Field name="country" type="text" as={BSForm.Control} />
              <ErrorMessage name="country" component="div" className="invalid-feedback d-block" />
            </BSForm.Group>
            <div className="d-grid mt-4">
              <Button type="submit" className="btn-amazon-primary" disabled={isSubmitting}>
                Continue to Payment
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default ShippingStep;
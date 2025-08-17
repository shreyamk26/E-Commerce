/**
  @file 
 * @description Renders the user registration form, handling input validation and account creation.
 */
import React, { useState } from 'react';
import { Container, Form as BSForm, Button, Card, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import './FormPages.css';

// Defines the validation rules for the signup form fields.
const signupSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const SignupPage = () => {
  const { signup } = useAuth();
  const { showNotification } = useNotification();
  // State for storing and displaying any errors during signup.
  const [error, setError] = useState('');

  /**
   * Handles form submission, calls the signup function from context,
   * shows a welcome notification, and handles any errors.
   */
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      setError('');
      await signup(values.name, values.email, values.password);
      showNotification('Account created successfully! Welcome to Amazon.');
    } catch (err) {
      setError(err.message);
    }
    setSubmitting(false);
  };

  return (
    <Container className="form-container">
      <Link to="/" className="form-logo">Amazo<span>n</span></Link>
      <Card className="form-card">
        <Card.Body>
          <h2 className="text-center mb-4">Create Account</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Formik
            initialValues={{ name: '', email: '', password: '' }}
            validationSchema={signupSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form as={BSForm}>
                <BSForm.Group className="mb-3">
                  <BSForm.Label>Your name</BSForm.Label>
                  <Field name="name" type="text" as={BSForm.Control} />
                  <ErrorMessage name="name" component="div" className="invalid-feedback d-block" />
                </BSForm.Group>
                <BSForm.Group className="mb-3">
                  <BSForm.Label>Email</BSForm.Label>
                  <Field name="email" type="email" as={BSForm.Control} />
                  <ErrorMessage name="email" component="div" className="invalid-feedback d-block" />
                </BSForm.Group>
                <BSForm.Group className="mb-3">
                  <BSForm.Label>Password</BSForm.Label>
                  <Field name="password" type="password" as={BSForm.Control} />
                  <ErrorMessage name="password" component="div" className="invalid-feedback d-block" />
                </BSForm.Group>
                <div className="d-grid">
                  <Button type="submit" className="btn-form-primary" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Card.Body>
        <Card.Footer className="text-center">
          Already have an account? <Link to="/login">Sign In</Link>
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default SignupPage;
/**
 * @file LoginPage.jsx
 * @description Renders the user sign-in form.
 */
import React, { useState } from 'react';
import { Container, Form as BSForm, Button, Card, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import './FormPages.css';

// Validation schema for the login form.
const loginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email address').required('Email is required'),
  password: Yup.string().required('Password is required'),
});

const LoginPage = () => {
  const { login } = useAuth();
  const { showNotification } = useNotification();
  
  // State for handling login errors (e.g., wrong password).
  const [error, setError] = useState('');

  /**
   * Handles form submission, calls the login function from context,
   * shows a welcome notification, and handles any errors.
   */
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      setError('');
      const user = await login(values.email, values.password);
      showNotification(`Welcome back, ${user.name}!`);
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
          <h2 className="text-center mb-4">Sign-In</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Formik
            initialValues={{ email: '', password: '' }}
            validationSchema={loginSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form as={BSForm}>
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
                    {isSubmitting ? 'Signing In...' : 'Sign In'}
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Card.Body>
         <Card.Footer className="text-center">
          New to Amazon? <Link to="/signup">Create your account</Link>
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default LoginPage;
// EmployeeLogin.jsx
// This page uses react-hook-form + yup for beginner-friendly form validation.
// react-hook-form manages form values. yup defines validation rules.

import React, { useState, useContext } from 'react';
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../services/apiService';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const loginSchema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().required('Password is required')
});

function EmployeeLogin() {
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(loginSchema)
  });

  // This function runs only after yup validation passes.
  const onSubmit = async (data) => {
    setError('');

    try {
      // expectedRole protects employee login page.
      // If admin tries employee login, backend blocks it.
      const res = await api.post('/auth/login', { ...data, expectedRole: 'employee' });
      login(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <Card style={{ width: '400px' }} className="shadow-sm">
        <Card.Body className="p-4">
          <h2 className="text-center mb-4 text-primary">Employee Login</h2>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" {...register('email')} isInvalid={!!errors.email} />
              <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" {...register('password')} isInvalid={!!errors.password} />
              <Form.Control.Feedback type="invalid">{errors.password?.message}</Form.Control.Feedback>
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100 mb-3">Login</Button>

            <div className="text-center">
              Don't have an account? <Link to="/register">Register here</Link>
            </div>

            <div className="text-center mt-3">
              <Link to="/" className="text-muted">Back to Home</Link>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default EmployeeLogin;

// AdminLogin.jsx
// Admin login page also uses react-hook-form + yup.
// The backend checks expectedRole: 'admin' before allowing login.

import React, { useState, useContext } from 'react';
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../services/apiService';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const loginSchema = yup.object({
  email: yup.string().email('Enter a valid email').required('Admin email is required'),
  password: yup.string().required('Password is required')
});

function AdminLogin() {
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(loginSchema)
  });

  const onSubmit = async (data) => {
    setError('');

    try {
      const res = await api.post('/auth/login', { ...data, expectedRole: 'admin' });
      login(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <Card style={{ width: '400px' }} className="shadow-sm border-dark">
        <Card.Header className="bg-dark text-white text-center py-3">
          <h2 className="mb-0"style={{ color: "white"}}> Admin Login</h2>
        </Card.Header>

        <Card.Body className="p-4">
          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3">
              <Form.Label>Admin Email</Form.Label>
              <Form.Control type="email" {...register('email')} isInvalid={!!errors.email} />
              <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" {...register('password')} isInvalid={!!errors.password} />
              <Form.Control.Feedback type="invalid">{errors.password?.message}</Form.Control.Feedback>
            </Form.Group>

            <Button variant="dark" type="submit" className="w-100 mb-3">Login as Admin</Button>

            <div className="text-center mt-3">
              <Link to="/" className="text-muted">Back to Home</Link>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default AdminLogin;

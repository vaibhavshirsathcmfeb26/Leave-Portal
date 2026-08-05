// Landing.jsx
// This is the first page.
// User chooses Employee Portal or Admin Portal.

import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <div className="w-100" style={{ maxWidth: '800px' }}>
        <h1 className="text-center mb-5">Leave Portal</h1>
        <Row>
          <Col md={6} className="mb-4">
            <Card className="text-center h-100 shadow-sm">
              <Card.Body className="d-flex flex-column justify-content-center py-5">
                <Card.Title className="fs-3 mb-4">Employee Portal</Card.Title>
                <Card.Text>
                  Apply for leave, check balances, and view your history.
                </Card.Text>
                <div className="mt-auto">
                  <Link to="/employee-login">
                    <Button variant="primary" size="lg" className="w-75">Login as Employee</Button>
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} className="mb-4">
            <Card className="text-center h-100 shadow-sm border-dark">
              <Card.Body className="d-flex flex-column justify-content-center py-5 bg-light">
                <Card.Title className="fs-3 mb-4 text-dark">Admin Portal</Card.Title>
                <Card.Text className="text-dark">
                  Manage leave requests, leave types, and system stats.
                </Card.Text>
                <div className="mt-auto">
                  <Link to="/admin-login">
                    <Button variant="dark" size="lg" className="w-75">Login as Admin</Button>
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </Container>
  );
}

export default Landing;

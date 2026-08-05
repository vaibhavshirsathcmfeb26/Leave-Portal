// AdminDashboard.jsx
// Admin dashboard shows total employees, pending requests, and employees on leave today.
// Data comes from /api/dashboard/admin-stats.

import React, { useState, useEffect } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import api, { getAuthHeaders } from '../services/apiService';

function AdminDashboard() {
  const [stats, setStats] = useState({
    pendingRequests: 0,
    totalEmployees: 0,
    todayLeaves: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/dashboard/admin-stats', getAuthHeaders());
      setStats(res.data);
    } catch (error) {
      console.error('Failed to fetch stats', error);
    }
  };

  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      <Row>
        <Col md={4} className="mb-3">
          <Card className="text-center shadow-sm text-white bg-primary">
            <Card.Body>
              <Card.Title>Total Employees</Card.Title>
              <h1 className="display-4">{stats.totalEmployees}</h1>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="text-center shadow-sm text-white bg-warning">
            <Card.Body>
              <Card.Title>Pending Requests</Card.Title>
              <h1 className="display-4">{stats.pendingRequests}</h1>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="text-center shadow-sm text-white bg-success">
            <Card.Body>
              <Card.Title>Employees on Leave Today</Card.Title>
              <h1 className="display-4">{stats.todayLeaves}</h1>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default AdminDashboard;

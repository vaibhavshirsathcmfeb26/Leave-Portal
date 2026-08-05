// EmployeeDashboard.jsx
// Employee dashboard shows remaining leave balance for each leave type.
// Data comes from /api/dashboard/my-balances.

import React, { useState, useEffect } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import api, { getAuthHeaders } from '../services/apiService';

function EmployeeDashboard() {
  const [balances, setBalances] = useState([]);

  useEffect(() => {
    fetchBalances();
  }, []);

  const fetchBalances = async () => {
    try {
      const res = await api.get('/dashboard/my-balances', getAuthHeaders());
      setBalances(res.data);
    } catch (error) {
      console.error('Failed to fetch balances', error);
    }
  };

  return (
    <div>
      <h2 className="mb-4">My Leave Balances</h2>
      <Row>
        {balances.map(b => (
          <Col md={3} key={b.type_id} className="mb-3">
            <Card className="text-center shadow-sm">
              <Card.Body>
                <Card.Title>{b.type_name}</Card.Title>
                <h1 className="display-4 text-primary">{b.balance}</h1>
                <Card.Text>Days Remaining</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
        {balances.length === 0 && <Col><p>No leave balances found.</p></Col>}
      </Row>
    </div>
  );
}

export default EmployeeDashboard;
